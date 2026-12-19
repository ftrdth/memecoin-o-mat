import { z } from "zod";

export const memecoinMetadataSchema = z.object({
  name: z.string().trim().min(1, "Required").max(32, "Maximum 32 characters"),
  symbol: z
    .string()
    .trim()
    .min(1, "Required")
    .max(10, "Maximum 10 characters")
    .regex(/^[A-Z0-9]+$/u, "Must be uppercase letters and numbers only")
    .toUpperCase(),
  description: z.string().max(500, "Maximum 500 characters"),
});

const HTTP_URL_PREFIX_PATTERN = /^http:\/\//iu;
const HTTPS_URL_PREFIX_PATTERN = /^https:\/\//iu;

export const upgradeHttpUrlToHttps = (value: string) =>
  value.replace(HTTP_URL_PREFIX_PATTERN, "https://");

const WEBSITE_URL_PATTERN =
  /^https:\/\/(?:www\.)?[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z]{2,20}\b(?:[-a-zA-Z0-9()@:%_.~#?&/=]*)$/iu;
const TWITTER_URL_PATTERN =
  /^https:\/\/(?:www\.)?(?:twitter\.com|x\.com)\/.+/iu;
const TELEGRAM_URL_PATTERN =
  /^https:\/\/(?:t\.me|telegram\.me)\/[a-zA-Z0-9_]+$/iu;
const WWW_HOST_PREFIX_PATTERN = /^www\./iu;

const WEBSITE_HTTP_ERROR =
  "Website link cannot use 'http'. Please use 'https'.";
const WEBSITE_HTTPS_ERROR = "Website must start with 'https://'.";
const WEBSITE_INVALID_ERROR =
  "Please enter a valid website link (e.g. https://example.com)";
const TWITTER_ERROR =
  "Please enter a valid Twitter link (https://x.com/username)";
const TELEGRAM_ERROR =
  "Please enter a valid Telegram link (e.g. https://t.me/username)";

export const MAX_FIRST_BUY_SOL = 70;
export const SOL_AMOUNT_PATTERN = /^(?:0|[1-9]\d*)?(?:\.\d{0,9})?$/u;

const addCustomIssue = (ctx: z.RefinementCtx, message: string) => {
  ctx.addIssue({
    code: "custom",
    message,
  });
};

const normalizeTwitterUrl = (value: string) => {
  const url = new URL(value);
  const hostname = url.hostname
    .replace(WWW_HOST_PREFIX_PATTERN, "")
    .toLowerCase();
  url.hostname = hostname === "twitter.com" ? "x.com" : hostname;
  return url.href;
};

const normalizeTelegramUrl = (value: string) => {
  const url = new URL(value);
  if (url.hostname.toLowerCase() === "telegram.me") {
    url.hostname = "t.me";
  }
  return url.href;
};

const socialLinkValueSchema = z
  .string()
  .trim()
  .overwrite(upgradeHttpUrlToHttps);

const websiteSchema = socialLinkValueSchema.superRefine((value, ctx) => {
  if (value === "") {
    return;
  }
  if (HTTP_URL_PREFIX_PATTERN.test(value)) {
    addCustomIssue(ctx, WEBSITE_HTTP_ERROR);
    return;
  }
  if (!HTTPS_URL_PREFIX_PATTERN.test(value)) {
    addCustomIssue(ctx, WEBSITE_HTTPS_ERROR);
    return;
  }
  if (!WEBSITE_URL_PATTERN.test(value)) {
    addCustomIssue(ctx, WEBSITE_INVALID_ERROR);
  }
});

const twitterSchema = socialLinkValueSchema
  .superRefine((value, ctx) => {
    if (value !== "" && !TWITTER_URL_PATTERN.test(value)) {
      addCustomIssue(ctx, TWITTER_ERROR);
    }
  })
  .transform((value) =>
    value === "" || !TWITTER_URL_PATTERN.test(value)
      ? value
      : normalizeTwitterUrl(value)
  );

const telegramSchema = socialLinkValueSchema
  .superRefine((value, ctx) => {
    if (value !== "" && !TELEGRAM_URL_PATTERN.test(value)) {
      addCustomIssue(ctx, TELEGRAM_ERROR);
    }
  })
  .transform((value) =>
    value === "" || !TELEGRAM_URL_PATTERN.test(value)
      ? value
      : normalizeTelegramUrl(value)
  );

export const tokenMetadataSchema = memecoinMetadataSchema.extend({
  name: memecoinMetadataSchema.shape.name.refine(
    (name) => new TextEncoder().encode(name).length <= 32,
    "Maximum 32 bytes"
  ),
  website: websiteSchema,
  twitter: twitterSchema,
  telegram: telegramSchema,
});

export const launchCoinSchema = tokenMetadataSchema.extend({
  firstBuySol: z
    .string()
    .trim()
    .refine((value) => value !== "." && SOL_AMOUNT_PATTERN.test(value), {
      abort: true,
      message:
        "Enter a nonnegative SOL amount with up to 9 decimal places and no leading zeros.",
    })
    .refine(
      (value) => Number(value) <= MAX_FIRST_BUY_SOL,
      `Maximum ${MAX_FIRST_BUY_SOL} SOL`
    ),
  sponsorCreatorRewards: z.boolean(),
});

export type LaunchCoinFormValues = z.infer<typeof launchCoinSchema>;
