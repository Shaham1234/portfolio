import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import Nav from "@/components/Nav";
import Flow from "@/components/Flow";
import Section from "@/components/Section";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { about, education, experience, profile, projects, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-card focus:p-2">Skip to content</a>
      <Nav name={profile.name} />
      <main id="main" className="mx-auto max-w-5xl px-5">
        <section id="top" className="grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div className="rise">
            <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} /> {profile.location}</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-xl text-accent">{profile.title}, {profile.focus}</p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary"><ArrowDown size={16} /> View my work</a>
              <a href={profile.resume} download className="btn btn-ghost"><Download size={16} /> Download resume</a>
              <a href="#contact" className="btn btn-ghost"><Mail size={16} /> Contact me</a>
            </div>
            <div className="mt-6 flex gap-4 text-muted">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-fg"><Linkedin size={20} /></a>
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-fg"><Github size={20} /></a>}
            </div>
          </div>
          <div className="rise" style={{ animationDelay: ".15s" }}><Flow /></div>
        </section>

        <Section id="about" title="About">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </Section>

        <Section id="skills" title="Technical skills">
          <dl className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-3 py-5 sm:grid-cols-[180px_1fr]">
                <dt className="font-medium">{s.group}</dt>
                <dd><ul className="flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="badge">{i}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience">
          <div className="relative border-l border-line pl-6 sm:pl-8">
            <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <h3 className="text-xl font-semibold">{experience.role}</h3>
            <p className="mt-1 text-muted">{experience.company}, {experience.place}</p>
            <p className="text-sm text-muted">{experience.period}</p>
            <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 text-muted marker:text-accent">
              {experience.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="projects" title="Projects"><Projects items={projects} /></Section>

        <Section id="education" title="Education">
          <p className="text-xl font-semibold">{education.degree}</p>
          <p className="mt-1 text-muted">{education.school}</p>
          <p className="text-sm text-muted">{education.period}</p>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-5">
              <p className="max-w-md text-lg text-muted">If you're hiring for a full stack or cloud engineering role, I'd like to hear about it.</p>
              <ul className="space-y-3">
                <li><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-accent"><Mail size={18} /> {profile.email}</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Linkedin size={18} /> LinkedIn</a></li>
                {profile.github && <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Github size={18} /> GitHub</a></li>}
              </ul>
            </div>
            <Contact email={profile.email} />
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
