import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
});

const description =
  "Jesse Annan is a Computer Science PhD student at Georgia State University working on multi-agent trajectory prediction.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jesseannan.dev"),
  title: {
    template: "%s · Jesse Annan",
    default: "Jesse Annan — PhD student, trajectory prediction",
  },
  description,
  openGraph: {
    title: "Jesse Annan — PhD student, trajectory prediction",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-ground"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="mx-auto w-full max-w-[1312px] flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
