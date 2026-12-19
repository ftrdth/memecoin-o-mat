"use client";

import type { DrawerRootChangeEventDetails } from "@base-ui/react/drawer";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  getWalletSupportedTransactionVersions,
  isTransactionError,
} from "@solana/connector/headless";
import {
  useCluster,
  useConnector,
  useConnectorClient,
  useKitTransactionSigner,
} from "@solana/connector/react";
import {
  assertIsFullySignedTransaction,
  bytesEqual,
  getBase64EncodedWireTransaction,
} from "@solana/kit";
import confetti from "canvas-confetti";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "lucide-react";
import type { ChangeEvent, ComponentType, SubmitEvent, SVGProps } from "react";
import { useEffect, useId, useRef, useState } from "react";
import type { Control } from "react-hook-form";
import { useController, useForm } from "react-hook-form";
import { CiPill } from "react-icons/ci";
import { LaunchWalletStatus } from "@/app/_components/connect";
import { CoinAvatar } from "@/app/(home)/_components/avatar";
import { startFireworks } from "@/app/(home)/_components/confetti";
import {
  AxiomIcon,
  BasedBotIcon,
  DexScreenerIcon,
  DexToolsIcon,
  FomoIcon,
  GeckoTerminalIcon,
  GmgnIcon,
  MatchaIcon,
  PumpFunIcon,
  SolscanIcon,
  TerminalIcon,
  UniswapIcon,
} from "@/components/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import type { LaunchCoinFormValues } from "@/convex/validation";
import {
  launchCoinSchema,
  MAX_FIRST_BUY_SOL,
  SOL_AMOUNT_PATTERN,
  upgradeHttpUrlToHttps,
} from "@/convex/validation";
import { useConnectContext } from "@/hooks/use-connect-context";
import { useCopyTextToClipboard } from "@/hooks/use-copy-to-clipboard";

const LAUNCH_DESCRIPTION = "Review this memecoin, connect wallet, send it.";
const WALLET_CANCELLATION_MESSAGE =
  /\b(?:user (?:rejected|denied|declined|cancell?ed)|(?:rejected|denied|declined|cancell?ed) by (?:the )?user|(?:request|transaction|signing|approval) (?:was )?cancell?ed)\b|^cancell?ed$/iu;
const INSUFFICIENT_SOL_ERROR =
  /\b(?:InvalidAccountForFee|InsufficientFunds(?:ForFee|ForRent)?|AccountNotFound|AccountNotRentExempt)\b/u;
const INSUFFICIENT_SOL_MESSAGE =
  /\b(?:insufficient (?:funds|lamports|SOL|balance)|not enough (?:SOL|lamports)|invalid account for fee|this account may not be used to pay transaction fees|attempt to debit an account but found no record of a prior credit)\b/iu;
const INSUFFICIENT_SOL_BALANCE = "Insufficient SOL balance";
const LEADING_ZERO_PATTERN = /^0+(?=\d)/u;
const TOKEN_ADDRESS_PREFIX_LENGTH = 6;
const TOKEN_ADDRESS_SUFFIX_LENGTH = 6;

type LaunchStage = "idle" | "preparing" | "signing" | "launching";

interface LaunchField {
  label: string;
  multiline?: boolean;
  name: "description" | "name" | "telegram" | "twitter" | "website";
  placeholder: string;
}

const SOCIAL_FIELDS: LaunchField[] = [
  { name: "website", label: "Website", placeholder: "https://example.com" },
  { name: "twitter", label: "Twitter", placeholder: "https://x.com/username" },
  {
    name: "telegram",
    label: "Telegram",
    placeholder: "https://t.me/username",
  },
];

const isSocialLinkField = (name: LaunchField["name"]) =>
  name === "website" || name === "twitter" || name === "telegram";

interface LaunchCoinProps {
  description: string;
  image: string | null;
  memecoinId: Id<"memecoins">;
  name: string;
  symbol: string;
}

interface LaunchedToken {
  address: string;
  image: string | null;
  isDevnet: boolean;
  name: string;
  symbol: string;
}

interface LaunchLink {
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
}

interface LaunchFieldControlProps {
  autoComplete?: string;
  control: Control<LaunchCoinFormValues>;
  disabled: boolean;
  formId: string;
  launchField: LaunchField;
}

