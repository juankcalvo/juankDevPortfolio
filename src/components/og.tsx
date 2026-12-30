import { ImageResponse } from "next/og";
import { content, type Lang } from "@/lib/content";

const sheet = { display: "flex", position: "absolute", width: 330, height: 460 } as const;

export function ogImage(lang: Lang) {
  const { hero } = content[lang];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1c2a86", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 900 }}>
          <div style={{ display: "flex", fontSize: 34, color: "#ffdf6b" }}>{hero.name}</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05 }}>{hero.title}</div>
          <div style={{ display: "flex", fontSize: 28 }}>juank-dev-portfolio.vercel.app</div>
        </div>
        <div style={{ ...sheet, right: -70, top: 90, background: "#f7b9c4", transform: "rotate(9deg)" }} />
        <div style={{ ...sheet, right: -40, top: 70, background: "#ffdf6b", transform: "rotate(4deg)" }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
