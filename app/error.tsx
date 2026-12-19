"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="h-full">
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyMedia
            className="border-destructive text-destructive rounded-full border text-xs"
            variant="icon"
          >
            500
          </EmptyMedia>
          <EmptyTitle>Server error</EmptyTitle>
          <EmptyDescription className="max-w-xs text-pretty">
            Something went wrong.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-3">
          <Button
            className="w-32"
            nativeButton={false}
            render={<Link href="/" />}
            size="lg"
            variant="outline"
          >
            Back to Home
          </Button>
          <Button className="w-32" onClick={retry} size="lg">
            Retry
          </Button>
        </EmptyContent>
      </Empty>
    </section>
  );
}
