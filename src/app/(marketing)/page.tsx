import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

const tools = [
  {
    title: "Smart Menu Display",
    description:
      "Design, print, and sync cloud-based menus across every sales channel.",
  },
  {
    title: "Employee Management & Training",
    description:
      "Automate HR tasks — issue disciplinary actions, schedule training, and track LCB compliance.",
  },
  {
    title: "Compliance Assistant (LCB Chatbot)",
    description:
      "Get instant answers from state regulations and auto-generate required reports.",
  },
  {
    title: "PhoneBot Automation",
    description:
      "Never miss a call again with AI voice flows that sync to your CRM and POS.",
  },
  {
    title: "Chatbot Assistant",
    description:
      "Smart, customer-facing chatbot for in-store and online support.",
  },
  {
    title: "Vendor Management Hub",
    description:
      "Track orders, deliveries, samples, and payments in one place.",
  },
  {
    title: "Loyalty & Rewards Manager",
    description:
      "Build branded loyalty pages, manage SMS campaigns, and personalize offers.",
  },
  {
    title: "Inventory Control System",
    description:
      "Forecast inventory needs and sync stock levels across every channel.",
  },
  {
    title: "Floor Plan & Case Layout Designer",
    description:
      "Plan store displays with drag-and-drop layouts optimized for sales.",
  },
  {
    title: "Security & Automation AI",
    description:
      "Monitor access points, integrate cameras, and trigger alerts automatically.",
  },
  {
    title: "Compliance Calendar",
    description:
      "Never miss a deadline. Automate reminders for audits, renewals, and filings.",
  },
  {
    title: "Website + CRM Integration",
    description:
      "Connect your website, CRM, and vendors with seamless workflows.",
  },
];

const whyItems = [
  {
    title: "Built for Washington State 502 Compliance",
    description: "Every feature is designed with LCB regulations in mind.",
  },
  {
    title: "Cloud-Based and Mobile-Ready",
    description: "Access your business data anywhere, anytime.",
  },
  {
    title: "Integrates with Major POS Systems",
    description: "Works seamlessly with Treez, Dutchie, POSaBIT, and more.",
  },
  {
    title: "Custom Branding Available",
    description: "We tailor every tool to your colors, voice, and experience.",
  },
  {
    title: "Launch in Under 7 Days",
    description: "Get up and running quickly with expert onboarding.",
  },
  {
    title: "Proven Results",
    description: "Join dispensaries already saving time and money every month.",
  },
];

const footerColumns = [
  {
    heading: "Products",
    links: [
      { label: "Smart Menu Display", href: "#tools" },
      { label: "Employee Management", href: "#tools" },
      { label: "PhoneBot Automation", href: "#tools" },
      { label: "View All Tools", href: "#tools" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Company Info", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
  {
    heading: "Get in Touch",
    links: [
      { label: "hello@cannacraft.ai", href: "mailto:hello@cannacraft.ai" },
      { label: "Request Demo", href: "/demo" },
      { label: "Contact Sales", href: "mailto:sales@cannacraft.ai" },
    ],
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="section-spacing">
        <Container className="flex flex-col items-center text-center">
          <Badge>AI-Powered Cannabis Business Automation</Badge>
          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
            CannaCraft.AI
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 md:text-xl">
            AI Automation for Dispensaries &amp; Growers. Streamline operations,
            stay compliant, and delight customers with our unified automation
            suite.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#tools">Explore CannaTools</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/demo">Get a Demo</Link>
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-4 text-sm text-emerald-700">
            <span className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              Smart
            </span>
            <span className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              Compliant
            </span>
            <span className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              Effortless
            </span>
          </div>
        </Container>
      </header>

      <main className="flex-1">
        <section id="tools" className="section-spacing">
          <Container>
            <SectionTitle
              eyebrow="Choose Your CannaTools"
              title="Powerful automation tools designed specifically for cannabis businesses"
              description="Pick the modules that fit your workflow — from staff management to customer experience automation."
            />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tools.map((tool) => (
                <Card key={tool.title} className="h-full text-left">
                  <CardTitle>{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-spacing bg-white/80">
          <Container>
            <SectionTitle
              eyebrow="Why CannaCraft.AI?"
              title="The complete automation platform built for cannabis"
              description="Purpose-built features that keep your dispensary agile, compliant, and customer-loved."
            />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {whyItems.map((item) => (
                <Card key={item.title} className="h-full text-left">
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-spacing">
          <Container className="rounded-3xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-8 py-16 text-center text-white shadow-card">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-emerald-50">
              Transform your cannabis business with AI automation. Schedule a
              personalized demo and see how CannaCraft.AI can streamline your
              operations.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-white text-emerald-600 hover:bg-emerald-50"
              >
                <Link href="/demo">Schedule Your Demo</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/60 text-white hover:bg-emerald-500"
              >
                <Link href="mailto:sales@cannacraft.ai">
                  Contact Sales Team
                </Link>
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-emerald-100/80 bg-white py-14">
        <Container className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="text-2xl font-bold text-emerald-600">
              CannaCraft.AI
            </Link>
            <p className="mt-4 max-w-sm text-sm text-slate-600">
              AI Automation for Dispensaries &amp; Growers. Smart, compliant,
              effortless solutions tailored to cannabis operators.
            </p>
            <p className="mt-6 text-xs text-slate-500">
              Powered by AutoStream LLC
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                {column.heading}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-emerald-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
        <Container className="mt-10 border-t border-emerald-100 pt-6 text-sm text-slate-500">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p>
              © {new Date().getFullYear()} CannaCraft.AI by AutoStream LLC. All
              rights reserved.
            </p>
            <div className="flex gap-4 text-emerald-600">
              <Link
                href="/demo"
                className="transition-colors hover:text-emerald-500"
              >
                Request Demo
              </Link>
              <Link
                href="mailto:hello@cannacraft.ai"
                className="transition-colors hover:text-emerald-500"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
