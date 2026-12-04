import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Anchor,
  ArrowLeftRight,
  Boxes,
  Building2,
  Check,
  CheckCircle2,
  Clock3,
  Container,
  FileCheck2,
  Fingerprint,
  GitBranch,
  Globe2,
  Landmark,
  Layers3,
  LockKeyhole,
  Network,
  RadioTower,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Ship,
  Truck,
  Zap,
} from "lucide-react";

const stakeholders = [
  {
    icon: Ship,
    title: "Shipping lines",
    description: "Vessel, manifest and container events from the carrier.",
  },
  {
    icon: Building2,
    title: "Terminal operators",
    description: "Gate, yard, TDO and release activity from the terminal.",
  },
  {
    icon: Container,
    title: "Holding bays",
    description: "Empty container returns and handovers at the bay.",
  },
  {
    icon: Truck,
    title: "Forwarders and clearing agents",
    description: "Consignment, documentation and clearance updates.",
  },
  {
    icon: ScanSearch,
    title: "Regulated service providers",
    description: "Insurers, hauliers, scanners and other licensed operators.",
  },
  {
    icon: Network,
    title: "Other solutions",
    description: "Any existing system or platform that already holds part of the story.",
  },
];

const benefits = [
  {
    icon: Boxes,
    title: "No new solution to build",
    description:
      "Partners use what they already run and integrate through NexusLink. Nothing new to buy, build or maintain.",
  },
  {
    icon: RefreshCw,
    title: "Fewer things to break",
    description:
      "Nothing is stored in the middle and nothing needs syncing, so there is far less to maintain or repair.",
  },
  {
    icon: Layers3,
    title: "Fits any backend",
    description:
      "Use it with your existing platform, a new build or several systems at once. It adapts to you, and grows one party at a time.",
  },
  {
    icon: FileCheck2,
    title: "Clear record",
    description:
      "See what arrived, from whom and when, which supports audit, reporting and dispute resolution.",
  },
  {
    icon: GitBranch,
    title: "One onboarding, many solutions",
    description:
      "A party that has integrated once can take part in every solution on your platform without onboarding again.",
  },
  {
    icon: ScanSearch,
    title: "Visibility that turns into insight",
    description:
      "Because events arrive in a consistent form, trends and patterns can be mined without extra clean-up.",
  },
];

const steps = [
  {
    number: "01",
    icon: Network,
    title: "Connect",
    description:
      "Each party integrates with your platform through its own NexusLink connection. Setup happens once, and onboarding the next party never disturbs the last.",
  },
  {
    number: "02",
    icon: RadioTower,
    title: "Capture",
    description:
      "Activity travels one way, in real time, from the parties who hold the facts to the platform that needs them.",
  },
  {
    number: "03",
    icon: ScanSearch,
    title: "See",
    description:
      "Your platform gets a live, dependable picture of port and cargo activity, with every event time-stamped and ready for analysis.",
  },
];

const capSteps = [
  {
    number: "01",
    title: "Flag",
    description: "An authorised officer flags a container.",
  },
  {
    number: "02",
    title: "Record",
    description:
      "Within two hours the flag is logged with its reason and an expected investigation timeline.",
  },
  {
    number: "03",
    title: "Review",
    description:
      "The regulator checks the reason, follows up on progress and can request release where a reason does not hold.",
  },
  {
    number: "04",
    title: "Resolve",
    description:
      "When the container is released, the record is updated and the public status changes with it.",
  },
];

const capOutcomes = [
  "Accountability for every official flag",
  "Valid reasons tested, weak ones challenged",
  "No more guessing why a container is stuck",
  "Pairs with Ironlink's Demurrage and Detention Freeze, so long holds do not become unfair charges",
];

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] ${
        light ? "text-orange-300" : "text-[#d96b19]"
      }`}
    >
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`text-3xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[3.25rem] ${
          light ? "text-white" : "text-[#242021]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 ${
            light ? "text-white/65" : "text-[#6c6662]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Ironlink Communications home"
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src="/ironlink-logo.jpg"
        alt="Ironlink Communications Limited"
        width={1600}
        height={450}
        priority={!footer}
        className={`h-auto object-contain ${
          footer ? "w-[190px]" : "w-[190px] sm:w-[220px]"
        }`}
      />
    </Link>
  );
}

