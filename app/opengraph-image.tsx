import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Afterward — a journal for the decisions you're not sure about";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0E1116",
          backgroundImage:
            "linear-gradient(to right, #1c212b 1px, transparent 1px), linear-gradient(to bottom, #1c212b 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#D9A93E",
            letterSpacing: 2,
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          Afterward
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 64,
            color: "#E7E9EE",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Write down what you believe. Check it later.
        </div>
      </div>
    ),
    { ...size }
  );
}
