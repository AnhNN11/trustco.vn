import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { ProductsSection } from "@/components/products-section";
import { ProcessSection } from "@/components/process-section";
import { PartnersSection } from "@/components/partners-section";
import { FaqSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ProductsSection />
        <ProcessSection />
        <PartnersSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