export default function NexusLinkCapPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5f1] text-[#242021]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-[#fbfaf8]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
          <Logo />
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#625c58] lg:flex">
            <a className="transition hover:text-[#d96b19]" href="#nexuslink">
              NexusLink
            </a>
            <a className="transition hover:text-[#d96b19]" href="#cap">
              CAP
            </a>
            <a className="transition hover:text-[#d96b19]" href="#programmes">
              Programmes
            </a>
          </nav>
          <a
            href="mailto:info@ironlinkcommunication.com"
            className="inline-flex items-center gap-2 rounded-full bg-[#242021] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#d96b19]"
          >
            Talk to Ironlink <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#f5821f]/[0.09] blur-3xl" />
          <div className="absolute -bottom-32 -left-40 h-[430px] w-[430px] rounded-full bg-[#242021]/[0.05] blur-3xl" />
          <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(36,32,33,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(36,32,33,.08)_1px,transparent_1px)] [background-size:58px_58px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-28">
          <div className="relative z-10">
            <Eyebrow>Ironlink solutions · Ports, cargo and regulators</Eyebrow>
            <h1 className="max-w-3xl text-[clamp(3.25rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.07em] text-[#242021]">
              Connect every stakeholder.
              <span className="mt-2 block text-[#d96b19]">
                Know every container.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#6c6662]">
              Two finished Ironlink solutions that work with the systems people
              already run: NexusLink lets every party in port and cargo
              operations plug into your platform through one link, and CAP
              keeps an official record of every container flag.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#nexuslink"
                className="inline-flex items-center gap-3 rounded-full bg-[#d96b19] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#d96b19]/20 transition hover:-translate-y-0.5 hover:bg-[#c65d12]"
              >
                Explore NexusLink <ArrowDownRight size={17} />
              </a>
              <a
                href="#cap"
                className="inline-flex items-center gap-3 rounded-full border border-[#242021]/15 bg-white/70 px-6 py-4 text-sm font-semibold text-[#242021] transition hover:border-[#d96b19] hover:text-[#d96b19]"
              >
                Explore CAP <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-black/10 pt-6 text-xs font-medium text-[#716a65]">
              <span className="inline-flex items-center gap-2">
                <Fingerprint size={15} className="text-[#d96b19]" /> Stateless
              </span>
              <span className="inline-flex items-center gap-2">
                <ArrowLeftRight size={15} className="text-[#d96b19]" /> One-way,
                one link per party
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 size={15} className="text-[#d96b19]" /> Works with any
                system
              </span>
            </div>
          </div>

          {/* Concept illustration */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-[#f5821f]/15 via-transparent to-[#242021]/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-black/10 bg-white/80 p-5 shadow-[0_30px_100px_rgba(36,32,33,.12)] backdrop-blur sm:p-7">
              <div className="flex items-center justify-between border-b border-black/[0.07] pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9a918a]">
                    Integrated port ecosystem
                  </p>
                  <p className="mt-1 text-sm font-semibold">One connected view</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#eaf4ed] px-3 py-1.5 text-[10px] font-bold text-[#39734d]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4c9a64]" />
                  LIVE FLOW
                </span>
              </div>
              <div className="grid grid-cols-[1fr_64px_1fr] items-center gap-2 py-7">
                <div className="space-y-3">
                  {[
                    { icon: Ship, label: "Shipping lines" },
                    { icon: Building2, label: "Terminals" },
                    { icon: Truck, label: "Cargo operators" },
                    { icon: ScanSearch, label: "Service providers" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-xl border border-black/[0.07] bg-[#faf9f7] px-3 py-3"
                    >
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f5821f]/10 text-[#d96b19]">
                        <item.icon size={16} />
                      </div>
                      <span className="text-[10px] font-semibold text-[#625c58] sm:text-xs">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative flex h-full items-center justify-center">
                  <div className="absolute left-0 right-0 top-1/2 h-px bg-[#d96b19]/50" />
                  <div className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-[#d96b19] text-white shadow-lg shadow-[#d96b19]/30">
                    <ArrowLeftRight size={20} />
                  </div>
                  <span className="absolute bottom-3 whitespace-nowrap text-[8px] font-bold uppercase tracking-widest text-[#d96b19]">
                    NexusLink
                  </span>
                </div>
                <div className="rounded-2xl bg-[#242021] p-4 text-white shadow-xl">
                  <div className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-[#f5821f]">
                    <Network size={20} />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Your platform
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-5">
                    One connected
                    <br />
                    operational view
                  </p>
                  <div className="mt-5 space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-white/15">
                      <div className="h-1.5 w-4/5 rounded-full bg-[#f5821f]" />
                    </div>
                    <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
                    <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-black/[0.07] pt-5">
                {[
                  ["01", "Connect"],
                  ["02", "Capture"],
                  ["03", "See"],
                ].map(([number, label]) => (
                  <div key={number} className="text-center">
                    <p className="text-[10px] font-bold text-[#d96b19]">
                      {number}
                    </p>
                    <p className="mt-1 text-xs font-semibold">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf4ed] text-[#39734d]">
                  <Zap size={17} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9a918a]">
                    Architecture
                  </p>
                  <p className="text-xs font-semibold">Stateless by design</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NexusLink */}
      <section id="nexuslink" className="scroll-mt-24 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
            <div>
              <Eyebrow>01 · Stakeholder integration</Eyebrow>
              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl">
                One link between your platform and every party in port and
                cargo operations.
              </h2>
              <p className="mt-7 text-lg font-medium leading-8 text-[#625c58]">
                Every party integrates once. Nobody builds a new system.
              </p>
              <p className="mt-5 leading-8 text-[#77706b]">
                Port and cargo operations involve many parties, each with its
                own systems. With NexusLink they simply integrate with your
                platform through one link, so there is no new solution to build
                and no second onboarding to go through.
              </p>
              <p className="mt-4 leading-8 text-[#77706b]">
                Each party keeps its own system. NexusLink adds a single
                connection that carries port and cargo activity to your
                platform the moment it happens: manifests, terminal delivery
                orders (TDOs), demurrage and detention, gate and release events,
                container moves and more.
              </p>
              <p className="mt-4 leading-8 text-[#77706b]">
                The link is <strong className="text-[#242021]">stateless</strong>:
                it remembers nothing between messages. There is no session to
                drop, no shared database to keep in step and nothing in the
                middle to fall out of sync. Every event stands alone and carries
                what is needed to understand it.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Partners integrate once, through NexusLink",
                  "No new software for them to build or buy",
                  "No separate onboarding for each solution",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm font-semibold text-[#393334]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#d96b19]" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="group rounded-2xl border border-black/[0.08] bg-[#faf9f7] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#f5821f]/40 hover:shadow-xl hover:shadow-black/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#d96b19]">
                      {step.number}
                    </span>
                    <step.icon
                      size={21}
                      className="text-[#a59b93] transition group-hover:text-[#d96b19]"
                    />
                  </div>
                  <h3 className="mt-14 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77706b]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-24 border-t border-black/[0.08] pt-16">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="The connected ecosystem"
                title="Who plugs in"
                description="NexusLink brings the people and systems already involved in cargo movement into one connected operational picture."
              />
              <div className="inline-flex items-center gap-2 pb-1 text-xs font-semibold text-[#d96b19]">
                One connection. Many stakeholders. <ArrowUpRight size={15} />
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stakeholders.map((item, index) => (
                <article
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-black/[0.07] bg-[#faf9f7] p-6"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f5821f]/10 text-[#d96b19]">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-[#b2a9a2]">
                      0{index + 1}
                    </p>
                    <h3 className="mt-1 font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#77706b]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-8 rounded-[2rem] bg-[#f3f0eb] p-7 sm:p-10 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
            <div>
              <Eyebrow>Operational data</Eyebrow>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                What flows through NexusLink
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#77706b]">
                Everyday port and cargo activity, carried in one consistent
                form to the platform that needs it.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Manifests",
                "Terminal delivery orders (TDOs)",
                "Demurrage and detention",
                "Gate-in and gate-out",
                "Container moves",
                "Releases",
                "Handovers",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-xs font-semibold text-[#514a46]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-24">
            <SectionHeading
              eyebrow="Designed for dependable operations"
              title="Why organisations choose it"
              description="A practical integration layer that reduces friction for partners while giving your platform a clearer view of activity."
            />
            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <article key={benefit.title} className="border-t border-black/10 pt-6">
                  <benefit.icon size={22} className="text-[#d96b19]" />
                  <h3 className="mt-5 text-lg font-semibold">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77706b]">
                    {benefit.description}
                  </p>
                </article>
              ))}
              <article className="border-t border-black/10 pt-6">
                <Landmark size={22} className="text-[#d96b19]" />
                <h3 className="mt-5 text-lg font-semibold">Deploy it your way</h3>
                <p className="mt-3 text-sm leading-7 text-[#77706b]">
                  Hosted by Ironlink, run inside your own environment, or placed
                  alongside the platforms you already use. Ironlink handles
                  design, rollout and support.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* CAP */}
      <section id="cap" className="relative scroll-mt-24 overflow-hidden bg-[#242021] py-24 text-white sm:py-28">
        <div className="absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#f5821f]/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.95fr_1.05fr] lg:gap-24">
            <div>
              <Eyebrow light>02 · Container Alert Protocol</Eyebrow>
              <div className="flex items-center gap-3">
                <span className="text-5xl font-semibold tracking-[0.16em] text-white sm:text-6xl">
                  C<span className="text-[#f5821f]">A</span>P
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Official flag record
                </span>
              </div>
              <h2 className="mt-7 text-3xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[3.25rem]">
                Container Alert Protocol: every official flag, on record within
                two hours.
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/65">
                When a container is flagged, everyone should be able to see it
                and trust the reason.
              </p>
              <p className="mt-4 leading-8 text-white/55">
                Containers are sometimes stopped on security or intelligence
                grounds, with no shared record of why or for how long. CAP gives
                the flagging authority and the regulator one integrated
                platform, so each flag is documented, reviewed and visible as
                a simple status.
              </p>
              <div className="mt-9 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#f5821f] text-white">
                  <Clock3 size={22} />
                </div>
                <div>
                  <p className="text-2xl font-semibold">2 hours</p>
                  <p className="mt-1 text-xs text-white/50">
                    Target window for recording a container flag
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute bottom-8 left-[27px] top-8 w-px bg-gradient-to-b from-[#f5821f] via-white/20 to-transparent" />
              <div className="space-y-4">
                {capSteps.map((step) => (
                  <article
                    key={step.number}
                    className="relative flex gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:border-[#f5821f]/50 hover:bg-white/[0.07] sm:p-6"
                  >
                    <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[#f5821f]/40 bg-[#302a2a] text-sm font-bold text-[#f5821f]">
                      {step.number}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/55">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Public status */}
          <div className="mt-24 grid gap-10 rounded-[2rem] border border-white/10 bg-[#302a2a] p-7 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <Eyebrow light>Public transparency</Eyebrow>
              <h3 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                A public status check that exposes nothing sensitive.
              </h3>
              <p className="mt-5 leading-7 text-white/55">
                Cargo owners, terminals and the public can enter a container
                number and see one word. No reasons, no names, no investigation
                details.
              </p>
              <div className="mt-7 flex items-start gap-3 text-sm text-white/70">
                <LockKeyhole size={18} className="mt-0.5 shrink-0 text-[#f5821f]" />
                Sensitive investigation details remain private.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#211e1f] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                    Container status interface
                  </p>
                  <p className="mt-1 text-sm font-semibold">Public status view</p>
                </div>
                <ShieldCheck className="text-[#f5821f]" size={22} />
              </div>
              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                  Container number
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="font-mono text-sm tracking-[0.14em] text-white/80">
                    ABCU 123456 7
                  </span>
                  <span className="rounded-lg bg-[#f5821f] px-3 py-2 text-[10px] font-bold text-white">
                    CHECK STATUS
                  </span>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "FLAGGED", style: "border-[#f5821f]/40 bg-[#f5821f]/10 text-[#ffad6b]" },
                  { label: "RELEASED", style: "border-[#5ca879]/40 bg-[#5ca879]/10 text-[#8bd4a5]" },
                  { label: "NOT FLAGGED", style: "border-white/15 bg-white/[0.04] text-white/65" },
                ].map((status) => (
                  <div
                    key={status.label}
                    className={`flex min-h-20 items-center justify-center rounded-xl border px-2 text-center text-[10px] font-bold tracking-[0.12em] ${status.style}`}
                  >
                    {status.label}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-[10px] text-white/30">
                Illustrative status states · no sensitive details displayed
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capOutcomes.map((outcome, index) => (
              <div key={outcome} className="flex gap-3 border-t border-white/15 pt-5">
                <Check size={16} className="mt-0.5 shrink-0 text-[#f5821f]" />
                <p className="text-sm leading-6 text-white/65">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="scroll-mt-24 bg-[#f7f5f1] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-end">
            <SectionHeading
              eyebrow="Built for real programmes"
              title="Made for national ports and cargo programmes."
              description="NexusLink and CAP are designed for regulators, port communities and trade programmes that need many parties to work from the same facts."
            />
            <div className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#f5821f]/10 text-[#d96b19]">
                <Anchor size={22} />
              </div>
              <p className="text-sm leading-6 text-[#625c58]">
                One connected ecosystem for the institutions and operators
                responsible for the movement of cargo.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="group relative overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-sm sm:p-10">
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#f5821f]/[0.08] transition group-hover:scale-125" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#f5821f]/10 text-[#d96b19]">
                  <Landmark size={22} />
                </div>
                <h3 className="mt-8 text-2xl font-semibold">Port and cargo regulation</h3>
                <p className="mt-4 max-w-lg leading-7 text-[#77706b]">
                  Give regulators live visibility of cargo events from every
                  line, terminal and agent, and a transparent record when a
                  container is held.
                </p>
              </div>
            </article>
            <article className="group relative overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-sm sm:p-10">
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#f5821f]/[0.08] transition group-hover:scale-125" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#f5821f]/10 text-[#d96b19]">
                  <Globe2 size={22} />
                </div>
                <h3 className="mt-8 text-2xl font-semibold">Trade facilitation</h3>
                <p className="mt-4 max-w-lg leading-7 text-[#77706b]">
                  Shorter waits, fewer disputes and clearer accountability for
                  importers, exporters and the operators who serve them.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-[2rem] bg-[#d96b19] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
              Start a conversation
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
              Build a more connected port and cargo ecosystem.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">
              Talk to Ironlink about NexusLink, CAP and the needs of your
              programme.
            </p>
          </div>
          <a
            href="mailto:info@ironlinkcommunication.com?subject=NexusLink%20and%20CAP%20enquiry"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#242021] px-7 py-4 text-sm font-semibold text-white transition hover:bg-black"
          >
            Contact Ironlink <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#242021] py-12 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <Logo footer />
              <p className="mt-4 max-w-md text-xs leading-6 text-white/45">
                NexusLink and CAP are solutions of Ironlink Communications
                Limited. Product names and descriptions on this page are
                provided for information and may be updated as the solutions
                evolve.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-white/55">
              <a href="#nexuslink" className="transition hover:text-white">NexusLink</a>
              <a href="#cap" className="transition hover:text-white">CAP</a>
              <a href="#programmes" className="transition hover:text-white">Programmes</a>
              <a href="mailto:info@ironlinkcommunication.com" className="transition hover:text-white">Contact</a>
            </div>
          </div>
          <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Ironlink Communications Limited</span>
            <span>Connected infrastructure. Clearer operations.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
