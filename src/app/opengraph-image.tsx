import { ImageResponse } from "next/og";

export const alt =
  "Bill Clipford Maata — Graphic Designer & Digital Creative";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
          backgroundColor: "#f5f3ed",
          color: "#24251f",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              color: "#74765b",
              fontFamily: "Arial, sans-serif",
              fontSize: "18px",
              letterSpacing: "5px",
              textTransform: "uppercase",
            }}
          >
            Graphic Designer &amp; Digital Creative
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "790px",
              flexDirection: "column",
              fontSize: "92px",
              letterSpacing: "-5px",
              lineHeight: 1.02,
            }}
          >
            <span>Bill Clipford</span>
            <span style={{ color: "#74765b", fontStyle: "italic" }}>
              Maata.
            </span>
          </div>
          <div
            style={{
              color: "#77786e",
              fontFamily: "Arial, sans-serif",
              fontSize: "19px",
            }}
          >
            Thoughtful design, made to mean something.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "170px",
            height: "170px",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #74765b",
            borderRadius: "50%",
            color: "#74765b",
            fontSize: "46px",
            letterSpacing: "-6px",
          }}
        >
          BM
        </div>
      </div>
    ),
    size,
  );
}
