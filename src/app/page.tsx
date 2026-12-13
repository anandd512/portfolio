import { Hero } from '@/components/Hero';
import { DayJobSection } from '@/components/DayJobSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Footer } from '@/components/Footer';
import { getAllProjects } from '@/lib/content';

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <>
      <main id="main">
        <Hero />
        <DayJobSection />
        <ProjectsSection projects={projects} />
      </main>
      <Footer />
    </>
  );
}
