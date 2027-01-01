import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Space_Mono, IBM_Plex_Mono, Bebas_Neue, Inter, Space_Grotesk, Instrument_Serif, DM_Sans } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ronzino = localFont({
  src: [
    {
      path: "../public/fonts/ronzino/Ronzino-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/ronzino/Ronzino-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/ronzino/Ronzino-Bold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/ronzino/Ronzino-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/ronzino/Ronzino-Bold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/ronzino/Ronzino-Bold.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-ronzino",
  display: "swap",
});

const blackbird = localFont({
  src: [
    {
      path: "../public/fonts/blackbird/projekt-blackbird.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/blackbird/projekt-blackbird.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/blackbird/projekt-blackbird.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/blackbird/projekt-blackbird.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/blackbird/projekt-blackbird.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-blackbird",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#EAE8E1",
};

export const metadata: Metadata = {
  title: "AIRBOTS | Hardware Foundry & Robotics Division | Room B-321 VNRVJIET",
  description: "Official Competitive Robotics and Hardware Foundry of VNRVJIET. Room B-321. Precision kinematics, discrete PID loops, high-energy kinetic impact systems, and UAV aerospace engineering.",
  keywords: ["AIRBOTS", "VNRVJIET", "Robotics", "Room B-321", "Hardox 500", "RC Trainer", "Robo Arena 2.0", "EIE"],
  authors: [{ name: "AIRBOTS Varsity Division" }],
};

import CinematicTexture from "@/components/layout/CinematicTexture";
import CustomCursor from "@/components/layout/CustomCursor";
import GlobalCinematicBackground from "@/components/layout/GlobalCinematicBackground";
import { HudProvider } from "@/components/context/HudContext";
import HudVisibilityToggle from "@/components/ui/HudVisibilityToggle";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import MotionProvider from "@/components/layout/MotionProvider";
import FloralBackdrop from "@/components/ui/FloralBackdrop";
import { ViewTransitions } from "next-view-transitions";
import RouteAnnouncer from "@/components/routing/RouteAnnouncer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className={`${instrumentSerif.variable} ${dmSans.variable} ${inter.variable} ${ronzino.variable} ${blackbird.variable} ${spaceMono.variable} ${ibmPlexMono.variable} ${bebasNeue.variable} ${spaceGrotesk.variable}`}>
        <body className="text-[#050401] font-sans antialiased min-h-screen bg-[#EAE8E1] selection:bg-[#FC5130] selection:text-[#EAE8E1]">
          <RouteAnnouncer />
          <SmoothScrollProvider>
            <MotionProvider>
              <HudProvider>
                <FloralBackdrop />
                <div id="main-content" className="relative z-10">
                  {children}
                </div>
              </HudProvider>
            </MotionProvider>
          </SmoothScrollProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}