const LaunchFieldControl = ({
  autoComplete,
  control,
  disabled,
  formId,
  launchField,
}: LaunchFieldControlProps) => {
  const fieldId = `${formId}-${launchField.name}`;
  const { field, fieldState } = useController({
    control,
    name: launchField.name,
  });
  const errorId = `${fieldId}-error`;
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const nextValue = isSocialLinkField(launchField.name)
      ? upgradeHttpUrlToHttps(event.target.value)
      : event.target.value;
    field.onChange(nextValue);
  };
  const fieldProps = {
    ...field,
    "aria-describedby": fieldState.invalid ? errorId : undefined,
    "aria-invalid": fieldState.invalid,
    autoComplete,
    disabled,
    id: fieldId,
    onChange: handleChange,
    placeholder: launchField.placeholder,
  };
  const fieldControl = launchField.multiline ? (
    <Textarea {...fieldProps} />
  ) : (
    <Input {...fieldProps} />
  );

  return (
    <Field data-disabled={disabled} data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={fieldId}>{launchField.label}</FieldLabel>
      {fieldControl}
      <FieldError errors={[fieldState.error]} id={errorId} />
    </Field>
  );
};

const LaunchOnPumpFunLabel = () => (
  <span className="inline-flex items-center gap-1.5">
    <span>Launch on</span>
    <CiPill aria-hidden="true" />
    <span>Pump.fun</span>
  </span>
);

const getLaunchError = (error: unknown) => {
  if (error instanceof ConvexError && typeof error.data === "string") {
    return error.data;
  }
  if (
    error instanceof Error &&
    (INSUFFICIENT_SOL_ERROR.test(error.message) ||
      INSUFFICIENT_SOL_MESSAGE.test(error.message))
  ) {
    return INSUFFICIENT_SOL_BALANCE;
  }
  return error instanceof Error ? error.message : "Unable to launch the token.";
};

const getSimulationError = ({
  err,
  logs,
}: {
  err: unknown;
  logs: string[] | null;
}) => {
  const reason = JSON.stringify(err, (_, value) =>
    typeof value === "bigint" ? value.toString() : value
  );
  if (
    INSUFFICIENT_SOL_ERROR.test(reason) ||
    INSUFFICIENT_SOL_MESSAGE.test(reason) ||
    logs?.some((log) => INSUFFICIENT_SOL_MESSAGE.test(log))
  ) {
    return INSUFFICIENT_SOL_BALANCE;
  }

  const programError = logs?.find((log) => log.includes("Error Message:"));
  return (
    programError?.split("Error Message:").at(-1)?.trim() ??
    `Transaction simulation failed: ${reason}`
  );
};

const isWalletApprovalCancelled = (error: unknown) => {
  if (isTransactionError(error) && error.code === "USER_REJECTED") {
    return true;
  }
  const originalError = isTransactionError(error)
    ? (error.originalError ?? error)
    : error;
  if (
    originalError &&
    typeof originalError === "object" &&
    "code" in originalError &&
    (originalError.code === 4001 ||
      originalError.code === 5000 ||
      originalError.code === "USER_REJECTED" ||
      originalError.code === "ACTION_REJECTED")
  ) {
    return true;
  }

  return (
    originalError instanceof Error &&
    WALLET_CANCELLATION_MESSAGE.test(originalError.message)
  );
};

const showLaunchFailure = (description: string) => {
  toast.add({ type: "error", title: "Launch failed", description });
};

const getSolscanTokenUrl = (address: string, isDevnet: boolean) => {
  const url = new URL(`https://solscan.io/token/${address}`);
  if (isDevnet) {
    url.searchParams.set("cluster", "devnet");
  }
  return url.toString();
};

