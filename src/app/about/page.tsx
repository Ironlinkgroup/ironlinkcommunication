import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Cpu,
  Globe2,
  Network,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

import SiteHeader from "@/components/site-header";

const capabilities = [
  {
    icon: Network,
    title: "Systems integration",
    description:
      "Connecting platforms, organisations and operational data so information can move across systems with greater consistency.",
  },
  {
    icon: Cpu,
    title: "Digital platforms and infrastructure",
    description:
      "Designing and delivering technology platforms that support essential services, business processes and institutional operations.",
  },
  {
    icon: ShieldCheck,
    title: "Trust, visibility and accountability",
    description:
      "Building solutions that make activity easier to trace, review and understand, with security and responsible access in mind.",
  },
  {
    icon: Workflow,
    title: "Operational transformation",
    description:
      "Bringing people, processes and technology together to reduce fragmentation and improve how work gets done.",
  },
];

const principles = [
  ["01", "Understand the environment", "We begin with the people, processes, infrastructure and constraints that shape the real operating environment."],
  ["02", "Connect what exists", "We look for practical ways to connect systems and information before introducing unnecessary complexity."],
  ["03", "Build for dependable use", "We focus on solutions that can be adopted, operated and maintained as part of day-to-day work."],
  ["04", "Improve over time", "We support continuous improvement as needs, operations and technology evolve."],
];

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" aria-label="Ironlink Communications home" className="inline-flex shrink-0 items-center">
      <Image
        src="/ironlink-logo.jpg"
        alt="Ironlink Communications Limited"
        width={1600}
        height={450}
        priority={!footer}
        className={`h-auto object-contain ${footer ? "w-[190px]" : "w-[190px] sm:w-[220px]"}`}
      />
    </Link>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5821F]">
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#242021] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div>
          <Logo footer />
          <p className="mt-3 text-xs text-white/45">Connected infrastructure. Clearer operations.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-white/60">
          <Link href="/about" className="hover:text-[#F5821F]">About us</Link>
          <Link href="/nexuslink-cap" className="hover:text-[#F5821F]">Solutions</Link>
          <Link href="/contact" className="hover:text-[#F5821F]">Contact</Link>
        </div>
        <p className="text-[10px] text-white/40">© 2026 Ironlink Communications Limited</p>
      </div>
    </footer>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5F1] text-[#242021]">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#242021] text-white">
        <div className="absolute -right-40 -top-36 -z-10 h-[560px] w-[560px] rounded-full bg-[#F5821F]/15 blur-3xl" />
        <div className="absolute inset-0 -z-10 opacity-[0.10] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:58px_58px]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-10 lg:py-32">
          <div>
            <Eyebrow>About Ironlink Communications</Eyebrow>
            <h1 className="max-w-3xl text-[clamp(3.2rem,7vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.07em]">
              Technology that connects
              <span className="mt-2 block text-[#F5821F]">systems, people and progress.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">
              Ironlink Communications Limited develops technology-led solutions
              for organisations and institutions. We focus on connecting
              fragmented operations, improving visibility and building digital
              infrastructure that supports dependable service delivery.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-[#F5821F] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#242021]">
                Start a conversation <ArrowRight size={17} />
              </Link>
              <Link href="/nexuslink-cap" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#F5821F] hover:text-[#F5821F]">
                Explore our solutions <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-[#F5821F]/15 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Our focus</p>
                  <p className="mt-1 text-lg font-semibold">Connected operations</p>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F5821F] text-white">
                  <Globe2 size={23} />
                </div>
              </div>
              <div className="my-8 grid grid-cols-2 gap-3">
                {["People", "Processes", "Platforms", "Infrastructure"].map((label, i) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-black/20 p-4">
                    <p className="text-[10px] font-bold tracking-widest text-[#F5821F]">0{i + 1}</p>
                    <p className="mt-2 text-sm font-semibold">{label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-[#F5821F] p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#242021]">
                    <Network size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">One connected ecosystem</p>
                    <p className="mt-1 text-xs text-white/80">Designed around real operational needs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl">
              We make complex operations work better together.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-[#716A65]">
            <p>
              Organisations often rely on multiple systems, teams and service
              providers to deliver one outcome. When those parts do not
              communicate, information becomes fragmented, processes slow down
              and it becomes harder to see what is happening.
            </p>
            <p>
              Ironlink works at that point of connection. We bring technology,
              operational processes and stakeholders together through practical
              digital solutions designed around the environments in which they
              will be used.
            </p>
            <p>
              Our work spans connected platforms, systems integration and
              technology infrastructure. The objective is straightforward:
              make information more useful, operations more visible and
              services more dependable.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F1] py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <article className="rounded-[1.75rem] bg-[#242021] p-8 text-white sm:p-10">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F5821F]"><Target size={22} /></div>
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              To connect people, systems and infrastructure through technology
              that makes operations more efficient, transparent and dependable.
            </h2>
          </article>
          <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 sm:p-10">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F5821F]/10 text-[#F5821F]"><Compass size={22} /></div>
            <Eyebrow>Our vision</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              A world where essential services and institutions are powered by
              connected, accessible and trusted digital infrastructure.
            </h2>
          </article>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Eyebrow>Our capabilities</Eyebrow>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Technology built around the way organisations operate.
            </h2>
            <p className="mt-5 leading-7 text-[#716A65]">
              We combine technical delivery with an understanding of the
              operational environment, helping organisations move from
              disconnected processes to coordinated systems.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {capabilities.map((item) => (
              <article key={item.title} className="rounded-2xl border border-black/[0.08] bg-[#F7F5F1] p-7 transition hover:-translate-y-1 hover:border-[#F5821F]/50 hover:shadow-xl">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#F5821F]/10 text-[#F5821F]"><item.icon size={20} /></div>
                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#716A65]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#242021] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
            A considered approach, from understanding to operation.
          </h2>
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {principles.map(([number, title, description]) => (
              <article key={number} className="border-t border-white/20 pt-6">
                <p className="text-xs font-bold tracking-widest text-[#F5821F]">{number}</p>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-[2rem] bg-[#F5821F] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">Work with us</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
              Let’s connect your next project to the right technology.
            </h2>
            <p className="mt-4 leading-7 text-white/85">
              Tell us about your organisation, your operational needs and the
              outcome you want to achieve.
            </p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#242021] px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#242021]">
            Contact Ironlink <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
