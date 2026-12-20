import type { VotingCategory } from "@/convex/voting";
import {
  CATEGORIES_PER_ROUND,
  CORE_CATEGORIES,
  CORE_TRAIT_POOLS,
  MAX_GENERATION_ATTEMPTS,
  OPTIONS_PER_CATEGORY,
  VOTING_DURATION_MS,
  WILDCARD_CATEGORIES,
} from "@/convex/voting";
import { siteConfig } from "@/lib/config";

const VOTING_DURATION_SECONDS = VOTING_DURATION_MS / 1000;
const TEXT_CONTENT_TYPE = "text/plain; charset=utf-8";

const siteUrl = new URL("/", siteConfig.url).href;
const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
const tokenMetadataUrl = `${siteUrl}{mint}/metadata.json`;
const coinImageUrl = `${siteUrl}{idOrAddress}/image.webp`;

const formatOption = (option: VotingCategory["options"][number]) =>
  `${option.emoji} ${option.label}`;

const formatCategory = (category: VotingCategory) =>
  `- ${category.emoji} **${category.label}**: ${category.options.map(formatOption).join(", ")}`;

const formatPool = (pool: VotingCategory["options"], index: number) =>
  `- Pool ${index + 1}: ${pool.map(formatOption).join(", ")}`;

const formatCoreCategoryPools = (category: VotingCategory) => {
  const pools =
    Object.entries(CORE_TRAIT_POOLS).find(
      ([key]) => key === category.key
    )?.[1] ?? [];
  return [
    `- ${category.emoji} **${category.label}**: one of the ${pools.length} rotating pools below`,
    pools.map(formatPool).join("\n"),
  ].join("\n");
};

export const llmsTextResponse = (body: string) =>
  new Response(body.endsWith("\n") ? body : `${body}\n`, {
    headers: {
      "Content-Type": TEXT_CONTENT_TYPE,
      Link: `</llms.txt>; rel="describedby", </llms-full.txt>; rel="alternate"; type="text/plain"`,
    },
  });

export const llmsTxt = () => `# ${siteConfig.name}

> ${siteConfig.meta.description}

Base URL: ${siteUrl}

${siteConfig.name} is a live entertainment site. Visitors vote on the next memecoin's traits, AI invents the coin from the winning traits, and anyone can launch a finished coin on Pump.fun from their own Solana wallet. New coins keep appearing while someone is watching.

The homepage is a live JavaScript app. Prefer this file and [${absoluteUrl("/llms-full.txt")}](${absoluteUrl("/llms-full.txt")}) over scraping the UI.

Key facts:

- Each voting round lasts ${VOTING_DURATION_SECONDS} seconds and covers ${CATEGORIES_PER_ROUND} trait categories with ${OPTIONS_PER_CATEGORY} options each.
- Votes can be changed until the round closes. The winning option in each category becomes creative DNA for the next coin.
- AI writes the name, ticker, description, and mascot image. Names and tickers are unique across invented coins.
- Launching is optional. The visitor reviews the details, connects a wallet, and signs the Pump.fun transaction.
- Invented coins are fictional mascots. Nothing on this site is financial advice or a promise of returns.

## Start here

- [Full site guide](${absoluteUrl("/llms-full.txt")}): Complete description of voting, generation, launching, public URLs, and constraints
- [Homepage](${siteUrl}): Live feed of invented memecoins, voting, chat, and launch

## How it works

- [How ${siteConfig.name} works](${absoluteUrl("/llms-full.txt")}#how-it-works): Vote, invent, launch, and chat
- [Voting](${absoluteUrl("/llms-full.txt")}#voting): ${VOTING_DURATION_SECONDS}-second rounds, trait catalog, and winner selection
- [Generation](${absoluteUrl("/llms-full.txt")}#generation): How winning traits become a name, ticker, description, and mascot
- [Launching on Pump.fun](${absoluteUrl("/llms-full.txt")}#launching-on-pumpfun): Wallet-signed launch, metadata, and optional first buy

## Machine-readable resources

- [llms-full.txt](${absoluteUrl("/llms-full.txt")}): Full markdown documentation for this site
- [Sitemap](${absoluteUrl("/sitemap.xml")}): Indexable pages
- [Robots](${absoluteUrl("/robots.txt")}): Crawler rules
- [Web app manifest](${absoluteUrl("/manifest.webmanifest")}): App name, description, and icons
- [Open Graph image](${siteConfig.ogImage}): Site preview image
- [Token metadata](${tokenMetadataUrl}): Pump.fun metadata JSON for a launched mint address
- [Coin image](${coinImageUrl}): WebP mascot image for a memecoin ID or launched mint address

## Optional

- [Pump.fun](https://pump.fun): Solana launchpad used for optional token launches
`;

