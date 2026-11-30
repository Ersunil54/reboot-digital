
import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CursorStarTrail from "@/components/CursorStarTrail";

export const metadata: Metadata = {
  title: "Reboot Digital | Web Development & Digital Marketing",
  description:
    "We build powerful digital experiences through web development, creative technology and digital marketing.",
  metadataBase: new URL("https://www.rebootdigital.in"),
  openGraph: {
    title: "Reboot Digital | We Build. We Grow. We Transform.",
    description:
      "Web development and digital marketing for ambitious businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <CursorStarTrail />
        {children}
      </body>
    </html>
  );
}
