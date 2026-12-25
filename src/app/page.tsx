import { ButlerCta } from "@/components/ButlerCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OfficeCta } from "@/components/OfficeCta";
import { Services } from "@/components/Services";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhyDifferent } from "@/components/WhyDifferent";

export default function Home() {
  return (
    <div className="relative bg-white text-navy">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main">
        <div className="bg-navy text-white">
          <Header />
          <div id="top">
            <Hero />
          </div>
        </div>
        <WhyDifferent />
        <Services />
        <ButlerCta />
        <OfficeCta />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