const getLaunchLinks = ({
  address,
  isDevnet,
}: Pick<LaunchedToken, "address" | "isDevnet">): LaunchLink[] => [
  {
    href: `https://pump.fun/coin/${address}`,
    icon: PumpFunIcon,
    label: "Pump.fun",
  },
  {
    href: `https://trade.padre.gg/trade/solana/${address}`,
    icon: TerminalIcon,
    label: "Terminal",
  },
  {
    href: `https://axiom.trade/t/${address}`,
    icon: AxiomIcon,
    label: "Axiom",
  },
  {
    href: `https://gmgn.ai/sol/token/${address}`,
    icon: GmgnIcon,
    label: "GMGN",
  },
  {
    href: `https://fomo.family/tokens/solana/${address}`,
    icon: FomoIcon,
    label: "FOMO",
  },
  {
    href: `https://basedbot.app/token/solana/${address}`,
    icon: BasedBotIcon,
    label: "BasedBot",
  },
  {
    href: `https://app.uniswap.org/explore/tokens/solana/${address}`,
    icon: UniswapIcon,
    label: "Uniswap",
  },
  {
    href: `https://matcha.xyz/tokens/solana/${address}`,
    icon: MatchaIcon,
    label: "Matcha",
  },
  {
    href: `https://dexscreener.com/solana/${address}`,
    icon: DexScreenerIcon,
    label: "DexScreener",
  },
  {
    href: `https://www.dextools.io/app/en/solana/pair-explorer/${address}`,
    icon: DexToolsIcon,
    label: "DEXTools",
  },
  {
    href: `https://www.geckoterminal.com/solana/tokens/${address}`,
    icon: GeckoTerminalIcon,
    label: "GeckoTerminal",
  },
  {
    href: getSolscanTokenUrl(address, isDevnet),
    icon: SolscanIcon,
    label: "Solscan",
  },
];

const formatTokenAddress = (address: string) =>
  `${address.slice(0, TOKEN_ADDRESS_PREFIX_LENGTH)}...${address.slice(-TOKEN_ADDRESS_SUFFIX_LENGTH)}`;

const CopyTokenAddressButton = ({ address }: { address: string }) => {
  const [copyToClipboard, isCopied] = useCopyTextToClipboard({
    onError: () => {
      toast.add({
        title: "Unable to copy the token address",
        type: "error",
      });
    },
  });
  const CopyAddressIcon = isCopied ? CheckIcon : CopyIcon;

  const handleCopyAddress = async () => {
    await copyToClipboard(address);
  };

  return (
    <Button
      aria-label={
        isCopied ? "Token address copied" : `Copy token address ${address}`
      }
      aria-live="polite"
      className="w-full min-w-0 overflow-hidden"
      onClick={handleCopyAddress}
      type="button"
    >
      <CopyAddressIcon aria-hidden="true" data-icon="inline-start" />
      <span className="min-w-0 truncate">{formatTokenAddress(address)}</span>
    </Button>
  );
};

