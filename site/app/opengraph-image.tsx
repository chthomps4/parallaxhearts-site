import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Parallax Hearts — original music, poetry, and illustrated stories.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fonts = join(
    process.cwd(),
    "node_modules/@fontsource/cormorant-garamond/files",
  );
  const [photo, regular, italic] = await Promise.all([
    readFile(join(process.cwd(), "public/images/hero.jpg"), "base64"),
    readFile(join(fonts, "cormorant-garamond-latin-400-normal.woff")),
    readFile(join(fonts, "cormorant-garamond-latin-400-italic.woff")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        paddingLeft: 72,
        backgroundColor: "#080b0d",
        color: "#fbf1df",
        fontFamily: "Cormorant",
        fontSize: 148,
        lineHeight: 0.84,
        letterSpacing: -5,
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 945,
          height: 630,
          backgroundImage: `linear-gradient(to right, #080b0d 13%, transparent 36%), url(data:image/jpeg;base64,${photo})`,
          backgroundSize: "cover",
        }}
      />
      <div>Parallax</div>
      <div style={{ fontStyle: "italic", color: "#e8bd74" }}>Hearts</div>
      <div
        style={{
          marginTop: 42,
          fontSize: 36,
          lineHeight: 1.15,
          letterSpacing: 0,
          width: 450,
        }}
      >
        Original music, poetry, and illustrated stories by Chad T.
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: regular, style: "normal" },
        { name: "Cormorant", data: italic, style: "italic" },
      ],
    },
  );
}
