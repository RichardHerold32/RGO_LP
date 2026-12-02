import { About } from "@/components/About";
import { DatesCalendar } from "@/components/DatesCalendar";
import { Faq } from "@/components/Faq";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar } from "@/components/Navbar";
import { Prizes } from "@/components/Prizes";
import { Puzzles } from "@/components/Puzzles";
import { Register } from "@/components/Register";
import { Syllabus } from "@/components/Syllabus";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <DatesCalendar />
        <About />
        <Journey />
        <Prizes />
        <Puzzles />
        <Syllabus />
        <Register />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
