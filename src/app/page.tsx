import Hero from "@/components/home/Hero";
import AboutSnippet from "@/components/home/AboutSnippet";
import ServicesGrid from "@/components/home/ServicesGrid";
import Clients from "@/components/home/Clients";
import Team from "@/components/home/Team";
import BlogPreview from "@/components/home/BlogPreview";
import FAQ from "@/components/home/FAQ";
import QuickContact from "@/components/home/QuickContact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSnippet />
      <ServicesGrid limit={8} />
      <Clients />
      <Team />
      <BlogPreview />
      <FAQ />
      <QuickContact />
    </>
  );
}
