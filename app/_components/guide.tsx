"use client";

import { QuestionMarkIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { useIsMobile } from "@/hooks/use-mobile";

const GUIDE_TITLE = "Welcome to Memecoin-O-Mat!";
const GUIDE_DESCRIPTION =
  "The community votes on the next memecoin's traits, AI invents it, and anyone can launch it on Pump.fun. As long as someone is watching, AI keeps inventing new ones.";
const GUIDE_TRIGGER_LABEL = "How Memecoin-O-Mat works";
const GUIDE_SEEN_KEY = "memecoin-o-mat-guide-seen";
const GUIDE_SEEN_VALUE = "1";

const GUIDE_STEPS = [
  {
    title: "Vote on the next coin",
    description:
      "Open Vote & Chat and pick six traits. Each round lasts 30 seconds, and you can change your votes until it closes.",
  },
  {
    title: "Watch it come to life",
    description:
      "When voting ends, AI turns the winning traits into a name, ticker, mascot, and description. New coins appear live in the feed.",
  },
  {
    title: "Launch on Pump.fun",
    description:
      "Finished coins can be launched from the feed. Connect a wallet, review the details, and sign the transaction yourself.",
  },
  {
    title: "Chat while you watch",
    description:
      "Talk with everyone watching as rounds open, coins generate, and the feed keeps going.",
  },
] as const;

const hasSeenGuide = () => {
  try {
    return window.localStorage.getItem(GUIDE_SEEN_KEY) === GUIDE_SEEN_VALUE;
  } catch {
    return false;
  }
};

const markGuideSeen = () => {
  try {
    window.localStorage.setItem(GUIDE_SEEN_KEY, GUIDE_SEEN_VALUE);
  } catch {
    // Storage can be unavailable in private browsing.
  }
};

const GuideSteps = () => (
  <ItemGroup>
    {GUIDE_STEPS.map((step, index) => (
      <Item key={step.title} size="sm" variant="muted">
        <ItemMedia variant="icon">
          <span className="text-muted-foreground font-medium tabular-nums">
            {index + 1}
          </span>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{step.title}</ItemTitle>
          <ItemDescription className="line-clamp-none text-balance">
            {step.description}
          </ItemDescription>
        </ItemContent>
      </Item>
    ))}
  </ItemGroup>
);

export const Guide = () => {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const triggerButton = (
    <Button className="rounded-full" size="icon" variant="outline" />
  );

  useEffect(() => {
    if (!hasSeenGuide()) {
      setOpen(true);
    }
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      markGuideSeen();
    }
  };

  if (isMobile) {
    return (
      <Drawer onOpenChange={handleOpenChange} open={open} showSwipeHandle>
        <DrawerTrigger aria-label={GUIDE_TRIGGER_LABEL} render={triggerButton}>
          <QuestionMarkIcon aria-hidden="true" />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{GUIDE_TITLE}</DrawerTitle>
            <DrawerDescription className="text-balance">
              {GUIDE_DESCRIPTION}
            </DrawerDescription>
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <GuideSteps />
          </div>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button className="w-full" />}>
              Let&apos;s go
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogTrigger aria-label={GUIDE_TRIGGER_LABEL} render={triggerButton}>
        <QuestionMarkIcon aria-hidden="true" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{GUIDE_TITLE}</DialogTitle>
          <DialogDescription className="text-balance">
            {GUIDE_DESCRIPTION}
          </DialogDescription>
        </DialogHeader>
        <GuideSteps />
        <DialogFooter>
          <DialogClose render={<Button className="w-full" />}>
            Let&apos;s go
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
