import { About } from "@/components/About";
import { DatesCalendar } from "@/components/DatesCalendar";
import { Faq } from "@/components/Faq";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Instructions } from "@/components/Instructions";
import { Journey } from "@/components/Journey";
import { MathQuest } from "@/components/MathQuest";
import { MilestonePopup } from "@/components/MilestonePopup";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Prizes } from "@/components/Prizes";
import { Puzzles } from "@/components/Puzzles";
import { Register } from "@/components/Register";
import { Syllabus } from "@/components/Syllabus";
import { ResultChecker } from "@/results/ResultChecker";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main id="main">
        <Hero />
        <Instructions />
        <DatesCalendar />
        <About />
        <Gallery />
        <Journey />
        <MathQuest />
        <Prizes />
        <Puzzles />
        <Syllabus />
        <Register />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
      <MilestonePopup />
      <ResultChecker />
    </>
  );
}
