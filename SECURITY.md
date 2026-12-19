# Security Policy

## Supported versions

Security fixes are applied to the latest code on `main` and to the live site at [memecoin-o-mat.lol](https://memecoin-o-mat.lol).

## Reporting a vulnerability

Please report security issues privately. Do not open a public GitHub issue, pull request, or chat message that includes exploit details.

Use one of these channels:

1. [GitHub private vulnerability reporting](https://github.com/ftrdth/memecoin-o-mat/security/advisories/new) for this repository
2. The contact path on [ftrdth.xyz](https://ftrdth.xyz) if GitHub reporting is unavailable

Include:

- A short description of the issue
- The affected area, such as auth, voting, generation, chat, launch, or metadata
- Steps to reproduce
- Impact, including whether funds, sessions, or secrets are involved
- Any suggested fix, if you have one

You should receive an acknowledgement when the report is read. Please give a reasonable window to investigate and ship a fix before any public disclosure.

## Scope

This policy covers the Memecoin-O-Mat application in this repository, including:

- Anonymous Convex Auth sessions and Turnstile verification
- Voting, tallies, and generation controls
- Chat authentication
- Pump.fun launch transaction construction
- Token metadata and image routes
- Environment variable handling and secret exposure

Out of scope:

- Vulnerabilities in third-party services themselves, such as Convex, Cloudflare, Stream, xAI, Vercel, Solana, or Pump.fun, unless this app misuses them
- Issues that require a compromised visitor wallet or device
- Social engineering
- Denial of service against public RPC endpoints you do not operate
- Reports that only restate the public, optional nature of token launches

## Safe harbor

Good-faith research is welcome. Please:

- Use your own accounts, wallets, and deployments
- Avoid accessing, modifying, or deleting other people's data
- Avoid degrading the live site for other visitors
- Stop and report if you encounter secrets or personal data

Launching tokens on Solana spends real funds if you use mainnet. Use devnet for launch-path testing unless you intend to spend SOL.

## Secrets

Never commit API keys, Turnstile secrets, Stream secrets, Convex deploy keys, JWT signing keys, or `.env.local`. If a secret is exposed, rotate it immediately and report the exposure privately.
