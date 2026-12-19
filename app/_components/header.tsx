"use client";

import {
  CheckIcon,
  CopyIcon,
  EllipsisIcon,
  LoaderPinwheelIcon,
  MoonIcon,
  ShareIcon,
  SunIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaGithub as GitHubIcon } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useThemeToggle } from "@/components/providers/theme";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { useCopyTextToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useIsMobile } from "@/hooks/use-mobile";
import { useOnlinePresence } from "@/hooks/use-online-presence";
import { useUserContext } from "@/hooks/use-user-context";
import { useVisibleQuery } from "@/hooks/use-visible-query";
import { siteConfig } from "@/lib/config";
import { Guide } from "./guide";

const SHARE_TITLE = "Share Memecoin-O-Mat";

const Share = () => {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [copyToClipboard, isCopied] = useCopyTextToClipboard({
    onError: () =>
      setMessage(
        "Unable to copy the link. Copy the URL from your address bar."
      ),
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setMessage(null);
    }
    setOpen(nextOpen);
  };

  const handlePost = () => {
    const postUrl = new URL("https://x.com/intent/tweet");
    postUrl.searchParams.set(
      "url",
      siteConfig.url.replace("http://", "").replace("https://", "")
    );
    window.open(postUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    setMessage(null);
    await copyToClipboard(siteConfig.url);
  };

  const handleShare = async () => {
    setMessage(null);
    setIsSharing(true);
    const { url } = siteConfig;

    try {
      if (navigator.share) {
        await navigator.share({ title: "Memecoin-O-Mat", url });
        setOpen(false);
        return;
      }

      await copyToClipboard(url);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Unable to share. Copy the URL from your address bar.");
      }
    } finally {
      setIsSharing(false);
    }
  };

  const triggerButton = (
    <Button className="rounded-full" size="icon" variant="outline" />
  );
  const CopyLinkIcon = isCopied ? CheckIcon : CopyIcon;
  const shareActions = (
    <div className="flex flex-col gap-2">
      <Button
        aria-label="Post on X (opens in a new tab)"
        onClick={handlePost}
        type="button"
      >
        Post on <FaXTwitter aria-hidden="true" data-icon="inline-end" />
      </Button>
      <Button
        aria-label={isCopied ? "Copy link, copied to clipboard" : undefined}
        aria-live="polite"
        onClick={handleCopyLink}
        type="button"
        variant="secondary"
      >
        <CopyLinkIcon aria-hidden="true" data-icon="inline-start" />
        Copy link
      </Button>
      <Button
        className="text-muted-foreground"
        disabled={isSharing}
        onClick={handleShare}
        type="button"
        variant="outline"
      >
        More <EllipsisIcon aria-hidden="true" data-icon="inline-end" />
      </Button>
      {message !== null && (
        <p className="text-muted-foreground text-center text-sm" role="status">
          {message}
        </p>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <Drawer onOpenChange={handleOpenChange} open={open} showSwipeHandle>
        <DrawerTrigger aria-label={SHARE_TITLE} render={triggerButton}>
          <ShareIcon aria-hidden="true" />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{SHARE_TITLE}</DrawerTitle>
          </DrawerHeader>
          <DrawerFooter className="pt-4">{shareActions}</DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogTrigger aria-label={SHARE_TITLE} render={triggerButton}>
        <ShareIcon aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="max-w-xs!">
        <DialogHeader>
          <DialogTitle>{SHARE_TITLE}</DialogTitle>
        </DialogHeader>
        {shareActions}
      </DialogContent>
    </Dialog>
  );
};

export const Header = () => {
  const { isDark, toggleTheme } = useThemeToggle({ variant: "circle" });
  const { isAuthenticated, isLoading } = useUserContext();
  const canQuery = isAuthenticated && !isLoading;
  const onlineCount = useOnlinePresence(canQuery);
  const memecoinCount = useVisibleQuery(
    api.memecoins.count,
    canQuery ? {} : "skip"
  );

  return (
    <>
      <div className="mx-auto flex w-full max-w-2xl items-center justify-center gap-4 p-2 px-4">
        {typeof onlineCount === "number" ? (
          <p className="text-muted-foreground flex items-center gap-1 text-sm tabular-nums">
            <span
              aria-hidden="true"
              className="size-2 animate-pulse rounded-full bg-green-500 motion-reduce:animate-none"
            />
            {onlineCount.toLocaleString()} people watching
          </p>
        ) : (
          <Skeleton className="h-5 w-[158px] motion-reduce:animate-none">
            <span className="sr-only">Loading online count</span>
          </Skeleton>
        )}
        {memecoinCount === null || memecoinCount === undefined ? (
          <Skeleton className="h-5 w-[158px] motion-reduce:animate-none">
            <span className="sr-only">Loading memecoin count</span>
          </Skeleton>
        ) : (
          <p className="text-muted-foreground flex items-center gap-1 text-sm tabular-nums">
            <span
              aria-hidden="true"
              className="bg-primary size-2 animate-pulse rounded-full motion-reduce:animate-none"
            />
            {memecoinCount.toLocaleString()} memecoins invented
          </p>
        )}
      </div>
      <header className="bg-background sticky top-0 z-50 w-full">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-1 px-4 py-2 sm:gap-4">
          <Link
            aria-label="Memecoin-O-Mat"
            className="inline-flex items-center text-lg font-bold tracking-tight"
            href="/"
            tabIndex={-1}
          >
            Memecoin-
            <LoaderPinwheelIcon
              aria-hidden="true"
              className="size-5 animate-spin motion-reduce:animate-none"
            />
            -Mat
          </Link>
          <div className="flex items-center gap-1 sm:gap-3">
            <Share />
            <Guide />
            <Button
              aria-label="Dark mode"
              aria-pressed={isDark}
              className="rounded-full"
              onClick={toggleTheme}
              size="icon"
              type="button"
              variant="outline"
            >
              <SunIcon aria-hidden="true" className="hidden dark:block" />
              <MoonIcon aria-hidden="true" className="dark:hidden" />
            </Button>
            <Button
              aria-label="GitHub repository (opens in a new tab)"
              className="rounded-full"
              nativeButton={false}
              render={
                <a
                  href={siteConfig.links.github}
                  rel="noopener noreferrer"
                  target="_blank"
                />
              }
              size="icon"
              variant="outline"
            >
              <GitHubIcon aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>
    </>
  );
};
