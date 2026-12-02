import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "#F5EFE6",
          border: "3px solid #D6C7B2",
          color: "#2C2520",
          fontSize: 36,
          fontFamily: "Georgia, serif",
        }}
      >
        М
      </div>
    ),
    {
      ...size,
    }
  );
}
