import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/sections/Hero";
import { Hub } from "@/sections/Hub";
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
        <Hub />
        <Platform />
        <Assessment />
        <Plans />
        <Start />
      </main>
      <SiteFooter />
    </>
  );
}
