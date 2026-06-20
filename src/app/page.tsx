import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Letter from "@/components/Letter";
import Process from "@/components/Process";
import Conditions from "@/components/Conditions";
import PatientStory from "@/components/PatientStory";
import Visit from "@/components/Visit";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Letter />
        <Process />
        <Conditions />
        <PatientStory />
        <Visit />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
