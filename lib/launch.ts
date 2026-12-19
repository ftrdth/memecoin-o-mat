import {
  getBuyV3TokenAmountFromQuoteAmount,
  newBondingCurve,
  OnlinePumpSdk,
  PUMP_SDK,
} from "@pump-fun/pump-sdk";
import type { AccountMeta, Instruction } from "@solana/kit";
import {
  AccountRole,
  compileTransaction,
  compressTransactionMessageUsingAddressLookupTables,
  createKeyPairFromBytes,
  createSolanaRpc,
  isTransactionWithinSizeLimit,
  partiallySignTransaction,
  setTransactionMessageComputeUnitLimit,
  address as solanaAddress,
  blockhash as solanaBlockhash,
} from "@solana/kit";
import type {
  BlockhashWithExpiryBlockHeight,
  TransactionInstruction,
} from "@solana/web3.js";
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import BN from "bn.js";
import type { LaunchCoinFormValues } from "@/convex/validation";
import { clientEnv } from "@/env/client";
import { siteConfig } from "@/lib/config";

const PUMP_LAUNCH_LOOKUP_TABLE = solanaAddress(
  "Hyif6eWb8x88RVrvjPfabsgRYnwkVnyByEXTVTXbUcyP"
);
const CREATOR_SHARE_BPS = 8000;
const SPONSOR_SHARE_BPS = 2000;
const LAMPORT_DECIMALS = 9;
const U64_BITS = 64;
const LAUNCH_COMPUTE_UNITS = 600_000;
const LOADED_ACCOUNTS_DATA_SIZE_LIMIT = 64 * 1024 * 1024;
const FIRST_BUY_SLIPPAGE_PERCENT = 1;

type LaunchInstruction = Instruction<string, readonly AccountMeta[]>;

const parseSolAmount = (value: string) => {
  const [whole = "0", fraction = ""] = value.split(".");
  const amount = new BN(`${whole}${fraction.padEnd(LAMPORT_DECIMALS, "0")}`);
  if (amount.bitLength() > U64_BITS) {
    throw new Error("First buy amount is too large.");
  }
  return amount;
};

const getFeeSharingInstructions = async (
  mint: PublicKey,
  creator: PublicKey,
  recipient: PublicKey
) => {
  if (recipient.equals(creator)) {
    throw new Error(
      "The creator and sponsor recipient must be different wallets."
    );
  }

  return [
    await PUMP_SDK.createFeeSharingConfig({ creator, mint, pool: null }),
    await PUMP_SDK.updateFeeShares({
      authority: creator,
      mint,
      currentShareholders: [creator],
      newShareholders: [
        { address: creator, shareBps: CREATOR_SHARE_BPS },
        { address: recipient, shareBps: SPONSOR_SHARE_BPS },
      ],
      bondingCurveComplete: false,
    }),
  ];
};

const getFirstBuyInstructions = async ({
  connection,
  mint,
  user,
  solAmount,
}: {
  connection: Connection;
  mint: PublicKey;
  user: PublicKey;
  solAmount: BN;
}): Promise<TransactionInstruction[]> => {
  const sdk = new OnlinePumpSdk(connection);
  const [global, feeConfig] = await Promise.all([
    sdk.fetchGlobal(),
    sdk.fetchFeeConfig(),
  ]);
  const bondingCurve = {
    ...newBondingCurve(global),
    creator: user,
    isMayhemMode: false,
  };
  const amount = getBuyV3TokenAmountFromQuoteAmount({
    global,
    feeConfig,
    mintSupply: global.tokenTotalSupply,
    bondingCurve,
    amount: solAmount,
    curveBaseTokenBalance: global.tokenTotalSupply,
  });
  if (amount.isZero()) {
    throw new Error("First buy amount is too small to buy any tokens.");
  }

  const buybackFeeRecipient = global.buybackFeeRecipients.find(
    (recipient) => !recipient.equals(PublicKey.default)
  );
  if (!buybackFeeRecipient) {
    throw new Error("Pump.fun buyback fee recipients are unavailable.");
  }

  return await PUMP_SDK.buyExactQuoteInV3Instructions({
    amount,
    associatedUserAccountInfo: null,
    bondingCurve,
    buybackFeeRecipient,
    mint,
    quoteAmount: solAmount,
    slippage: FIRST_BUY_SLIPPAGE_PERCENT,
    user,
  });
};

const getAccountRole = (
  isSigner: boolean,
  isWritable: boolean
): AccountRole => {
  if (isSigner) {
    return isWritable
      ? AccountRole.WRITABLE_SIGNER
      : AccountRole.READONLY_SIGNER;
  }
  return isWritable ? AccountRole.WRITABLE : AccountRole.READONLY;
};

const toKitInstruction = (
  instruction: TransactionInstruction
): LaunchInstruction => ({
  programAddress: solanaAddress(instruction.programId.toBase58()),
  accounts: instruction.keys.map(({ pubkey, isSigner, isWritable }) => ({
    address: solanaAddress(pubkey.toBase58()),
    role: getAccountRole(isSigner, isWritable),
  })),
  data: instruction.data,
});