const LaunchSuccessDialog = ({
  onOpenChange,
  token,
}: {
  onOpenChange: (open: boolean) => void;
  token: LaunchedToken | null;
}) => {
  const links = token ? getLaunchLinks(token) : [];

  useEffect(() => {
    if (!token) {
      return;
    }

    return startFireworks(confetti);
  }, [token]);

  return (
    <AlertDialog onOpenChange={onOpenChange} open={token !== null}>
      {token ? (
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <CoinAvatar
                className="size-12 rounded-full"
                image={token.image}
                name={token.name}
              />
            </AlertDialogMedia>
            <AlertDialogTitle>Launched successfully</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="text-foreground">{token.name}</span>{" "}
              {token.symbol}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex flex-col gap-2">
            <CopyTokenAddressButton address={token.address} />
            <div className="grid grid-cols-2 gap-2">
              {links.map((link) => {
                const Icon = link.icon;

                return (
                  <Button
                    aria-label={`${link.label} (opens in a new tab)`}
                    key={link.label}
                    nativeButton={false}
                    render={
                      <a
                        href={link.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      />
                    }
                    variant="secondary"
                  >
                    <Icon aria-hidden="true" data-icon="inline-start" />
                    {link.label}
                  </Button>
                );
              })}
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel className="w-full">Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      ) : null}
    </AlertDialog>
  );
};

const LaunchCoinForm = ({
  description,
  image,
  isSubmitting,
  memecoinId,
  name,
  onLaunchingChange,
  onLaunchSuccess,
  symbol,
}: LaunchCoinProps & {
  isSubmitting: boolean;
  onLaunchingChange: (launching: boolean) => void;
  onLaunchSuccess: (token: LaunchedToken) => void;
}) => {
  const formId = useId();
  const { isDevnet } = useCluster();
  const { isConnected, selectedWallet } = useConnector();
  const connectorClient = useConnectorClient();
  const { signer } = useKitTransactionSigner();
  const { openConnect } = useConnectContext();
  const saveToken = useMutation(api.tokens.save);
  const launchPending = useRef<boolean>(false);
  const [launchStage, setLaunchStage] = useState<LaunchStage>("idle");
  const [expandedSocialLinks, setExpandedSocialLinks] = useState<string[]>([]);
  const form = useForm<LaunchCoinFormValues>({
    resolver: zodResolver(launchCoinSchema),
    defaultValues: {
      name,
      symbol,
      description,
      website: "",
      twitter: "",
      telegram: "",
      sponsorCreatorRewards: false,
      firstBuySol: "",
    },
  });
  const { field: tickerField, fieldState: tickerState } = useController({
    control: form.control,
    name: "symbol",
  });
  const { field: giftField } = useController({
    control: form.control,
    name: "sponsorCreatorRewards",
  });
  const { field: firstBuyField, fieldState: firstBuyState } = useController({
    control: form.control,
    name: "firstBuySol",
  });

  const handleFirstBuyChange = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value
      .replaceAll(",", ".")
      .replace(LEADING_ZERO_PATTERN, "");
    if (!SOL_AMOUNT_PATTERN.test(text)) {
      return;
    }

    firstBuyField.onChange(
      Number(text) > MAX_FIRST_BUY_SOL ? String(MAX_FIRST_BUY_SOL) : text
    );
  };

  const submit = form.handleSubmit(
    async (values) => {
      if (!isConnected) {
        openConnect();
        return;
      }

      const rpcUrl = connectorClient?.getRpcUrl();
      if (!(rpcUrl && signer && selectedWallet)) {
        showLaunchFailure(
          "Connect a wallet that supports signing transactions on the selected network."
        );
        return;
      }

      try {
        const { preparePumpLaunch } = await import("@/lib/launch");
        const { address, blockhash, connection, rpc, transaction } =
          await preparePumpLaunch({
            rpcUrl,
            walletAddress: signer.address,
            values,
            supportedVersions: getWalletSupportedTransactionVersions(
              selectedWallet,
              "solana:signTransaction"
            ),
          });

        const preflight = await rpc
          .simulateTransaction(getBase64EncodedWireTransaction(transaction), {
            commitment: "confirmed",
            encoding: "base64",
            sigVerify: false,
          })
          .send();
        if (preflight.value.err) {
          throw new Error(getSimulationError(preflight.value));
        }

        setLaunchStage("signing");
        const [signed] = await signer.modifyAndSignTransactions([transaction], {
          minContextSlot: preflight.context.slot,
        });
        if (
          !(signed && bytesEqual(transaction.messageBytes, signed.messageBytes))
        ) {
          throw new Error(
            "The wallet changed the launch transaction while signing."
          );
        }

        const signedTransaction = {
          ...transaction,
          signatures: {
            ...transaction.signatures,
            [signer.address]: signed.signatures[signer.address],
          },
        };
        assertIsFullySignedTransaction(signedTransaction);
        const serialized = getBase64EncodedWireTransaction(signedTransaction);
        setLaunchStage("launching");

        const simulation = await rpc
          .simulateTransaction(serialized, {
            commitment: "confirmed",
            encoding: "base64",
            sigVerify: true,
          })
          .send();
        if (simulation.value.err) {
          throw new Error(getSimulationError(simulation.value));
        }

        await saveToken({
          memecoinId,
          address,
          name: values.name,
          symbol: values.symbol,
          description: values.description,
          website: values.website,
          twitter: values.twitter,
          telegram: values.telegram,
        });

        const signature = await rpc
          .sendTransaction(serialized, {
            encoding: "base64",
            minContextSlot: simulation.context.slot,
            preflightCommitment: "confirmed",
          })
          .send();

        const confirmation = await connection.confirmTransaction(
          { ...blockhash, signature },
          "confirmed"
        );

        if (confirmation.value.err) {
          throw new Error("Pump.fun rejected the launch transaction.");
        }

        onLaunchSuccess({
          address,
          image,
          isDevnet,
          name: values.name,
          symbol: values.symbol,
        });
      } catch (error) {
        console.error(error);
        if (isWalletApprovalCancelled(error)) {
          return;
        }
        showLaunchFailure(getLaunchError(error));
      }
    },
    (errors) => {
      if (errors.website || errors.twitter || errors.telegram) {
        setExpandedSocialLinks(["social-links"]);
      }
    }
  );

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (launchPending.current) {
      return;
    }

    launchPending.current = true;
    setLaunchStage("preparing");
    onLaunchingChange(true);
    try {
      await submit(event);
    } finally {
      setLaunchStage("idle");
      launchPending.current = false;
      onLaunchingChange(false);
    }
  };

  const submitContent = {
    idle: "Launch",
    preparing: <Spinner aria-label="Preparing transaction" />,
    signing: "Approve transaction...",
    launching: "Launching...",
  }[launchStage];

  const actionButton =
    isConnected || isSubmitting ? (
      <Button
        aria-busy={isSubmitting}
        className="w-full"
        disabled={isSubmitting}
        size="lg"
        type="submit"
      >
        {submitContent}
      </Button>
    ) : (
      <Button
        className="w-full"
        disabled={isSubmitting}
        onClick={openConnect}
        size="lg"
        type="button"
      >
        Connect wallet to launch
      </Button>
    );

  return (
    <form
      aria-busy={isSubmitting}
      className="flex flex-col gap-4"
      onSubmit={handleSubmit}
    >
      <FieldGroup className="gap-4">
        <FieldGroup className="grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-4">
          <Field aria-labelledby={`${formId}-image`}>
            <FieldTitle id={`${formId}-image`}>Image</FieldTitle>
            <CoinAvatar
              className="h-29.5 w-28"
              image={image}
              name={name || "Memecoin"}
            />
          </Field>
          <FieldGroup className="gap-4">
            <LaunchFieldControl
              autoComplete="off"
              control={form.control}
              disabled={isSubmitting}
              formId={formId}
              launchField={{
                name: "name",
                label: "Name",
                placeholder: "Coin name",
              }}
            />
            <Field
              data-disabled={isSubmitting}
              data-invalid={tickerState.invalid}
            >
              <FieldLabel htmlFor={`${formId}-symbol`}>Ticker</FieldLabel>
              <InputGroup data-disabled={isSubmitting}>
                <InputGroupInput
                  {...tickerField}
                  aria-describedby={
                    tickerState.invalid ? `${formId}-symbol-error` : undefined
                  }
                  aria-invalid={tickerState.invalid}
                  autoComplete="off"
                  disabled={isSubmitting}
                  id={`${formId}-symbol`}
                  placeholder="TICKER"
                />
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FieldError
                errors={[tickerState.error]}
                id={`${formId}-symbol-error`}
              />
            </Field>
          </FieldGroup>
        </FieldGroup>
        <LaunchFieldControl
          control={form.control}
          disabled={isSubmitting}
          formId={formId}
          launchField={{
            name: "description",
            label: "Description",
            multiline: true,
            placeholder: "What is this coin?",
          }}
        />
        <Accordion
          className="border-0 **:data-[slot=accordion-content]:px-3"
          disabled={isSubmitting}
          onValueChange={setExpandedSocialLinks}
          value={expandedSocialLinks}
        >
          <AccordionItem
            className="bg-input/50 data-open:bg-input/50"
            value="social-links"
          >
            <AccordionTrigger className="items-center gap-2 border-0 p-3 hover:no-underline">
              <span className="flex-1">Social links</span>
              <span className="text-muted-foreground text-xs font-normal">
                optional
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-3" keepMounted>
              <FieldGroup className="gap-4">
                {SOCIAL_FIELDS.map((launchField) => (
                  <LaunchFieldControl
                    control={form.control}
                    disabled={isSubmitting}
                    formId={formId}
                    key={launchField.name}
                    launchField={launchField}
                  />
                ))}
              </FieldGroup>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Field
          data-disabled={isSubmitting}
          data-invalid={firstBuyState.invalid}
        >
          <FieldLabel htmlFor={`${formId}-firstBuySol`}>First buy</FieldLabel>
          <InputGroup data-disabled={isSubmitting}>
            <InputGroupInput
              {...firstBuyField}
              aria-describedby={
                firstBuyState.invalid
                  ? `${formId}-firstBuySol-error`
                  : undefined
              }
              aria-invalid={firstBuyState.invalid}
              autoComplete="off"
              disabled={isSubmitting}
              id={`${formId}-firstBuySol`}
              inputMode="decimal"
              onChange={handleFirstBuyChange}
              placeholder="0"
              type="text"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>SOL</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <FieldError
            errors={[firstBuyState.error]}
            id={`${formId}-firstBuySol-error`}
          />
        </Field>
        <Field
          className="bg-input/50 rounded-2xl p-3"
          data-disabled={isSubmitting}
          orientation="horizontal"
        >
          <Checkbox
            aria-describedby={`${formId}-sponsorCreatorRewards-description`}
            checked={giftField.value}
            disabled={isSubmitting}
            id={`${formId}-sponsorCreatorRewards`}
            name={giftField.name}
            onBlur={giftField.onBlur}
            onCheckedChange={giftField.onChange}
            ref={giftField.ref}
          />
          <FieldContent>
            <FieldTitle>
              <FieldLabel
                className="text-balance"
                htmlFor={`${formId}-sponsorCreatorRewards`}
              >
                Sponsor me 20% of the creator rewards to cover inference costs
                🩷
              </FieldLabel>
            </FieldTitle>
            <FieldDescription
              id={`${formId}-sponsorCreatorRewards-description`}
            >
              <a
                aria-label="View the website's source code on GitHub (opens in a new tab)"
                className="hover:text-foreground! no-underline! hover:underline!"
                href="https://github.com/ftrdth/memecoin-o-mat"
                rel="noopener noreferrer"
                target="_blank"
              >
                I open-sourced the whole website here{" "}
                <ArrowUpRightIcon className="inline size-3" />
              </a>
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
      <div className="flex flex-col gap-2">
        {actionButton}
        <LaunchWalletStatus disabled={isSubmitting} />
      </div>
    </form>
  );
};

