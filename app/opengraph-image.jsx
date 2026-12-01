import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

import { SITE_URL } from "../lib/site";

export const alt = "Koushik Dutta — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (weight) =>
  fs.readFileSync(
    path.join(
      process.cwd(),
      "node_modules/@fontsource/inter-tight/files",
      `inter-tight-latin-${weight}-normal.woff`
    )
  );

const photoDataUrl = () => {
  const file = path.join(process.cwd(), "public/assets/profile/photo.jpg");
  if (!fs.existsSync(file)) return null;
  return `data:image/jpeg;base64,${fs.readFileSync(file).toString("base64")}`;
};

export default function OpengraphImage() {
  const photo = photoDataUrl();
  const host = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          fontFamily: "Inter Tight",
          color: "#0b0b0b",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "64px 0 64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 500, color: "#5d5d57" }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 14, background: "#2fd16b" }} />
            Available for new opportunities
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 112, fontWeight: 500, lineHeight: 0.96, letterSpacing: "-0.045em" }}>
              Koushik
            </div>
            <div style={{ display: "flex", fontSize: 112, fontWeight: 500, lineHeight: 0.96, letterSpacing: "-0.045em" }}>
              Dutta
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 38, fontWeight: 500, letterSpacing: "-0.02em", color: "#0b0b0b" }}>
              Full Stack Developer
            </div>
            <div style={{ display: "flex", marginTop: 10, fontSize: 28, color: "#5d5d57", letterSpacing: "-0.01em" }}>
              React · Node · Express · MongoDB
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: "#5d5d57" }}>{host}</div>
        </div>

        <div
          style={{
            display: "flex",
            width: 440,
            padding: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              background: "#dbc3ff",
              borderRadius: 40,
              overflow: "hidden",
            }}
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo}
                width={360}
                height={550}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : null}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: fontFile(400), weight: 400, style: "normal" },
        { name: "Inter Tight", data: fontFile(500), weight: 500, style: "normal" },
      ],
    }
  );
}
