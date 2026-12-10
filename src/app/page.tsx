import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/sections/Hero";
import { BoardReport } from "@/sections/BoardReport";
import { Platform } from "@/sections/Platform";
import { Assessment } from "@/sections/Assessment";
import { Plans } from "@/sections/Plans";
import { Start } from "@/sections/Start";
import { SiteFooter } from "@/sections/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <BoardReport />
        <Platform />
        <Assessment />
        <Plans />
        <Start />
      </main>
      <SiteFooter />
    </>
  );
}
