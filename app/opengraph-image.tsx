import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SHARE_IMAGE_ALT } from "@/lib/share-metadata";

// Shared link preview for every page (X, LinkedIn, iMessage, Slack...). Rendered at build time.
// Matches the homepage hero: light background, the headline with "modern sports agencies" in endo blue,
// and the product (laptop and phone, public/brand/og-product.jpg) running off the right edge.
export const alt = SHARE_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = (file: Buffer, type: string) => `data:${type};base64,${file.toString("base64")}`;

export default async function Image() {
  const [logo, product, sbj] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/endo-logo-dark.png")),
    readFile(join(process.cwd(), "public/brand/og-product.jpg")),
    readFile(join(process.cwd(), "public/press/sbj-wordmark.png")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#fff", color: "#111318" }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- rendered to PNG by next/og */}
        <img src={dataUrl(product, "image/jpeg")} width={820} height={426} style={{ position: "absolute", left: 590, bottom: 70 }} />
        <div style={{ width: 560, padding: "64px 0 56px 72px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text -- rendered to PNG by next/og */}
          <img src={dataUrl(logo, "image/png")} width={163} height={70} style={{ marginLeft: -6 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* The homepage's "as seen in SBJ" pill. */}
            <div style={{ display: "flex", alignSelf: "flex-start", alignItems: "center", gap: 12, padding: "9px 20px", border: "1.5px solid #e1e4ea", borderRadius: 999, color: "#7a828d", fontSize: 20 }}>
              <span>as seen in</span>
              {/* eslint-disable-next-line jsx-a11y/alt-text -- rendered to PNG by next/og */}
              <img src={dataUrl(sbj, "image/png")} width={64} height={25} />
              <span style={{ color: "#4b7cd1" }}>→</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", width: 520, fontSize: 52, letterSpacing: "-0.04em", lineHeight: 1.04 }}>
              <span>The software behind</span>
              <span style={{ color: "#4b7cd1" }}>modern sports</span>
              <span style={{ color: "#4b7cd1" }}>agencies</span>
            </div>
            <div style={{ width: 450, color: "#5d6470", fontSize: 23, lineHeight: 1.4 }}>
              Know what every endorsement deal is worth, then run your whole agency from one place.
            </div>
          </div>
          <div style={{ display: "flex", color: "#4b7cd1", fontSize: 22 }}>endodeals.com</div>
        </div>
      </div>
    ),
    size,
  );
}
