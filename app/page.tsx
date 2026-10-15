"use client";

import Header from "@/components/layout/Header";
import CinematicRobotHero from "@/components/home/CinematicRobotHero";
import PortalHub from "@/components/home/PortalHub";
import Cadre from "@/components/home/Cadre";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="w-full relative z-10 flex flex-col bg-transparent min-h-screen">
      <Header />
      <CinematicRobotHero />
      <PortalHub />
      <Cadre />
      <Footer />
    </main>
  );
}
