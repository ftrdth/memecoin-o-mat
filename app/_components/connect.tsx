"use client";

import type {
  ClusterElementRenderProps,
  SolanaClusterId,
} from "@solana/connector/react";
import {
  ClusterElement,
  useCluster,
  useConnector,
  useDisconnectWallet,
} from "@solana/connector/react";
import { cn } from "cn";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CopyIcon,
  GlobeIcon,
  PowerIcon,
  WalletIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { clientEnv } from "@/env/client";
import { useCopyTextToClipboard } from "@/hooks/use-copy-to-clipboard";

const ADDRESS_PREFIX_LENGTH = 6;
const ADDRESS_SUFFIX_LENGTH = 6;
const CLUSTER_SWITCH_ID = "wallet-cluster-switch";
const DEVNET_CLUSTER_ID = "solana:devnet" as const;
const MAINNET_CLUSTER_ID = "solana:mainnet" as const;
const IS_DEVELOPMENT = clientEnv.NEXT_PUBLIC_NODE_ENV === "development";
const SELF_CUSTODIAL_MESSAGE =
  "100% self-custodial. You sign every transaction.";

const formatAddress = (address: string) =>
  `${address.slice(0, ADDRESS_PREFIX_LENGTH)}...${address.slice(-ADDRESS_SUFFIX_LENGTH)}`;

const getSolscanAccountUrl = (address: string, isDevnet: boolean) => {
  const url = new URL(`https://solscan.io/account/${address}`);
  if (isDevnet) {
    url.searchParams.set("cluster", "devnet");
  }
  return url.toString();
};

const ClusterSwitchField = ({
  isMainnet,
  setCluster,
}: {
  isMainnet: boolean;
  setCluster: (id: SolanaClusterId) => Promise<void>;
}) => {
  const clusterLabel = isMainnet ? "Mainnet" : "Devnet";

  const handleCheckedChange = async (checked: boolean) => {
    const nextClusterId = checked ? MAINNET_CLUSTER_ID : DEVNET_CLUSTER_ID;
    await setCluster(nextClusterId);
  };

  return (
    <Field className="px-3 py-2" orientation="horizontal">
      <FieldLabel htmlFor={CLUSTER_SWITCH_ID}>
        <GlobeIcon className="size-4" />
        {clusterLabel}
      </FieldLabel>
      <Switch
        aria-label="Use Mainnet"
        checked={isMainnet}
        id={CLUSTER_SWITCH_ID}
        onCheckedChange={handleCheckedChange}
      />
    </Field>
  );
};

const renderClusterSwitch = ({
  isMainnet,
  setCluster,
}: ClusterElementRenderProps) => (
  <ClusterSwitchField isMainnet={isMainnet} setCluster={setCluster} />
);

const ClusterSwitch = () => <ClusterElement render={renderClusterSwitch} />;

const ConnectedWalletDropdown = ({
  address,
  connectorIcon,
  connectorName,
  disabled,
}: {
  address: string;
  connectorIcon?: string;
  connectorName: string;
  disabled: boolean;
}) => {
  const { isDevnet } = useCluster();
  const { disconnect, isDisconnecting } = useDisconnectWallet();
  const [copyToClipboard] = useCopyTextToClipboard({
    onCopy: () => {
      toast.add({ type: "success", title: "Wallet address copied" });
    },
  });
  const explorerUrl = getSolscanAccountUrl(address, isDevnet);

  const handleCopyAddress = async () => {
    await copyToClipboard(address);
  };

  const handleDisconnect = async () => {
    await disconnect();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={disabled}
        render={
          <Button
            aria-label={`${connectorName} ${formatAddress(address)}`}
            className="relative w-full justify-center"
            size="lg"
            variant="outline"
          />
        }
      >
        <span className="absolute left-3">
          <Avatar size="sm">
            {connectorIcon ? <AvatarImage alt="" src={connectorIcon} /> : null}
            <AvatarFallback>
              <WalletIcon aria-hidden="true" />
            </AvatarFallback>
          </Avatar>
        </span>
        <span>{formatAddress(address)}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className="absolute right-3"
          data-icon="inline-end"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem
          className="text-destructive! hover:text-foreground!"
          disabled={isDisconnecting}
          onClick={handleDisconnect}
        >
          <PowerIcon aria-hidden="true" />
          Disconnect
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleCopyAddress}>
          <CopyIcon aria-hidden="true" />
          Copy address
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          aria-label="Explorer (opens in a new tab)"
          render={
            <a href={explorerUrl} rel="noopener noreferrer" target="_blank" />
          }
        >
          <ArrowUpRightIcon aria-hidden="true" />
          Explorer
        </DropdownMenuItem>

        {IS_DEVELOPMENT ? (
          <>
            <DropdownMenuSeparator />
            <ClusterSwitch />
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const LaunchWalletStatus = ({
  disabled = false,
}: {
  disabled?: boolean;
}) => {
  const { account, connector, isConnected } = useConnector();
  const address = account ? String(account) : "";

  if (isConnected && account && connector) {
    return (
      <ConnectedWalletDropdown
        address={address}
        connectorIcon={connector.icon}
        connectorName={connector.name}
        disabled={disabled}
      />
    );
  }

  return (
    <p
      className={cn(
        buttonVariants({ size: "lg", variant: "outline" }),
        "text-muted-foreground pointer-events-none w-full font-normal"
      )}
    >
      {SELF_CUSTODIAL_MESSAGE}
    </p>
  );
};
