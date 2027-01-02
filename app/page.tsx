"use client";

import Header from "@/components/layout/Header";
import HeroSlideshow from "@/components/home/HeroSlideshow";
import ClubTimeline from "@/components/home/ClubTimeline";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="w-full relative z-10 flex flex-col bg-transparent min-h-screen">
      <Header />
      <HeroSlideshow />
      <ClubTimeline />
      <Footer />
    </main>
  );
}
