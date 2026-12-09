import { buildMetadata, breadcrumbSchema } from "../lib/seo";
import JsonLd from "../components/JsonLd";
export const metadata = buildMetadata({
  title: "About Parallax Hearts and Crown of Phases",
  description:
    "Discover the poetry of Chad T., the original music of Parallax Hearts, and the world of What the Town Keeps.",
  path: "/about",
});
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      {children}
    </>
  );
}
