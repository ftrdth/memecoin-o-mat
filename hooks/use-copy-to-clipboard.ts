"use client";

import { useState } from "react";

function legacyCopyToClipboard(value: string) {
  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  textArea.style.pointerEvents = "none";

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  textArea.setSelectionRange(0, value.length);

  let hasCopied = false;
  try {
    hasCopied = document.execCommand("copy");
  } catch {
    hasCopied = false;
  }

  document.body.removeChild(textArea);

  return hasCopied;
}

export function useCopyTextToClipboard({
  timeout = 2000,
  onCopy,
  onError,
}: {
  timeout?: number;
  onCopy?: () => void;
  onError?: () => void;
} = {}) {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = async (value: string) => {
    if (typeof window === "undefined") {
      return;
    }

    if (!value) {
      return;
    }

    let hasCopied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        hasCopied = true;
      } catch {
        hasCopied = legacyCopyToClipboard(value);
      }
    } else {
      hasCopied = legacyCopyToClipboard(value);
    }

    if (!hasCopied) {
      if (onError) {
        onError();
      }
      return;
    }

    setIsCopied(true);

    if (onCopy) {
      onCopy();
    }

    if (timeout !== 0) {
      setTimeout(() => {
        setIsCopied(false);
      }, timeout);
    }
  };

  return [copyToClipboard, isCopied] as const;
}
