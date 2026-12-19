"use client";

import { useAction, useConvexAuth } from "convex/react";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { Channel as StreamChannel } from "stream-chat";
import { StreamChat as StreamClient } from "stream-chat";
import {
  Channel,
  Chat,
  ChatProvider,
  MessageComposer,
  useChatContext,
  VirtualizedMessageList,
} from "stream-chat-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { clientEnv } from "@/env/client";
import { usePageVisibility } from "@/hooks/use-page-visibility";

interface ChatCredentials {
  token: string;
  userId: string;
}

interface ChatRequest {
  authenticated: boolean;
}

interface ChatConnection {
  channel: StreamChannel;
  client: StreamClient;
  request: ChatRequest;
}

const ChatTheme = ({
  children,
  theme,
}: {
  children: ReactNode;
  theme: string;
}) => {
  const context = useChatContext();

  // Stream Chat 15.2 memoizes its context without the theme prop as a dependency.
  return <ChatProvider value={{ ...context, theme }}>{children}</ChatProvider>;
};

const USER_NUMBER_MODULO = 10_000;
const USER_NUMBER_LENGTH = 4;

const createPlaceholderName = () => {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  const digits = String(values[0] % USER_NUMBER_MODULO).padStart(
    USER_NUMBER_LENGTH,
    "0"
  );
  return `User ${digits}`;
};

const connectChatUser = async (
  client: StreamClient,
  authenticate: () => Promise<ChatCredentials>,
  signal: AbortSignal
) => {
  const { userId, token } = await authenticate();
  signal.throwIfAborted();

  let initialToken: string | undefined = token;
  await client.connectUser(
    { id: userId, name: createPlaceholderName() },
    async () => {
      signal.throwIfAborted();
      if (initialToken) {
        const currentToken = initialToken;
        initialToken = undefined;
        return currentToken;
      }

      const refreshed = await authenticate();
      signal.throwIfAborted();
      if (refreshed.userId !== userId) {
        throw new Error("The chat user has changed.");
      }
      return refreshed.token;
    }
  );
};

export const StreamChat = ({ enabled }: { enabled: boolean }) => {
  const authenticate = useAction(api.chat.authenticate);
  const { isAuthenticated } = useConvexAuth();
  const visible = usePageVisibility();
  const shouldConnect = enabled && visible;
  const { resolvedTheme } = useTheme();
  const chatTheme =
    resolvedTheme === "light" ? "messaging light" : "str-chat__theme-dark";
  const [request, setRequest] = useState<ChatRequest>({ authenticated: false });
  const [connectionRequest, setConnectionRequest] =
    useState<ChatRequest | null>(null);
  const [connection, setConnection] = useState<ChatConnection | "failed">();
  const [joinFailed, setJoinFailed] = useState(false);
  const socketOperations = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    if (!isAuthenticated && request.authenticated) {
      setRequest({ authenticated: false });
    }
  }, [isAuthenticated, request.authenticated]);

  useEffect(() => {
    if (shouldConnect && connectionRequest !== request) {
      setConnectionRequest(request);
    }
  }, [shouldConnect, connectionRequest, request]);

  useEffect(() => {
    if (!connectionRequest) {
      return;
    }

    const client = new StreamClient(clientEnv.NEXT_PUBLIC_STREAM_CHAT_API_KEY);
    const controller = new AbortController();
    const { signal } = controller;

    const disconnect = () => {
      client.disconnectUser().catch((error) => {
        console.error("Could not disconnect from chat", error);
      });
    };

    const connect = async () => {
      try {
        if (connectionRequest.authenticated) {
          await connectChatUser(client, () => authenticate({}), signal);
        } else {
          await client.connectAnonymousUser();
        }

        signal.throwIfAborted();
        const channel = await client
          .channel("livestream", "global")
          .watch({ messages: { limit: 30 } }, { signal });
        if (!signal.aborted) {
          setConnection({ channel, client, request: connectionRequest });
        }
      } catch (error) {
        if (signal.aborted) {
          return;
        }

        console.error("Could not connect to chat", error);
        disconnect();
        if (connectionRequest.authenticated) {
          setJoinFailed(true);
          setRequest({ authenticated: false });
        } else {
          setConnection("failed");
        }
      }
    };

    setConnection(undefined);
    const connectionAttempt = connect();

    return () => {
      controller.abort();
      // Stream Chat builds the WebSocket auth payload after an await. Disconnecting
      // first deletes `_user`, so the handshake goes out without `user_details.id`.
      connectionAttempt.finally(disconnect);
    };
  }, [authenticate, connectionRequest]);

  const connectionFailed = connection === "failed";
  const activeConnection =
    typeof connection === "object" &&
    connection.request === request &&
    (!request.authenticated || isAuthenticated)
      ? connection
      : undefined;
  const connectedClient =
    typeof connection === "object" ? connection.client : undefined;
  const shouldOpenSocket = shouldConnect && activeConnection !== undefined;

  useEffect(() => {
    if (!connectedClient) {
      return;
    }

    const syncSocket = async () => {
      if (shouldOpenSocket) {
        await connectedClient.openConnection();
      } else {
        await connectedClient.closeConnection();
      }
    };

    // Retain the user and channel state across backgrounding, and serialize
    // socket operations when the visitor switches tabs quickly.
    socketOperations.current = socketOperations.current
      .then(syncSocket)
      .catch((error) => {
        console.error("Could not update chat connection", error);
      });
  }, [connectedClient, shouldOpenSocket]);

  const canWrite = activeConnection?.request.authenticated === true;

  const startChatting = () => {
    setJoinFailed(false);
    setRequest({ authenticated: true });
  };

  const retryConnection = () => {
    setRequest({ authenticated: false });
  };

  if (!(activeConnection || connectionFailed)) {
    return (
      <Skeleton
        aria-label={
          request.authenticated ? "Connecting to chat" : "Loading chat"
        }
        className="size-full rounded-none"
        role="status"
      />
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-hidden">
        {activeConnection ? (
          <Chat client={activeConnection.client} theme={chatTheme}>
            <ChatTheme theme={chatTheme}>
              <Channel channel={activeConnection.channel}>
                <VirtualizedMessageList stickToBottomScrollBehavior="auto" />
                {canWrite && <MessageComposer />}
              </Channel>
            </ChatTheme>
          </Chat>
        ) : null}
        {connectionFailed && (
          <div className="flex flex-col items-start gap-2">
            <p role="alert">Could not load chat.</p>
            <Button onClick={retryConnection} type="button" variant="outline">
              Retry
            </Button>
          </div>
        )}
      </div>
      {!canWrite && (
        <div className="bg-muted flex shrink-0 flex-col gap-2 p-4">
          {joinFailed ? (
            <p role="alert">Could not start chatting. Try again.</p>
          ) : null}
          <Button
            className="h-[50px]"
            disabled={!isAuthenticated || request.authenticated}
            onClick={startChatting}
            type="button"
          >
            Start chatting
          </Button>
        </div>
      )}
    </div>
  );
};
