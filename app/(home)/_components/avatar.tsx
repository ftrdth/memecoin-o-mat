"use client";

import type { ImageLoadingStatus } from "@base-ui/react/avatar";
import { cn } from "cn";
import { ImageOffIcon } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

interface CoinAvatarProps {
  className?: string;
  image: string | null;
  name: string;
  pending?: boolean;
}

export const CoinAvatar = ({
  className,
  image,
  name,
  pending = false,
}: CoinAvatarProps) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const imageFailed = image !== null && failedImage === image;
  const showImage = image !== null && !imageFailed;
  const showSkeleton = pending || showImage;

  const handleLoadingStatusChange = (status: ImageLoadingStatus) => {
    if (status === "error") {
      setFailedImage(image);
    }
  };

  let fallback = (
    <ImageOffIcon aria-hidden="true" className="text-muted-foreground size-6" />
  );
  if (showSkeleton) {
    fallback = (
      <Skeleton aria-hidden="true" className="size-full rounded-2xl" />
    );
  }

  return (
    <Avatar
      className={cn("overflow-hidden rounded-2xl after:rounded-2xl", className)}
    >
      {showImage ? (
        <AvatarImage
          alt={`${name} mascot`}
          className="rounded-2xl"
          onLoadingStatusChange={handleLoadingStatusChange}
          src={image}
        />
      ) : null}
      <AvatarFallback
        className={
          showSkeleton
            ? "overflow-hidden rounded-2xl bg-transparent p-0"
            : "rounded-2xl"
        }
      >
        {fallback}
      </AvatarFallback>
    </Avatar>
  );
};
