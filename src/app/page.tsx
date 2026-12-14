"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Database,
  FileCheck2,
  GraduationCap,
  Handshake,
  Landmark,
  LockKeyhole,
  Menu,
  Network,
  Search,
  ShieldCheck,
  Truck,
  WalletCards,
  X,
  Zap,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: <Network />,
    title: "Systems Integration",
    description:
      "Connect fragmented systems, standardize data and create a dependable foundation for operations.",
  },
  {
    number: "02",
    icon: <WalletCards />,
    title: "Fintech & Revenue Infrastructure",
    description:
      "Build digital payment, savings, collection and revenue workflows around real operational needs.",
  },
  {
    number: "03",
    icon: <Database />,
    title: "Field Data & Identity Systems",
    description:
      "Bring field activity and records into structured, traceable digital workflows.",
  },
  {
    number: "04",
    icon: <Truck />,
    title: "IoT & Asset Tracking",
    description:
      "Connect physical assets to monitoring, alerts and operational reporting.",
  },
  {
    number: "05",
    icon: <Cloud />,
    title: "Cloud Engineering & DevOps",
    description:
      "Design, deploy and maintain cloud infrastructure that supports reliable services.",
  },
  {
    number: "06",
    icon: <ShieldCheck />,
    title: "Security & Auditability",
    description:
      "Build around access control, traceable activity and clear accountability.",
  },
  {
    number: "07",
    icon: <BarChart3 />,
    title: "Analytics & Intelligence",
    description:
      "Turn operational data into useful reporting, alerts and decision support.",
  },
  {
    number: "08",
    icon: <Landmark />,
    title: "Infrastructure Financing",
    description:
      "For qualifying engagements, explore financing structures that help deliver essential systems.",
  },
];

const phases = [
  {
    number: "01",
    tag: "Understand",
    title: "Study the existing system",
    description:
      "We map current processes, stakeholders, records and constraints before proposing a solution.",
  },
  {
    number: "02",
    tag: "Structure",
    title: "Unify data and workflows",
    description:
      "We define the data model, identity layer and integrations needed to make the system work as one.",
  },
  {
    number: "03",
    tag: "Deploy",
    title: "Connect people, platforms and assets",
    description:
      "We implement the software, devices, payment infrastructure and integrations required by the engagement.",
  },
  {
    number: "04",
    tag: "Assure",
    title: "Build in security and visibility",
    description:
      "We establish permissions, audit trails, operational reporting and relevant alerts.",
  },
  {
    number: "05",
    tag: "Sustain",
    title: "Support adoption and operations",
    description:
      "We support rollout, help teams adopt the system and establish a practical ongoing operating model.",
  },
];

const projects = [
   {
    name: "KayaDispatch",
    category: "Fintech",
    sector: "Freight",
    description:
      "A digital freight marketplace — connecting truckers, cargo owners and operations teams through smart matching, live tracking and one integrated logistics ecosystem.",
    stack: ["Django REST", "Next.js", "Cloudflare Workers"],
  },

  {
    name: "Ajo House",
    category: "Fintech",
    sector: "Digital savings",
    description:
      "A digital platform for rotating savings groups, with phone-based authentication, OTP verification, a trust-rating system and in-app group chat.",
    stack: ["Django REST", "Next.js", "Cloudflare Workers"],
  },
  {
    name: "Cokarry",
    category: "Logistics",
    sector: "Last-mile dispatch",
    description:
      "A last-mile logistics platform connecting small and medium-sized businesses with dispatch riders.",
    stack: ["Marketplace", "Mobile-first", "Dispatch logic"],
  },
  {
    name: "Codebaze Relay",
    category: "Logistics technology",
    sector: "Delivery orchestration",
    description:
      "Delivery orchestration technology designed to coordinate logistics workflows and operational handoffs.",
    stack: ["Workflow systems", "Integrations", "Operations"],
  },
  {
    name: "docsBoxx",
    category: "Cloud infrastructure",
    sector: "Document processing",
    description:
      "Document-processing and cloud infrastructure focused on making information workflows more structured and manageable.",
    stack: ["Cloud engineering", "Document workflows", "DevOps"],
  },
  {
    name: "BrainovaTech",
    category: "Education",
    sector: "Education technology",
    description:
      "Education technology work focused on digital tools that support learning and education operations.",
    stack: ["EdTech", "Digital platforms", "Systems"],
  },
];