const compileLaunchTransaction = async ({
  connection,
  blockhash,
  instructions,
  payer,
  supportedVersions,
}: {
  connection: Connection;
  blockhash: BlockhashWithExpiryBlockHeight;
  instructions: LaunchInstruction[];
  payer: string;
  supportedVersions: readonly (number | "legacy")[];
}) => {
  const details = {
    feePayer: { address: solanaAddress(payer) },
    instructions,
    lifetimeConstraint: {
      blockhash: solanaBlockhash(blockhash.blockhash),
      lastValidBlockHeight: BigInt(blockhash.lastValidBlockHeight),
    },
  };
  if (supportedVersions.includes(1)) {
    const transaction = compileTransaction({
      ...details,
      version: 1,
      config: {
        computeUnitLimit: LAUNCH_COMPUTE_UNITS,
        loadedAccountsDataSizeLimit: LOADED_ACCOUNTS_DATA_SIZE_LIMIT,
      },
    });
    if (isTransactionWithinSizeLimit(transaction)) {
      return transaction;
    }
  }

  if (supportedVersions.includes("legacy")) {
    const transaction = compileTransaction(
      setTransactionMessageComputeUnitLimit(LAUNCH_COMPUTE_UNITS, {
        ...details,
        version: "legacy",
      })
    );
    if (isTransactionWithinSizeLimit(transaction)) {
      return transaction;
    }
  }

  if (!supportedVersions.includes(0)) {
    throw new Error(
      "This launch requires a wallet that supports larger Solana transactions (v1)."
    );
  }

  const message = setTransactionMessageComputeUnitLimit(LAUNCH_COMPUTE_UNITS, {
    ...details,
    version: 0,
  });
  const transaction = compileTransaction(message);
  if (isTransactionWithinSizeLimit(transaction)) {
    return transaction;
  }

  const { value: lookupTable } = await connection.getAddressLookupTable(
    new PublicKey(PUMP_LAUNCH_LOOKUP_TABLE)
  );
  if (!lookupTable?.isActive()) {
    throw new Error(
      "This launch needs a v1-compatible wallet because the Pump.fun lookup table is unavailable on this network."
    );
  }

  const compressed = compileTransaction(
    compressTransactionMessageUsingAddressLookupTables(message, {
      [PUMP_LAUNCH_LOOKUP_TABLE]: lookupTable.state.addresses.map((key) =>
        solanaAddress(key.toBase58())
      ),
    })
  );
  if (!isTransactionWithinSizeLimit(compressed)) {
    throw new Error(
      "The launch transaction exceeds Solana's transaction size limit."
    );
  }
  return compressed;
};

export const preparePumpLaunch = async ({
  rpcUrl,
  walletAddress,
  values,
  supportedVersions = ["legacy", 0],
}: {
  rpcUrl: string;
  walletAddress: string;
  values: LaunchCoinFormValues;
  supportedVersions?: readonly (number | "legacy")[];
}) => {
  const mint = Keypair.generate();
  const address = mint.publicKey.toBase58();
  const publicKey = new PublicKey(walletAddress);
  const uri = new URL(`/${address}/metadata.json`, siteConfig.url).toString();
  const connection = new Connection(rpcUrl, "confirmed");
  const instructions = [
    await PUMP_SDK.createV2Instruction({
      mint: mint.publicKey,
      name: values.name,
      symbol: values.symbol,
      uri,
      creator: publicKey,
      user: publicKey,
      mayhemMode: false,
    }),
  ];

  const sponsorWallet = clientEnv.NEXT_PUBLIC_SOLANA_WALLET;
  const sponsorRecipient =
    values.sponsorCreatorRewards && sponsorWallet
      ? new PublicKey(sponsorWallet)
      : undefined;

  if (sponsorRecipient) {
    instructions.push(
      ...(await getFeeSharingInstructions(
        mint.publicKey,
        publicKey,
        sponsorRecipient
      ))
    );
  }

  const solAmount = parseSolAmount(values.firstBuySol);
  if (!solAmount.isZero()) {
    instructions.push(
      ...(await getFirstBuyInstructions({
        connection,
        mint: mint.publicKey,
        user: publicKey,
        solAmount,
      }))
    );
  }

  const blockhash = await connection.getLatestBlockhash("confirmed");
  const unsignedTransaction = await compileLaunchTransaction({
    connection,
    blockhash,
    instructions: instructions.map(toKitInstruction),
    payer: walletAddress,
    supportedVersions,
  });
  const transaction = await partiallySignTransaction(
    [await createKeyPairFromBytes(mint.secretKey)],
    unsignedTransaction
  );

  return {
    address,
    blockhash,
    connection,
    rpc: createSolanaRpc(rpcUrl),
    transaction,
  };
};
