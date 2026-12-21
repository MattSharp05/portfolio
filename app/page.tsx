import Behaviors from '@/components/Behaviors';
import { Footer, Header, Hero, Intro, Journey, Marquee, Personal, ProjectDialog, School, Statement, Wall, Work } from '@/components/sections';

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Statement />
        <Wall />
        <Intro />
        <Work />
        <Journey />
        <Personal />
        <School />
        <Marquee />
      </main>
      <Footer />
      <ProjectDialog />
      <Behaviors />
    </>
  );
}
