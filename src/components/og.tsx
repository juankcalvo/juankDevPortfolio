import { ImageResponse } from "next/og";
import { content, type Lang } from "@/lib/content";

export function ogImage(lang: Lang) {
  const { hero } = content[lang];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, background: "#fff", color: "#111" }}>
        <div style={{ display: "flex", fontSize: 88, letterSpacing: -4 }}>{hero.name}</div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#6a6a6a" }}>{hero.line}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
