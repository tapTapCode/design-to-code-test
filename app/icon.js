import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const size = {
  width: 48,
  height: 48,
};

export const contentType = "image/png";

/** Favicon: footer wordmark centered on brand dark circle (#16191F). */
export default async function Icon() {
  const logoPath = path.join(process.cwd(), "public", "images", "footer-logo.png");
  const logo = await readFile(logoPath);
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16191F",
          borderRadius: "50%",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse / Satori requires native img + data URL */}
        <img src={src} width={32} height={32} alt="" style={{ objectFit: "contain" }} />
      </div>
    ),
    { ...size },
  );
}
