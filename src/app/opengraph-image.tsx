import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Cal Dev — Kencalvin Mwenda’s development company.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/assets/cal-dev-logo.jpeg"));
  return new ImageResponse(
    <div
      style={{
        background: "#f7f6f2",
        color: "#172748",
        width: "100%",
        height: "100%",
        padding: "55px 65px",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
          letterSpacing: 2,
          color: "#536582",
        }}
      >
        <span>DESIGN & DEVELOPMENT COMPANY</span>
        <span>NAIROBI, KENYA</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 25,
        }}
      >
        <span
          style={{
            fontSize: 155,
            fontWeight: 700,
            letterSpacing: -10,
            color: "#294fdf",
            lineHeight: 1.2,
          }}
        >
          CAL DEV
        </span>
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 175,
            height: 135,
            overflow: "hidden",
            borderRadius: 14,
            background: "#f7f7f7",
          }}
        >
          {/* The original image sits inside a display viewport; its artwork is unchanged. */}
          <img
            src={`data:image/jpeg;base64,${logo.toString("base64")}`}
            alt=""
            width={300}
            height={264}
            style={{ position: "absolute", left: -62, top: -91 }}
          />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 20,
          fontSize: 47,
          letterSpacing: -2,
        }}
      >
        A little different. By design.
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "auto",
          borderTop: "1px solid #ccd5e5",
          paddingTop: 25,
          fontSize: 17,
          color: "#536582",
        }}
      >
        <span>Kencalvin Mwenda / Cal Dev</span>
        <span>Websites. Products. Thoughtful details.</span>
      </div>
    </div>,
    { ...size },
  );
}
