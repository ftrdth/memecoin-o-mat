# Memecoin-O-Mat

**The Infinite AI Memecoin Generator**

An endless, community-shaped memecoin generator. People watching the site vote on the next coin's traits, Grok invents the coin, and anyone can launch it on Pump.fun from their own Solana wallet.

**Live site:** [memecoin-o-mat.lol](https://memecoin-o-mat.lol)  
**Source:** [github.com/ftrdth/memecoin-o-mat](https://github.com/ftrdth/memecoin-o-mat)

Memecoin-O-Mat is entertainment. Invented coins are original fictional mascots. Launching a token is optional. Nothing on this site is financial advice, trading advice, or a promise of returns.

## How it works

1. Open the site. After a Cloudflare Turnstile check, you get an anonymous session. No username or password is required.
2. Open **Vote & Chat** and pick one option in each of six trait categories. A round lasts 30 seconds. You can change your votes until the round closes.
3. When voting ends, Grok turns the winning traits into a name, ticker, mascot image, and description. The new coin appears live in the feed.
4. Finished coins can be launched from the feed. Review the details, connect a Solana wallet, and sign the transaction yourself.
5. Chat stays open while rounds run, coins generate, and the feed keeps going.

Voting and generation run while at least one person is watching. If the room goes quiet, the machine pauses. When someone returns, it can open a new round and keep inventing.

## Features

- **Live voting.** Six categories per round, four options each, live tallies, and a 30-second clock.
- **Rotating DNA.** Five core categories appear every round. Each core category rotates through its own option pools. A wildcard category rotates through the catalog.
- **AI invention.** Grok writes a unique name and ticker, a short description, and a square mascot image from the winning traits.
- **Live feed.** Finished coins show up with mascot, name, ticker, description, and age. Older coins load as you scroll.
- **Optional Pump.fun launch.** Connect a wallet, optionally set a first buy, and sign the transaction. The site never takes custody of funds.
- **Shared chat.** People watching can talk while the machine runs.
- **Presence.** The header shows how many people are watching and how many coins have been invented.
- **Anonymous access.** Turnstile plus an anonymous Convex Auth session. No account to create.
- **Machine-readable docs.** [`/llms.txt`](https://memecoin-o-mat.lol/llms.txt) and [`/llms-full.txt`](https://memecoin-o-mat.lol/llms-full.txt) describe the live site for agents.

## Voting

Open **Vote & Chat** and use the Vote tab.

- Each round lasts 30 seconds.
- Each round has 6 categories: 5 core categories plus 1 rotating wildcard.
- Each category has 4 options.
- You may cast one vote per category and change it until the round closes.
- The option with the most votes in each category wins.
- Ties, and categories with no votes, are broken by a round-specific shuffled order.
- The six winning traits become the creative DNA for the next coin.

Core categories rotate through these pools from round to round:

| Category    | Rotating pools |
| ----------- | -------------- |
| Species     | Frog, Dog, Cat, Monkey / Raccoon, Goat, Duck, Penguin / Human, Doomer, Alien, Robot / Hamster, Owl, Shark, Bull / Bear, Whale, Fox, Sloth / Panda, Capybara, Red panda, Goldfish / Dragon, Snake, Horse, Rabbit / Hippo, Squirrel, Pig, Rooster |
| Personality | Unhinged, Innocent, Delusional, Evil / Paranoid, Smug, Desperate, Unbothered / Gigabrain, Smoothbrain, Feral, Polite / Main character, Lurker, Menace, Soft |
| Appearance  | Cute, Cursed, Buff, Dripped / Chubby, Gaunt, Tiny, Huge / Sleepy, Sweaty, Laser eyes, Hooded / Bald, Masked, Glowing, Melting |
| Vice        | Charts, Shitposting, Hopium, Jeeting / Leverage, Copium, FOMO, Doomscroll / Apeing, Farming, Sniping, Revenge / Caffeine, All-nighter, Reply guy, Touch grass |
| Art style   | MS Paint, Bad 3D, Pixel art, Claymation / Rage comic, Anime, Sticker, Crayon / Low poly, Comic book, Spray paint, Felt / Deep fried, Glitch, Vaporwave, Paper cut |

Wildcard categories rotate in this order, then repeat: Degen job, Habitat, Superpower, Backstory, Cope, Intelligence, Prop, Darkest secret, Era, Life goal, Catchphrase, Vibe.

## Generation

After a round closes, Grok invents one original memecoin from the winning traits.

- Name: 1–32 characters
- Ticker: 1–10 uppercase letters and numbers, tied to the name and character
- Description: at most 500 characters
- Image: square mascot illustration, compressed to WebP
- Names and tickers stay unique across coins already invented on the site
- Generation avoids famous brands, known memecoins, real people, copyrighted characters, impersonation, hateful concepts, and financial promises
- A failed generation can retry, up to 3 attempts

While a coin is being invented, the feed can show a live preview of the name, ticker, and description as they stream in.

Set `DISABLE_GENERATION=true` on the Convex deployment to pause voting and generation without taking the rest of the site down.

## Launching on Pump.fun

Launching is optional. The same invented coin can be launched more than once by different people, each creating a separate token.

1. Open **Launch on Pump.fun** on a finished coin.
2. Review or edit the name, ticker, and description.
3. Optionally add website, X/Twitter, and Telegram URLs.
4. Optionally set a first buy amount in SOL.
5. Optionally sponsor 20% of the creator rewards to the site creator. This is off by default, and it only applies when `NEXT_PUBLIC_SOLANA_WALLET` is set.
6. Connect a Solana wallet. Mainnet and devnet are both supported.
7. Sign the transaction in the wallet.

Launch constraints:

- Name: required, 1–32 characters, and at most 32 bytes
- Ticker: required, 1–10 characters, uppercase `A–Z` and `0–9`
- Description: at most 500 characters
- Website: empty or an `https://` URL
- Twitter: empty or an `https://` X/Twitter URL such as `https://x.com/username`
- Telegram: empty or an `https://` Telegram URL such as `https://t.me/username`
- First buy: empty or a nonnegative SOL amount with up to 9 decimal places

After a successful launch, Pump.fun metadata is served from this site:

- Metadata: `/{mint}/metadata.json`
- Image: `/{memecoinId}/image.webp`

## Tech stack

| Layer          | Choice                                                       |
| -------------- | ------------------------------------------------------------ |
| App            | Next.js 16, React 19, TypeScript                             |
| UI             | Tailwind CSS 4, shadcn/ui, Base UI                           |
| Backend        | Convex, Convex Auth, Convex Agent                            |
| AI             | Grok (`grok-4.7` for text, `grok-imagine-image` for mascots) |
| Chat           | [Stream Chat](https://getstream.io/chat/)                    |
| Bot protection | Cloudflare Turnstile                                         |
| Chain          | Solana, Pump.fun SDK, optional Helius RPC                    |
| Hosting        | Vercel                                                       |
| Tooling        | Bun, Ultracite, Biome                                        |

## Getting started

This is a full self-host guide. You need accounts and keys for Convex, Cloudflare Turnstile, Stream Chat, and xAI. Helius and a sponsor wallet are optional.

### Prerequisites

- [Bun](https://bun.sh) 1.4.5 or newer
- A [Convex](https://convex.dev) account
- A [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) widget
- A [Stream Chat](https://getstream.io/chat/) app
- An [xAI](https://console.x.ai) API key with access to Grok text and image models
- Optional: a [Helius](https://helius.dev) mainnet RPC URL
- Optional: a Solana wallet address if you want the 20% creator-reward sponsor checkbox to send anywhere

For local Turnstile, Cloudflare's dummy keys work on localhost:

- Site key: `1x00000000000000000000AA`
- Secret key: `1x0000000000000000000000000000000AA`

Use real Turnstile keys for any public deployment, and add your site hostname to the widget.

### 1. Clone and install

```bash
git clone https://github.com/ftrdth/memecoin-o-mat.git
cd memecoin-o-mat
bun install
cp .env.example .env.local
```

### 2. Create a Convex deployment

```bash
bunx convex dev
```

Leave this running, or run it once with `--once` after the env vars below are set. Convex writes `NEXT_PUBLIC_CONVEX_URL` and related deployment values into `.env.local`. Copy the matching `https://….convex.site` URL into `NEXT_PUBLIC_CONVEX_SITE_URL`.

### 3. Configure Convex environment variables

Convex functions read secrets from the Convex deployment. Set them with the Convex CLI:

```bash
bunx convex env set CONVEX_ENV development
bunx convex env set SITE_URL http://localhost:3000
bunx convex env set CLOUDFLARE_TURNSTILE_SECRET_KEY "your-turnstile-secret"
bunx convex env set GROK_API_KEY "your-xai-api-key"
bunx convex env set STREAM_CHAT_API_KEY "your-stream-api-key"
bunx convex env set STREAM_CHAT_API_SECRET "your-stream-api-secret"
```

Generate the Convex Auth signing keys:

```bash
bun scripts/keys.ts
```

Set both printed values on the deployment:

```bash
bunx convex env set JWT_PRIVATE_KEY "…"
bunx convex env set JWKS '{"keys":[…]}'
```

Optional:

```bash
bunx convex env set DISABLE_GENERATION true
```

Confirm the names without printing secret values:

```bash
bunx convex env list --names-only
```

### 4. Configure Next.js environment variables

Fill in `.env.local`:

```bash
NEXT_PUBLIC_CONVEX_URL=https://XXX.convex.cloud
NEXT_PUBLIC_CONVEX_SITE_URL=https://XXX.convex.site
NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY=0xXXX
NEXT_PUBLIC_STREAM_CHAT_API_KEY=strm_pk_XXX
NEXT_PUBLIC_HELIUS_RPC_URL=https://mainnet.helius-rpc.com/?api-key=XXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_HELIUS_RPC_URL` is optional. Without it, mainnet uses the public Solana RPC.

`NEXT_PUBLIC_SOLANA_WALLET` is optional. Set it to a Solana address if launchers should be able to sponsor 20% of creator rewards to that wallet.

### 5. Configure Stream Chat

Create a [Stream Chat](https://getstream.io/chat/) app and copy the API key and secret.

The site watches channel type `livestream` with id `global`. Visitors can preview chat anonymously, then join with a Convex-authenticated Stream token.

If anonymous preview fails, enable guest or anonymous access in the Stream dashboard. If the channel does not exist yet, create it from the dashboard, or run the internal initializer from the Convex dashboard: `chat:initializeChannel`.

### 6. Run the app

In one terminal:

```bash
bunx convex dev
```

In another:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). Complete Turnstile, open **Vote & Chat**, and keep the tab visible so presence can start a round.

## Environment variables

### Next.js (`.env.local`)

| Variable                                    | Required | Purpose                                                     |
| ------------------------------------------- | -------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_CONVEX_URL`                    | Yes      | Convex client URL                                           |
| `NEXT_PUBLIC_CONVEX_SITE_URL`               | Yes      | Convex HTTP actions URL, used by Convex Auth                |
| `NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY` | Yes      | Turnstile site key                                          |
| `NEXT_PUBLIC_STREAM_CHAT_API_KEY`           | Yes      | Stream Chat public API key                                  |
| `NEXT_PUBLIC_SITE_URL`                      | Yes      | Canonical site URL                                          |
| `NEXT_PUBLIC_HELIUS_RPC_URL`                | No       | Mainnet RPC. Falls back to the public Solana RPC            |
| `NEXT_PUBLIC_SOLANA_WALLET`                 | No       | Sponsor recipient for the optional 20% creator-reward share |

### Convex deployment

| Variable                          | Required | Purpose                                      |
| --------------------------------- | -------- | -------------------------------------------- |
| `CONVEX_ENV`                      | Yes      | `development` or `production`                |
| `SITE_URL`                        | Yes      | Public site URL used in token metadata       |
| `CLOUDFLARE_TURNSTILE_SECRET_KEY` | Yes      | Server-side Turnstile verification           |
| `JWT_PRIVATE_KEY`                 | Yes      | Convex Auth signing key                      |
| `JWKS`                            | Yes      | Convex Auth public JWKS                      |
| `GROK_API_KEY`                    | Yes      | xAI API key for generation                   |
| `STREAM_CHAT_API_KEY`             | Yes      | Stream Chat API key                          |
| `STREAM_CHAT_API_SECRET`          | Yes      | Stream Chat API secret                       |
| `DISABLE_GENERATION`              | No       | Set to `true` to pause voting and generation |

### Vercel production

| Variable            | Required          | Purpose                                                     |
| ------------------- | ----------------- | ----------------------------------------------------------- |
| `CONVEX_DEPLOY_KEY` | Yes in production | Must start with `prod:`. Used by `bun run build:production` |

Never commit `.env.local`, deploy keys, API secrets, or auth signing keys.

## Scripts

| Command                    | Purpose                                     |
| -------------------------- | ------------------------------------------- |
| `bun run dev`              | Start the Next.js dev server                |
| `bunx convex dev`          | Push Convex functions and watch the backend |
| `bun run build`            | Build the Next.js app                       |
| `bun run build:production` | Deploy Convex, then build Next.js           |
| `bun run start`            | Serve the production build                  |
| `bun run check`            | Run Ultracite                               |
| `bun run fix`              | Auto-fix Ultracite issues                   |
| `bun run lint`             | Run Biome                                   |
| `bun run format`           | Format with Biome                           |
| `bun scripts/keys.ts`      | Generate Convex Auth JWT keys               |
| `bun run icons`            | Regenerate PWA icons from `public/logo.png` |

## Project structure

```text
app/                  Next.js routes, feed, launch UI, metadata, OG, llms.txt
components/           Shared UI and providers
convex/               Schema, voting, generation, auth, chat, presence, crons
env/                  Typed Next.js and Convex environment validation
hooks/                Client hooks
lib/                  Site config, Pump.fun launch, llms.txt, JSON-LD
public/               Logo and PWA icons
scripts/keys.ts       Convex Auth key generator
styles/               Global CSS
```

## Architecture

- The homepage is a live client app. Round state, tallies, the feed, chat, and presence all update through Convex.
- Visitors pass Turnstile, then Convex Auth creates an anonymous user.
- A Convex cron runs every 15 seconds to recover voting rounds and keep generation moving while someone is online.
- Votes are stored per round, voter, and category. Public tallies refresh on a short interval.
- Generation is an internal Node action. Grok returns structured metadata and an image prompt, then a second Grok call creates the mascot. Sharp compresses the image to WebP.
- Coin images are stored as base64 in Convex and served from `/{idOrAddress}/image.webp`.
- Launch transactions are built in the browser with the Pump.fun SDK and signed by the visitor's wallet.
- Chat uses Stream. Convex mints a short-lived Stream user token for the anonymous session.

## Public URLs

| Path                        | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| `/`                         | Live feed, voting, chat, and launch             |
| `/llms.txt`                 | Short LLM index                                 |
| `/llms-full.txt`            | Full LLM guide                                  |
| `/sitemap.xml`              | Sitemap                                         |
| `/robots.txt`               | Crawler rules                                   |
| `/manifest.webmanifest`     | Web app manifest                                |
| `/og`                       | Open Graph image                                |
| `/{idOrAddress}/image.webp` | Mascot image for a memecoin ID or launched mint |
| `/{mint}/metadata.json`     | Pump.fun metadata for a launched mint           |

## Deploy

The production site is built for Vercel.

1. Create a Convex production deployment and set the Convex environment variables listed above, with `CONVEX_ENV=production` and `SITE_URL` set to the public site URL.
2. Create a Vercel project from this repo.
3. Set the Next.js environment variables, using the production Convex URLs and the public `NEXT_PUBLIC_SITE_URL`.
4. Set `CONVEX_DEPLOY_KEY` to a Convex production deploy key.
5. Deploy. `vercel.sh` runs `bun run build:production` on Vercel production, which deploys Convex and then builds Next.js. Preview deployments run `bun run build:preview`.

Add the production hostname to Cloudflare Turnstile. Point Stream Chat and Convex Auth at the same public origin.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Please report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## Disclaimer

Memecoin-O-Mat invents fictional meme characters for entertainment. It does not provide financial, investment, or trading advice. Tokens launched from this site are created by visitors in their own wallets. Crypto assets are volatile and can lose all value. Do your own research, and only spend what you can afford to lose.

## License

This project is licensed under the [MIT License](LICENSE).

Built by [ftrdth](https://ftrdth.xyz).
