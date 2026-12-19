import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "takumi-js/response";
import { siteConfig } from "@/lib/config";

export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  const [gabaritoBold, gabaritoMedium] = await Promise.all([
    readFile(
      join(
        process.cwd(),
        "node_modules/@fontsource/gabarito/files/gabarito-latin-700-normal.woff2"
      )
    ),
    readFile(
      join(
        process.cwd(),
        "node_modules/@fontsource/gabarito/files/gabarito-latin-500-normal.woff2"
      )
    ),
  ]);

  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        backgroundColor: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Gabarito",
        gap: 16,
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: "-0.025em",
        }}
      >
        <span>Memecoin-</span>
        <svg
          aria-hidden="true"
          fill="none"
          height={106}
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width={106}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17 3.34A5 5 0 1 1 12 12a5 5 0 1 0-5 8.66" />
          <path d="M22 12a5 5 0 0 1-10 0 5 5 0 0 0-10 0" />
          <path d="M7 3.34A5 5 0 1 1 12 12a5 5 0 1 0 5 8.66" />
          <circle cx="12" cy="12" r="10" />
        </svg>
        <span>-Mat</span>
      </div>
      <span
        style={{
          color: "#b3b3b3",
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "0.13em",
        }}
      >
        {siteConfig.slogan.toUpperCase()}
      </span>
    </div>,
    {
      fonts: [
        { data: gabaritoBold, name: "Gabarito", style: "normal", weight: 700 },
        {
          data: gabaritoMedium,
          name: "Gabarito",
          style: "normal",
          weight: 500,
        },
      ],
      width: 1200,
      height: 630,
    }
  );
}