export const LaunchCoinButton = ({
  description,
  image,
  memecoinId,
  name,
  symbol,
}: LaunchCoinProps) => {
  const [open, setOpen] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [session, setSession] = useState(0);
  const [launchedToken, setLaunchedToken] = useState<LaunchedToken | null>(
    null
  );
  const launchingRef = useRef<boolean>(false);
  const triggerButton = (
    <Button
      className="hover:bg-primary! hover:text-primary-foreground! w-full"
      type="button"
      variant="outline"
    />
  );
  const handleLaunchingChange = (nextLaunching: boolean) => {
    launchingRef.current = nextLaunching;
    setLaunching(nextLaunching);
  };
  const handleLaunchSuccess = (token: LaunchedToken) => {
    launchingRef.current = false;
    setLaunching(false);
    setOpen(false);
    setLaunchedToken(token);
  };
  const handleSuccessOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setLaunchedToken(null);
    }
  };
  const form = session > 0 && (
    <LaunchCoinForm
      description={description}
      image={image}
      isSubmitting={launching}
      key={session}
      memecoinId={memecoinId}
      name={name}
      onLaunchingChange={handleLaunchingChange}
      onLaunchSuccess={handleLaunchSuccess}
      symbol={symbol}
    />
  );

  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: DrawerRootChangeEventDetails
  ) => {
    if (launchingRef.current && !nextOpen) {
      eventDetails.cancel();
      return;
    }
    if (nextOpen) {
      setSession((current) => current + 1);
    }
    setOpen(nextOpen);
  };

  return (
    <>
      <Drawer
        disablePointerDismissal={launching}
        onOpenChange={handleOpenChange}
        open={open}
        showSwipeHandle={!launching}
      >
        <DrawerTrigger render={triggerButton}>
          <LaunchOnPumpFunLabel />
        </DrawerTrigger>
        <DrawerContent
          className="sm:mx-auto sm:max-w-lg"
          data-base-ui-swipe-ignore={launching ? "" : undefined}
        >
          <DrawerHeader className="border-b pb-4 text-center md:text-center">
            <DrawerTitle className="flex justify-center">
              <LaunchOnPumpFunLabel />
            </DrawerTitle>
            <DrawerDescription>{LAUNCH_DESCRIPTION}</DrawerDescription>
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">{form}</div>
        </DrawerContent>
      </Drawer>
      <LaunchSuccessDialog
        onOpenChange={handleSuccessOpenChange}
        token={launchedToken}
      />
    </>
  );
};
