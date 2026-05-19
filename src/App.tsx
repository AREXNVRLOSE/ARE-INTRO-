/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Background from './components/Background';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { About, Skills, Services } from './components/MainSections';
import { Portfolio, Hosting, Contact, Footer } from './components/ExtraSections';

export default function App() {
  return (
    <div className="relative selection:bg-neon-blue/30 selection:text-neon-blue">
      <Background />
      <CursorGlow />
      <Navbar />
      
      <main className="relative z-20">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Hosting />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
