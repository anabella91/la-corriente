import {
  Hero,
  ProblemSolution,
  ProductFeatures,
  HowItWorks,
  FinalCTA,
} from "@/components/landing";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSolution />
        <ProductFeatures />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
