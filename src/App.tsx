/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CircuitBackground } from "./components/CircuitBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { resumeData } from "./data/resume";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <CircuitBackground />
      <Navbar />
      
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        
        {/* Contact CTA */}
        <section className="py-24 px-6 text-center">
          <div className="mx-auto max-w-3xl rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-12 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Ready to build the future of embedded?
            </h2>
            <p className="mb-8 text-lg text-slate-400">
              I'm currently open to new opportunities and collaborations in the automotive and industrial IoT space.
            </p>
            <a
              href={`mailto:${resumeData.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
            >
              <Mail size={20} />
              Let's Connect
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-6 w-6 rounded bg-cyan-500 flex items-center justify-center text-slate-950 font-bold text-xs">
                  A
                </div>
                <span className="text-lg font-bold tracking-tighter text-white">
                  ARVIND<span className="text-cyan-500">.DEV</span>
                </span>
              </div>
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} Arvind. All rights reserved.
              </p>
            </div>

            <div className="flex gap-6">
              <a href={resumeData.linkedin} className="text-slate-500 hover:text-cyan-400">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-500 hover:text-cyan-400">
                <Github size={20} />
              </a>
              <a href={`mailto:${resumeData.email}`} className="text-slate-500 hover:text-cyan-400">
                <Mail size={20} />
              </a>
            </div>

            <div className="flex items-center gap-1 text-sm text-slate-500">
              Built with <Heart size={14} className="text-red-500" /> & <span className="text-cyan-500">React</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

