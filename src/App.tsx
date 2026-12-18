/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ResultsSection } from './components/ResultsSection';
import { WebDevelopmentSection } from './components/WebDevelopmentSection';
import { PerformanceSection } from './components/PerformanceSection';
import { CreativeStudioSection } from './components/CreativeStudioSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F0ED]">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ResultsSection />
        <WebDevelopmentSection />
        <PerformanceSection />
        <CreativeStudioSection />
      </main>
      <ContactSection />
    </div>
  );
}
