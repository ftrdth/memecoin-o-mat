"use client";

import {
  getDefaultConfig,
  getDefaultMobileConfig,
} from "@solana/connector/headless";
import type {
  WalletConnectorId,
  WalletConnectorMetadata,
} from "@solana/connector/react";
import {
  AppProvider,
  useConnector,
  useConnectWallet,
  useWalletConnectors,
} from "@solana/connector/react";
import { ArrowUpRightIcon, WalletIcon } from "lucide-react";
import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";
import { clientEnv } from "@/env/client";
import { useIsMobile } from "@/hooks/use-mobile";

const appName = "Memecoin-O-Mat";
const appUrl = clientEnv.NEXT_PUBLIC_SITE_URL;
const CONNECT_TITLE = "Connect your wallet";
const CONNECT_DESCRIPTION = "Choose a Solana wallet to continue.";

const customRpcUrl = clientEnv.NEXT_PUBLIC_HELIUS_RPC_URL;

const clusters = [
  {
    id: "solana:mainnet" as const,
    label: "Mainnet",
    url: customRpcUrl ?? "https://api.mainnet-beta.solana.com",
  },
  {
    id: "solana:devnet" as const,
    label: "Devnet",
    url: "https://api.devnet.solana.com",
  },
];

const config = getDefaultConfig({
  appName,
  autoConnect: true,
  appUrl,
  enableMobile: true,
  clusters,
});

const mobile = getDefaultMobileConfig({
  appName,
  appUrl,
});

export interface ConnectContextValue {
  closeConnect: () => void;
  isOpen: boolean;
  openConnect: () => void;
  setOpen: (open: boolean) => void;
}

export const ConnectContext = createContext<ConnectContextValue | null>(null);

const useConnectOverlay = () => {
  const context = useContext(ConnectContext);

  if (!context) {
    throw new Error(
      "Connect wallet select must be used within a ConnectProvider"
    );
  }

  return context;
};

const WalletOption = ({
  connectingId,
  connector,
  isConnecting,
  onConnect,
}: {
  connectingId: WalletConnectorId | null;
  connector: WalletConnectorMetadata;
  isConnecting: boolean;
  onConnect: (connectorId: WalletConnectorId) => void;
}) => {
  const isThisConnecting = connectingId === connector.id;
  const isDisabled = isConnecting || !connector.ready;

  const handleClick = () => {
    onConnect(connector.id);
  };

  return (
    <Button
      className="relative h-auto w-full justify-center px-10 py-2.5"
      disabled={isDisabled}
      onClick={handleClick}
      type="button"
      variant="outline"
    >
      <span className="absolute left-3">
        <Avatar size="sm">
          {connector.icon ? <AvatarImage alt="" src={connector.icon} /> : null}
          <AvatarFallback>
            <WalletIcon aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
      </span>
      <span>{connector.name}</span>
      {isThisConnecting ? <Spinner className="absolute right-3" /> : null}
    </Button>
  );
};

const WalletSelectList = ({
  connectingId,
  onConnect,
}: {
  connectingId: WalletConnectorId | null;
  onConnect: (connectorId: WalletConnectorId) => void;
}) => {
  const connectors = useWalletConnectors();
  const { isConnecting, isError, walletError } = useConnector();

  if (connectors.length === 0) {
    return (
      <Empty className="p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <WalletIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>No wallets found</EmptyTitle>
          <EmptyDescription>
            Please install a wallet to continue.
          </EmptyDescription>
          <Button
            className="w-36"
            nativeButton={false}
            render={
              <a
                href="https://solana.com/wallets?category=consumer"
                rel="noopener"
                target="_blank"
              />
            }
            size="lg"
          >
            Get a wallet <ArrowUpRightIcon />
          </Button>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {isError && walletError ? (
        <Alert variant="destructive">
          <AlertTitle>Could not connect</AlertTitle>
          <AlertDescription>{walletError.message}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-col gap-2">
        {connectors.map((connector) => (
          <WalletOption
            connectingId={connectingId}
            connector={connector}
            isConnecting={isConnecting}
            key={connector.id}
            onConnect={onConnect}
          />
        ))}
      </div>
    </div>
  );
};

const ConnectWalletSelect = () => {
  const isMobile = useIsMobile();
  const { isOpen, setOpen } = useConnectOverlay();
  const { connect } = useConnectWallet();
  const [connectingId, setConnectingId] = useState<WalletConnectorId | null>(
    null
  );

  const handleConnect = async (connectorId: WalletConnectorId) => {
    setConnectingId(connectorId);
    try {
      await connect(connectorId);
      setOpen(false);
    } catch (error) {
      console.error("Could not connect wallet", error);
    } finally {
      setConnectingId(null);
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (connectingId !== null && !nextOpen) {
      return;
    }
    setOpen(nextOpen);
  };

  const walletList = (
    <WalletSelectList connectingId={connectingId} onConnect={handleConnect} />
  );

  if (isMobile) {
    return (
      <Drawer onOpenChange={handleOpenChange} open={isOpen} showSwipeHandle>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{CONNECT_TITLE}</DrawerTitle>
            <DrawerDescription>{CONNECT_DESCRIPTION}</DrawerDescription>
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">{walletList}</div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={isOpen}>
      <DialogContent className="max-w-sm!">
        <DialogHeader>
          <DialogTitle>{CONNECT_TITLE}</DialogTitle>
          <DialogDescription>{CONNECT_DESCRIPTION}</DialogDescription>
        </DialogHeader>
        {walletList}
      </DialogContent>
    </Dialog>
  );
};

const ConnectOverlayProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openConnect = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeConnect = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      closeConnect,
      isOpen,
      openConnect,
      setOpen: setIsOpen,
    }),
    [closeConnect, isOpen, openConnect]
  );

  return (
    <ConnectContext.Provider value={value}>
      {children}
      <ConnectWalletSelect />
    </ConnectContext.Provider>
  );
};

export function ConnectProvider({ children }: { children: ReactNode }) {
  return (
    <AppProvider connectorConfig={config} mobile={mobile}>
      <ConnectOverlayProvider>{children}</ConnectOverlayProvider>
    </AppProvider>
  );
}
