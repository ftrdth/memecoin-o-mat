"use client";

import { XIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVoteSidebar } from "@/hooks/use-vote-sidebar";
import { StreamChat } from "./chat";
import { VotingTab } from "./voting";

export const VoteChatSidebar = () => {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  const { setTab, tab } = useVoteSidebar();
  const expanded = isMobile ? openMobile : open;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open && !isMobile) {
      closeRef.current?.focus({ preventScroll: true });
    }
  }, [isMobile, open]);

  const closeSidebar = () => {
    toggleSidebar();
    if (!isMobile) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  };

  const handleTabChange = (value: string) => {
    if (value === "chat" || value === "vote") {
      setTab(value);
    }
  };

  return (
    <>
      <div className="fixed top-1/2 right-0 z-30 -translate-y-1/2">
        <Button
          aria-controls={
            isMobile && !openMobile ? undefined : "chat-vote-sidebar"
          }
          aria-expanded={expanded}
          className="h-auto w-10 rounded-none px-2 py-4 shadow-lg [writing-mode:vertical-rl]"
          onClick={toggleSidebar}
          ref={triggerRef}
          tabIndex={expanded ? -1 : 0}
          type="button"
        >
          Vote &amp; Chat
        </Button>
      </div>
      <Sidebar className="z-40" side="right">
        <section
          aria-labelledby="chat-vote-heading"
          className="flex min-h-0 flex-1 flex-col"
          id="chat-vote-sidebar"
          inert={!expanded}
        >
          <SidebarHeader className="flex-row items-center justify-between border-b p-4">
            <h2 className="font-semibold" id="chat-vote-heading">
              Vote &amp; Chat
            </h2>
            <Button
              aria-label="Close Vote & Chat"
              onClick={closeSidebar}
              ref={closeRef}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <XIcon aria-hidden="true" />
            </Button>
          </SidebarHeader>
          <SidebarContent>
            <Tabs
              className="min-h-0 flex-1 gap-0"
              onValueChange={handleTabChange}
              value={tab}
            >
              <TabsList
                aria-label="Vote and chat"
                className="w-full shrink-0 rounded-none p-0"
              >
                <TabsTrigger className="h-full rounded-none p-0" value="vote">
                  Vote
                </TabsTrigger>
                <TabsTrigger className="h-full rounded-none p-0" value="chat">
                  Chat
                </TabsTrigger>
              </TabsList>
              <TabsContent
                className="flex min-h-0 flex-col overflow-hidden p-0"
                keepMounted
                value="vote"
              >
                <VotingTab enabled={expanded && tab === "vote"} />
              </TabsContent>
              <TabsContent
                className="min-h-0 overflow-hidden p-0"
                keepMounted
                value="chat"
              >
                <StreamChat enabled={expanded && tab === "chat"} />
              </TabsContent>
            </Tabs>
          </SidebarContent>
        </section>
      </Sidebar>
    </>
  );
};
