import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero } from "@/content/home";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = `data:image/png;base64,${await readFile(join(process.cwd(), "public/brand/mark.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 72, background: "#07111f", color: "#eaf1f8" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 620 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#a9bacd" }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 74, lineHeight: 1.06, letterSpacing: -2.5 }}>{hero.title}</div>
        </div>
        <img src={mark} alt="" width={400} height={371} />
      </div>
    ),
    size,
  );
}
