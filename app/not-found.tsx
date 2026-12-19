import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function NotFound() {
  return (
    <section className="h-full">
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyMedia
            className="text-primary rounded-full text-xs"
            variant="icon"
          >
            404
          </EmptyMedia>
          <EmptyTitle>Page not found</EmptyTitle>
          <EmptyDescription className="max-w-xs text-pretty">
            The page you're looking for doesn't exist.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-3">
          <Button
            className="w-40"
            nativeButton={false}
            render={<Link href="/" />}
            size="lg"
          >
            Back to Home
          </Button>
        </EmptyContent>
      </Empty>
    </section>
  );
}
