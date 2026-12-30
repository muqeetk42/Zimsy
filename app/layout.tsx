import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zimsy — For Life’s Little Extras",
  description: "Explore handmade flowers, keepsakes and little gifts from Goa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
