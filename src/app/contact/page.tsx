import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Building2,
  Mail,
  MessageSquareText,
  Network,
} from "lucide-react";

import SiteHeader from "@/components/site-header";

const email = "info@ironlinkcommunication.com";

const topics = [
  "Technology and infrastructure projects",
  "NexusLink and CAP solutions",
  "Government and institutional programmes",
  "Business partnerships",
  "General enquiries",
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

export default function ContactPage() {
  const emailSubject = encodeURIComponent("Enquiry for Ironlink Communications");
  const emailBody = encodeURIComponent(
    "Hello Ironlink Communications,\n\nI would like to discuss:\n\nOrganisation:\nProject or enquiry:\nBrief description:\n\nKind regards,"
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5F1] text-[#242021]">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#242021] text-white">
        <div className="absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[#F5821F]/15 blur-3xl" />
        <div className="absolute inset-0 -z-10 opacity-[0.10] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:58px_58px]" />
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <Eyebrow>Contact Ironlink Communications</Eyebrow>
          <h1 className="max-w-4xl text-[clamp(3.2rem,7vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.07em]">
            Let’s talk about
            <span className="mt-2 block text-[#F5821F]">what we can build together.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">
            Whether you are exploring a technology project, looking for a
            delivery partner or interested in one of our solutions, we welcome
            a conversation.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-24 lg:px-10">
          <div>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
              Start with a clear conversation.
            </h2>
            <p className="mt-5 leading-7 text-[#716A65]">
              Send us an email with a brief description of your organisation,
              project or enquiry. Include the outcome you are looking for and
              any useful background. Our team can then direct the conversation
              to the right place.
            </p>

            <div className="mt-9 rounded-2xl border border-black/10 bg-[#F7F5F1] p-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F5821F]/10 text-[#F5821F]">
                <Mail size={22} />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A918A]">Email</p>
              <a href={`mailto:${email}`} className="mt-2 inline-flex items-center gap-2 break-all text-lg font-semibold transition hover:text-[#F5821F]">
                {email} <ArrowUpRight size={17} />
              </a>
              <p className="mt-3 text-sm leading-6 text-[#77706B]">
                For project discussions, partnerships and general enquiries.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-black/[0.07] p-5">
              <MessageSquareText size={19} className="mt-0.5 shrink-0 text-[#F5821F]" />
              <p className="text-sm leading-6 text-[#716A65]">
                Prefer to write directly? Use the email link and your email
                application will open with a new message addressed to Ironlink.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#242021] p-7 text-white sm:p-10">
            <Eyebrow>How can we help?</Eyebrow>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Choose the conversation that best describes your enquiry.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/55">
              Include one of these topics in your email subject so we can
              understand your enquiry at a glance.
            </p>
            <div className="mt-8 space-y-3">
              {topics.map((topic, index) => (
                <div key={topic} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.045] px-4 py-4">
                  <span className="text-xs font-bold tracking-widest text-[#F5821F]">0{index + 1}</span>
                  <span className="text-sm font-medium text-white/80">{topic}</span>
                </div>
              ))}
            </div>
            <a
              href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F5821F] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#242021]"
            >
              Compose an email <ArrowUpRight size={17} />
            </a>
            <p className="mt-4 text-center text-[11px] leading-5 text-white/35">
              This link opens your email application. No information is
              submitted or stored on this website.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F1] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Eyebrow>Explore Ironlink</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
            Find out more about our company and solutions.
          </h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            <Link href="/about" className="group flex items-center justify-between gap-5 rounded-2xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:border-[#F5821F]/50 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F5821F]/10 text-[#F5821F]"><Building2 size={21} /></div>
                <div>
                  <h3 className="font-semibold">About Ironlink</h3>
                  <p className="mt-1 text-sm text-[#77706B]">Our company, mission and approach</p>
                </div>
              </div>
              <ArrowUpRight className="shrink-0 text-[#9A918A] transition group-hover:text-[#F5821F]" />
            </Link>
            <Link href="/nexuslink-cap" className="group flex items-center justify-between gap-5 rounded-2xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:border-[#F5821F]/50 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F5821F]/10 text-[#F5821F]"><Network size={21} /></div>
                <div>
                  <h3 className="font-semibold">NexusLink and CAP</h3>
                  <p className="mt-1 text-sm text-[#77706B]">Explore our port and cargo solutions</p>
                </div>
              </div>
              <ArrowUpRight className="shrink-0 text-[#9A918A] transition group-hover:text-[#F5821F]" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