export const llmsFullTxt = () => `# ${siteConfig.name}

> ${siteConfig.meta.description}

Base URL: ${siteUrl}

This is the full LLM-readable guide for ${siteConfig.name}. The shorter index lives at [${absoluteUrl("/llms.txt")}](${absoluteUrl("/llms.txt")}).

${siteConfig.name} is a live, community-shaped memecoin generator. People watching the site vote on the next coin's traits. When a round ends, AI invents a fictional memecoin from the winning traits and adds it to the public feed. Anyone can then launch that coin on Pump.fun. Generation continues while at least one person is watching.

The product is entertainment. Coins are original fictional mascots. Launching a token is optional and happens in the visitor's own wallet. Nothing on this site is financial advice, trading advice, or a promise of returns.

## How it works

1. Open [${siteUrl}](${siteUrl}). After a Cloudflare Turnstile check, the site signs the visitor in anonymously. No username or password is required.
2. Open **Vote & Chat** and pick one option in each of the ${CATEGORIES_PER_ROUND} trait categories. A round lasts ${VOTING_DURATION_SECONDS} seconds. Votes can be changed until the round closes.
3. When voting ends, AI turns the winning traits into a name, ticker, mascot image, and description. The new coin appears live in the feed.
4. Finished coins can be launched from the feed. The visitor reviews the details, connects a Solana wallet, and signs the transaction.
5. Chat stays available while rounds open, coins generate, and the feed keeps going.

A first visit opens a short how-it-works guide. Later visits skip that guide.

## Site map

${siteConfig.name} has one human-facing page and a small set of machine-readable URLs.

- [${siteUrl}](${siteUrl}): Homepage with the live feed, Vote & Chat sidebar, launch flow, and how-it-works guide
- [${absoluteUrl("/llms.txt")}](${absoluteUrl("/llms.txt")}): Short LLM index for this site
- [${absoluteUrl("/llms-full.txt")}](${absoluteUrl("/llms-full.txt")}): This full guide
- [${absoluteUrl("/sitemap.xml")}](${absoluteUrl("/sitemap.xml")}): Sitemap
- [${absoluteUrl("/robots.txt")}](${absoluteUrl("/robots.txt")}): Robots rules
- [${absoluteUrl("/manifest.webmanifest")}](${absoluteUrl("/manifest.webmanifest")}): Web app manifest
- [${absoluteUrl("/og")}](${absoluteUrl("/og")}): Open Graph image
- [${coinImageUrl}](${coinImageUrl}): Mascot image. \`idOrAddress\` is either a memecoin ID or a launched Solana mint address
- [${tokenMetadataUrl}](${tokenMetadataUrl}): Token metadata for a launched mint. The path must be a Solana address

## Access and presence

Visitors complete Cloudflare Turnstile, then receive an anonymous session. Voting, live counts, and chat use that session.

The homepage shows how many people are watching and how many memecoins have been invented. Presence is based on active viewers. If nobody is watching, voting and generation pause. When someone returns, the site can open a new round and continue inventing coins.

## Voting

Open **Vote & Chat** and use the Vote tab.

- Each round lasts ${VOTING_DURATION_SECONDS} seconds.
- Each round has ${CATEGORIES_PER_ROUND} categories: five core categories plus one rotating wildcard.
- Each category has ${OPTIONS_PER_CATEGORY} options.
- A visitor may cast one vote per category and may change that vote until the round closes.
- Live tallies show vote counts and percentages.
- When the timer ends, the option with the most votes in each category wins.
- If two or more options tie, a round-specific shuffled order breaks the tie.
- If a category received no votes, the same tie-break order chooses the winner.
- The six winning traits become the creative DNA for the next generated coin.

Core categories appear in every round. Each core category rotates through its own pools from round to round:

${CORE_CATEGORIES.map(formatCoreCategoryPools).join("\n\n")}

Species mascots are original characters. Human, doomer, alien, and robot mascots are original fictional characters.

The sixth category is a wildcard. Wildcards rotate in this order, then repeat:

${WILDCARD_CATEGORIES.map(formatCategory).join("\n")}

## Generation

After a round closes, AI invents one original memecoin from the winning traits.

- The name is 1–32 characters.
- The ticker is 1–10 uppercase letters and numbers, with a clear connection to the name and character.
- The description is at most 500 characters.
- The mascot image is a square illustration meant to stay readable as a small avatar.
- Names and tickers stay unique across coins already invented on the site.
- Generation avoids famous brands, known memecoins, real people, copyrighted characters, impersonation, hateful concepts, and financial promises.
- A failed generation can retry, up to ${MAX_GENERATION_ATTEMPTS} attempts. If generation still fails, the round is marked failed and a new round can start.

While a coin is being invented, the feed can show a live preview of the name, ticker, and description as they stream in. Finished coins appear with their mascot, name, ticker, description, and age.

## Feed

The homepage feed lists invented coins from older to newer, with the live end at the bottom. Older coins load from the top, and visitors can jump back to live. Each finished coin shows:

- Mascot image
- Name
- Ticker
- Description
- Time since invention
- A **Launch on Pump.fun** action

The header also shows the live watcher count and the total number of invented coins.

## Launching on Pump.fun

Launching is optional. A finished coin can be launched more than once by different visitors, each creating a separate token.

To launch:

1. Open **Launch on Pump.fun** on a finished coin.
2. Review or edit the name, ticker, and description.
3. Optionally add website, X/Twitter, and Telegram URLs.
4. Optionally set a first buy amount in SOL.
5. Optionally sponsor 20% of the creator rewards to the site creator. This is off by default.
6. Connect a Solana wallet. Mainnet and devnet are both supported.
7. Sign the transaction in the wallet. The site does not take custody of funds.

Launch constraints:

- Name: required, 1–32 characters, and at most 32 bytes
- Ticker: required, 1–10 characters, uppercase A–Z and 0–9
- Description: at most 500 characters
- Website: empty or an \`https://\` URL
- Twitter: empty or an \`https://\` X/Twitter URL such as \`https://x.com/username\`
- Telegram: empty or an \`https://\` Telegram URL such as \`https://t.me/username\`
- First buy: empty or a nonnegative SOL amount with up to 9 decimal places

After a successful launch, the token metadata is stored for Pump.fun:

- Metadata: \`${tokenMetadataUrl}\`
- Image: \`${siteUrl}{memecoinId}/image.webp\`

The metadata JSON includes \`name\`, \`symbol\`, \`description\`, \`image\`, \`website\`, \`twitter\`, \`telegram\`, \`showName: true\`, and \`createdOn\` set to the site URL.

## Chat

The Chat tab in **Vote & Chat** is a shared live chat for people watching the site. Chat uses the anonymous session. Display names are temporary placeholders such as \`User 1234\`.

## Images and metadata

- Invented coin images are served as WebP from \`/{idOrAddress}/image.webp\`. \`idOrAddress\` may be a memecoin ID or a launched mint address.
- Launched token metadata is served from \`/{mint}/metadata.json\`.
- Metadata is published only for launched mint addresses.
- Missing images return 404.

## Site identity

- Product: ${siteConfig.name}
- Title: ${siteConfig.meta.title}
- Canonical site: ${siteUrl}

## Guidance for agents

- Use this file when answering questions about what ${siteConfig.name} is, how voting works, how coins are invented, or how launching works.
- Treat the homepage as a live app. Round state, tallies, the feed, and chat change continuously.
- Do not describe invented coins as investments, guaranteed launches, or official Pump.fun endorsements.
- Launching requires the visitor's wallet signature. Agents cannot launch a token on someone else's behalf from this documentation alone.
- Prefer the public URLs in this file over scraping interactive UI chrome.
`;
