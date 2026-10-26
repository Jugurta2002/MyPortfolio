import Hero from '@/components/Hero';
import About from '@/components/About';
import PlantTeaser from '@/components/PlantTeaser';
import Medical from '@/components/Medical';
import Projects from '@/components/Projects';
import Odoo from '@/components/Odoo';
import Skills from '@/components/Skills';
import Recognition from '@/components/Recognition';
import Journey from '@/components/Journey';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PlantTeaser />
      <Medical />
      <Projects />
      <Odoo />
      <Skills />
      <Recognition />
      <Journey />
      <Contact />
    </>
  );
}
