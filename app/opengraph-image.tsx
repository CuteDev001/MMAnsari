import { ImageResponse } from "next/og";
import { office } from "@/content/firm";
import { show } from "@/lib/firm";
import { shareImage } from "@/lib/seo";

export const alt = shareImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview shown when the link is shared, for example on WhatsApp. Plain text, never a logo. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          color: "#2b2d33",
          backgroundColor: "#fff",
          backgroundImage:
            "linear-gradient(to bottom, rgba(255,255,255,0) 20%, #fff 78%), linear-gradient(100deg, #ffd79a 0%, #f6d9cf 22%, #c9c2fb 46%, #b3cbff 68%, #8fd0ff 100%)",
        }}
      >
        <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 1.05 }}>{show("name")}</div>
        <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 1.05, color: "#5d606b" }}>Chartered Accountants</div>
        <div style={{ fontSize: 32, marginTop: 36 }}>{`${office.city}, ${office.state}`}</div>
      </div>
    ),
    size,
  );
}