const industries = [
  {
    icon: <Landmark />,
    title: "Government & Public Institutions",
    text: "Revenue, compliance, data and service-delivery infrastructure.",
  },
  {
    icon: <WalletCards />,
    title: "Financial Services",
    text: "Fintech platforms, payment workflows and digital financial services.",
  },
  {
    icon: <Truck />,
    title: "Logistics & Trade",
    text: "Asset visibility, delivery operations and connected supply chains.",
  },
  {
    icon: <GraduationCap />,
    title: "Education & Workforce",
    text: "Digital platforms for learning, records and workforce development.",
  },
];

const trustPrinciples = [
  {
    icon: <LockKeyhole />,
    title: "Access control",
    text: "Permissions and user roles designed around responsibilities.",
  },
  {
    icon: <FileCheck2 />,
    title: "Audit trails",
    text: "Traceable activity to support accountability and review.",
  },
  {
    icon: <Database />,
    title: "Data protection",
    text: "Data handling considered throughout system design and delivery.",
  },
  {
    icon: <Search />,
    title: "Operational visibility",
    text: "Useful reporting, alerts and searchable records for teams.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhase, setActivePhase] = useState(0);
  const [openProject, setOpenProject] = useState(0);
  const [meetingOpen, setMeetingOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#242021]/95 text-white backdrop-blur-xl">
  <div className="mx-auto flex min-h-[78px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">

    {/* Logo */}
    <Link
      href="/"
      className="flex shrink-0 items-center"
      onClick={closeMenu}
      aria-label="Ironlink Communications home"
    >
      <Image
        src="/ironlink-logo.jpg"
        alt="Ironlink Communications Limited"
        width={1600}
        height={450}
        priority
        className="h-auto w-[180px] object-contain sm:w-[220px]"
      />
    </Link>

    {/* Navigation */}
    <nav
      className={`${
        menuOpen ? "flex" : "hidden"
      } absolute left-0 right-0 top-full flex-col gap-0 border-b border-white/10 bg-[#242021] px-5 pb-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
    >
      {[
        ["Home", "/"],
        ["NexusLink", "/nexuslink-cap"],
        ["Contact Us", "/contact"],
        ["About Us", "/about"],
      ].map(([label, href]) => (
        <Link
          key={href}
          href={href}
          onClick={closeMenu}
          className="border-b border-white/5 py-3 text-sm font-medium text-white/75 transition hover:text-[#F5821F] md:border-0 md:py-0"
        >
          {label}
        </Link>
      ))}

      <button
        onClick={() => {
          closeMenu();
          setMeetingOpen(true);
        }}
        className="mt-4 rounded-full bg-[#F5821F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#242021] md:hidden"
      >
        Schedule a Meeting
      </button>
    </nav>

    {/* Actions */}
    <div className="flex items-center gap-3">
      <button
        onClick={() => setMeetingOpen(true)}
        className="hidden rounded-full bg-[#F5821F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#242021] sm:inline-flex"
      >
        Schedule a Meeting
      </button>

      <button
        className="inline-flex rounded-lg border border-white/15 p-2 transition hover:border-[#F5821F] hover:text-[#F5821F] md:hidden"
        onClick={() => setMenuOpen((value) => !value)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>

  </div>
</header>

      <section className="relative overflow-hidden bg-[#0a0a0c] py-20 text-white sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(217,112,26,0.2),transparent_42%),radial-gradient(ellipse_at_0%_80%,rgba(27,108,122,0.16),transparent_38%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
          <div>
            <Eyebrow dark>Technology · Infrastructure · Fintech</Eyebrow>
            <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-[72px]">
              We build the systems <span className="text-[#ed8a2e]">serious organizations</span> run on.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65 sm:text-xl">
              Ironlink Communications is a technology and infrastructure company that builds integrated systems for public institutions and private enterprise — and can finance qualifying projects where it makes sense.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => setMeetingOpen(true)} className="inline-flex items-center gap-3 rounded-full bg-[#d9701a] px-7 py-4 font-semibold text-white transition hover:bg-[#ed8a2e]">
                Discuss a Project <ArrowRight size={18} />
              </button>
              <a href="#capabilities" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white/90 transition hover:border-white/50">
                Explore Capabilities <ArrowDownRight size={18} />
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/60">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ed8a2e]" /> Systems built around real operations</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ed8a2e]" /> Delivery and ongoing support</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#ed8a2e]" /> Financing available for qualifying work</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-8 rounded-full bg-[#d9701a]/10 blur-3xl" />
            <div className="relative rounded-3xl border border-white/15 bg-[#17171c] p-4 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 px-2 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Ironlink systems</p>
                  <p className="mt-1 text-lg font-semibold">Connected operations</p>
                </div>
                <span className="rounded-full border border-[#ed8a2e]/30 bg-[#ed8a2e]/10 px-3 py-1 text-xs text-[#ed8a2e]">Integrated</span>
              </div>
              <div className="grid grid-cols-2 gap-3 py-5">
                <DashboardNode icon={<Building2 />} label="Institutions" detail="Public & private" />
                <DashboardNode icon={<WalletCards />} label="Fintech" detail="Payments & revenue" />
                <DashboardNode icon={<Truck />} label="Connected assets" detail="Tracking & alerts" />
                <DashboardNode icon={<Cloud />} label="Cloud platform" detail="Data & reporting" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">One connected system</p>
                    <p className="mt-1 text-xs text-white/45">Designed around your operational requirements</p>
                  </div>
                  <Network className="shrink-0 text-[#ed8a2e]" size={26} />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-[#ed8a2e]" />
                  <div className="h-1.5 flex-1 rounded-full bg-[#ed8a2e]/60" />
                  <div className="h-1.5 flex-1 rounded-full bg-white/15" />
                  <div className="h-1.5 flex-1 rounded-full bg-white/15" />
                </div>
                <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-white/35">
                  <span>Connect</span><span>Integrate</span><span>Operate</span><span>Improve</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#202025] p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-[#ed8a2e]/15 p-2 text-[#ed8a2e]"><CheckCircle2 size={20} /></div>
              <div><p className="text-xs text-white/45">Our focus</p><p className="text-sm font-semibold">Systems that work together</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="What We Do" title={<>Technology that connects <span className="text-[#d9701a]">the whole operation.</span></>} description="We combine software, infrastructure and operational thinking to build systems that solve practical problems — from digital financial services to connected assets and public-sector workflows." />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#ddd8c9] bg-[#ddd8c9] sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item) => (
              <article key={item.number} className="group relative bg-white p-7 transition hover:bg-[#eae6da] sm:p-8">
                <span className="absolute right-6 top-6 font-serif text-sm text-[#c8c2b3]">{item.number}</span>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fbe6d1] text-[#d9701a] [&>svg]:h-6 [&>svg]:w-6">{item.icon}</div>
                <h3 className="mb-3 pr-5 text-base font-bold">{item.title}</h3>
                <p className="text-sm leading-6 text-[#5c5a52]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="delivery" className="bg-[#0a0a0c] py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="How We Work" title={<>Delivery built around <span className="text-[#ed8a2e]">what you actually need.</span></>} description="Most engagements follow a build-operate-maintain model. For qualifying public-sector projects, financing can also be part of the delivery structure — not a requirement for working with us." />
          <div className="mb-16 grid gap-5 md:grid-cols-2">
            <ModelCard tag="Standard delivery" title="Build · Operate · Maintain" text="We design and build the system, support it through rollout, and keep it running reliably, while ownership and control stay with you throughout." />
            <ModelCard tag="Available for qualifying projects" title="Design · Build · Finance · Operate · Maintain" text="Where appropriate, we can help finance the initial build and operate and maintain the system under an agreed structure." />
          </div>

          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <Eyebrow dark>Our Approach</Eyebrow>
              <h3 className="font-serif text-3xl leading-tight sm:text-4xl">A clear path from complex operations to connected systems.</h3>
              <p className="mt-5 leading-7 text-white/55">We start with how your organization actually works, then design and deliver around the requirements we uncover.</p>
            </div>
            <div className="space-y-2">
              {phases.map((phase, index) => {
                const active = activePhase === index;
                return (
                  <button key={phase.number} onClick={() => setActivePhase(index)} className={`grid w-full grid-cols-[44px_1fr_20px] gap-4 border-b border-white/10 py-5 text-left ${active ? "opacity-100" : "opacity-65 hover:opacity-100"}`}>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm ${active ? "border-[#d9701a] bg-[#d9701a] text-white" : "border-white/20 text-white/60"}`}>{phase.number}</span>
                    <span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#ed8a2e]">{phase.tag}</span>
                      <span className="mt-1 block font-semibold">{phase.title}</span>
                      {active && <span className="mt-2 block max-w-xl text-sm leading-6 text-white/55">{phase.description}</span>}
                    </span>
                    <ChevronDown className={`mt-2 transition ${active ? "rotate-180 text-[#ed8a2e]" : ""}`} size={18} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Who We Serve" title={<>Built for sectors where <span className="text-[#d9701a]">systems matter.</span></>} description="We work across public and private environments where reliability, visibility and connected operations are essential." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {industries.map((industry, index) => (
              <article key={industry.title} className="relative flex min-h-[230px] flex-col justify-end overflow-hidden rounded-2xl bg-[#131317] p-7 text-white">
                <div className={`pointer-events-none absolute inset-0 ${index % 2 === 0 ? "bg-[radial-gradient(ellipse_at_100%_0%,rgba(217,112,26,.22),transparent_60%)]" : "bg-[radial-gradient(ellipse_at_100%_0%,rgba(27,108,122,.22),transparent_60%)]"}`} />
                <div className="relative mb-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#ed8a2e] [&>svg]:h-6 [&>svg]:w-6">{industry.icon}</div>
                <div className="relative mt-10"><h3 className="text-lg font-bold">{industry.title}</h3><p className="mt-2 text-sm leading-6 text-white/55">{industry.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#0a0a0c] py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="Selected Work" title={<>Systems built for <span className="text-[#ed8a2e]">real-world use.</span></>} description="A selection of platforms and engineering work across fintech, logistics, cloud infrastructure and education technology." />
          <div className="border-t border-white/15">
            {projects.map((project, index) => {
              const active = openProject === index;
              return (
                <div key={project.name} className="border-b border-white/15">
                  <button onClick={() => setOpenProject(active ? -1 : index)} className="grid w-full grid-cols-[34px_1fr_22px] items-center gap-4 py-6 text-left sm:grid-cols-[50px_1fr_auto_22px] sm:gap-5">
                    <span className="font-serif text-sm text-white/35">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><span className="text-lg font-bold">{project.name}</span><span className="text-[11px] font-bold uppercase tracking-wider text-[#ed8a2e]">{project.category}</span></span>
                    <span className="hidden text-sm text-white/45 sm:block">{project.sector}</span>
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition ${active ? "rotate-45 border-[#ed8a2e] text-[#ed8a2e]" : "text-white/50"}`}><ArrowRight size={15} /></span>
                  </button>
                  {active && <div className="grid gap-5 pb-7 pl-[50px] sm:grid-cols-[1fr_auto] sm:pl-[70px]"><p className="max-w-2xl text-sm leading-7 text-white/60">{project.description}</p><div className="flex max-w-sm flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/60">{item}</span>)}</div></div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="trust" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Trust & Governance" title={<>Infrastructure designed for <span className="text-[#d9701a]">accountability.</span></>} description="Security and governance need to be considered from the beginning — particularly when systems handle sensitive records, financial workflows or public services." />
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {trustPrinciples.map((item) => <article key={item.title} className="border-t-2 border-[#0f0f12] pt-6"><div className="mb-5 text-[#d9701a] [&>svg]:h-6 [&>svg]:w-6">{item.icon}</div><h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#5c5a52]">{item.text}</p></article>)}
          </div>
          <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-[#ddd8c9] bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d9701a]">Delivery principle</p><h3 className="mt-3 font-serif text-2xl font-semibold">Clear ownership. Traceable operations. Practical support.</h3></div>
            <Handshake className="hidden shrink-0 text-[#d9701a] sm:block" size={42} />
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a1a20] to-[#0a0a0c] p-8 text-white sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full bg-[#d9701a]/15 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl"><Eyebrow dark>Start a Conversation</Eyebrow><h2 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Tell us what you&apos;re building.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">Bring your mandate or roadmap. We&apos;ll discuss how we could build it — and whether financing makes sense.</p></div>
            <div className="flex shrink-0 flex-wrap gap-3"><button onClick={() => setMeetingOpen(true)} className="inline-flex items-center gap-3 rounded-full bg-[#d9701a] px-7 py-4 font-semibold text-white transition hover:bg-[#ed8a2e]">Schedule a Meeting <ArrowRight size={18} /></button><a href="mailto:info@ironlinkcommunication.com" className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-white/50">Email Us</a></div>
          </div>
        </div>
      </section>

      
<footer className="border-t border-white/10 bg-[#0a0a0c] py-9 text-white">
  <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
    <a
      href="#top"
      className="flex shrink-0 items-center"
      aria-label="Ironlink Communications home"
    >
      <Image
        src="/ironlink-logo.jpg"
        alt="Ironlink Communications Limited"
        width={1600}
        height={450}
        className="h-auto w-[220px] object-contain"
      />
    </a>

    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/50">
      <a className="hover:text-white" href="#capabilities">
        Capabilities
      </a>
      <a className="hover:text-white" href="#trust">
        Trust
      </a>
      <a
        className="hover:text-white"
        href="mailto:info@ironlinkcommunication.com"
      >
        Contact
      </a>
    </div>

    <p className="text-xs text-white/35">
      © 2026 Ironlink Communications Limited
    </p>
  </div>
</footer>


      {meetingOpen && <MeetingModal onClose={() => setMeetingOpen(false)} />}
    </main>
  );
}

function BrandMark() {
  return <span className="flex h-9 w-9 items-end justify-center gap-[3px]" aria-hidden="true"><i className="h-4 w-[5px] rounded-sm bg-[#d9701a]" /><i className="h-6 w-[5px] rounded-sm bg-[#e8a05c]" /><i className="h-8 w-[5px] rounded-sm bg-[#f4c58d]" /></span>;
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-[#ed8a2e]" : "text-[#d9701a]"}`}><span className={`h-px w-6 ${dark ? "bg-[#ed8a2e]" : "bg-[#d9701a]"}`} />{children}</p>;
}

function SectionHeading({ eyebrow, title, description, dark = false }: { eyebrow: string; title: ReactNode; description: string; dark?: boolean }) {
  return <div className={`mb-12 max-w-3xl sm:mb-14 ${dark ? "text-white" : "text-[#0f0f12]"}`}><Eyebrow dark={dark}>{eyebrow}</Eyebrow><h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h2><p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${dark ? "text-white/55" : "text-[#5c5a52]"}`}>{description}</p></div>;
}

function DashboardNode({ icon, label, detail }: { icon: ReactNode; label: string; detail: string }) {
  return <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"><div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#ed8a2e]/10 text-[#ed8a2e] [&>svg]:h-5 [&>svg]:w-5">{icon}</div><p className="text-sm font-semibold">{label}</p><p className="mt-1 text-xs text-white/40">{detail}</p></div>;
}

function ModelCard({ tag, title, text }: { tag: string; title: string; text: string }) {
  return <article className="rounded-2xl border border-white/10 bg-[#17171c] p-7 sm:p-9"><p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ed8a2e]">{tag}</p><h3 className="text-xl font-bold sm:text-2xl">{title}</h3><p className="mt-4 text-sm leading-7 text-white/55">{text}</p></article>;
}

function MeetingModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Systems integration");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Meeting request — ${organization || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\nArea of interest: ${interest}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:info@ironlinkcommunication.com?subject=${subject}&body=${body}`;
  }

  return <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="meeting-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="my-8 w-full max-w-xl rounded-3xl bg-[#f4f2ec] p-6 text-[#0f0f12] shadow-2xl sm:p-9">
      <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9701a]">Contact Ironlink</p><h2 id="meeting-title" className="mt-2 font-serif text-3xl font-semibold">Schedule a meeting</h2><p className="mt-2 text-sm text-[#5c5a52]">Tell us a little about your organization and what you need.</p></div><button onClick={onClose} className="rounded-full bg-[#eae6da] p-2" aria-label="Close meeting form"><X size={19} /></button></div>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" value={name} onChange={setName} required placeholder="Your name" />
          <Field label="Organization" value={organization} onChange={setOrganization} required placeholder="Company or institution" />
        </div>
        <Field label="Work email" value={email} onChange={setEmail} required type="email" placeholder="you@organization.com" />
        <label className="block text-sm font-semibold">Area of interest<select value={interest} onChange={(event) => setInterest(event.target.value)} className="mt-2 w-full rounded-xl border border-[#ddd8c9] bg-white px-4 py-3 font-normal outline-none focus:border-[#d9701a]"><option>Systems integration</option><option>Fintech & revenue infrastructure</option><option>IoT & asset tracking</option><option>Cloud engineering & DevOps</option><option>Infrastructure financing</option><option>Other</option></select></label>
        <label className="block text-sm font-semibold">Project details<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} placeholder="Share your mandate, challenge or roadmap." className="mt-2 w-full rounded-xl border border-[#ddd8c9] bg-white px-4 py-3 font-normal outline-none focus:border-[#d9701a]" /></label>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d9701a] px-6 py-4 font-semibold text-white transition hover:bg-[#ed8a2e]">Continue by email <ArrowRight size={18} /></button>
        <p className="text-xs leading-5 text-[#77736a]">This opens your default email application with the details filled in. It does not submit to a server.</p>
      </form>
    </div>
  </div>;
}

function Field({ label, value, onChange, required = false, type = "text", placeholder }: { label: string; value: string; onChange: (value: string) => void; required?: boolean; type?: string; placeholder: string }) {
  return <label className="block text-sm font-semibold">{label}<input type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} placeholder={placeholder} className="mt-2 w-full rounded-xl border border-[#ddd8c9] bg-white px-4 py-3 font-normal outline-none focus:border-[#d9701a]" /></label>;
}
