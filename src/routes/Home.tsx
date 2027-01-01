import { Link } from "react-router-dom";
import { ArrowRight, Braces, Regex, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tools } from "@/lib/tools";
import FaqList from "../components/FaqList";
import HeroDemo from "../components/HeroDemo";
import PageMeta from "../components/PageMeta";

const featuredGuides = [
  {
    title: "JSON Formatting Guide",
    desc: "Learn how to format, validate, and share JSON without breaking structure or losing readability.",
    link: "/guides/json-formatting",
    icon: Braces,
  },
  {
    title: "Regex Testing Guide",
    desc: "Understand flags, match groups, and debugging patterns with practical examples.",
    link: "/guides/regex-testing",
    icon: Regex,
  },
  {
    title: "cURL to Fetch Guide",
    desc: "See how to convert request examples into code you can paste into your app immediately.",
    link: "/guides/curl-to-fetch",
    icon: Terminal,
  },
];

const reasons = [
  {
    title: "Everything runs in your browser",
    text: "Your input never leaves your device: no uploads, no accounts, no waiting on a server.",
  },
  {
    title: "Built around real tasks",
    text: "Each tool solves one common job (format, decode, test, convert) so you get in and out fast.",
  },
  {
    title: "Guides when you need them",
    text: "Step-by-step tutorials and examples walk you through each tool and its common edge cases.",
  },
];

const faqs = [
  {
    q: "Is DevBox free?",
    a: "Yes. The core tools are free to use and run directly in the browser.",
  },
  {
    q: "Does DevBox store my input?",
    a: "No. Everything you paste is processed locally in your browser and never uploaded to a server.",
  },
  {
    q: "Do the guides cost anything?",
    a: "No. The guides are free and walk you through each tool with practical, copy-paste examples.",
  },
  {
    q: "What should I use first?",
    a: "Start with JSON Formatter, Regex Tester, or cURL Converter. They cover the most common everyday tasks.",
  },
];

export default function Home() {
  return (
    <>
      <PageMeta
        title="DevBox - Online Developer Tools and Guides"
        description="DevBox is a free developer toolbox with utilities, step-by-step guides, and browser-based workflows for JSON, regex, cURL, SVG, Base64, and more."
        canonicalPath="/"
        image="https://devbox-gamma.vercel.app/preview.png"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "DevBox",
          url: "https://devbox-gamma.vercel.app/",
          description:
            "A free online developer toolbox with browser-based utilities and practical developer guides.",
          publisher: {
            "@type": "Organization",
            name: "DevBox",
          },
        }}
      />

      <section className="grid grid-cols-1 items-center gap-10 pt-2 pb-16 md:pt-8 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <h1 className="max-w-[8.5em] text-[min(2.5rem,13vw)] leading-[1.08] font-semibold tracking-[-0.035em] sm:max-w-[10.3em] sm:text-5xl xl:text-[3.5rem]">
            Everyday developer tools that stay in your browser
          </h1>
          <p className="mt-5 max-w-[33.6em] text-lg leading-relaxed text-muted-foreground">
            Format JSON, inspect JWTs, test regex, and convert API examples in seconds. Everything you paste stays on
            your device: nothing is uploaded or stored on a server.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/workspace/json-formatter">
                Open the tools
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/guides">Read the guides</Link>
            </Button>
          </div>
        </div>
        <HeroDemo />
      </section>

      <section aria-labelledby="tools-heading">
        <SectionHeading
          id="tools-heading"
          title="Eight tools, ready when you are"
          text="Fast, no-signup utilities for the tasks developers repeat every day."
        />
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(({ name, desc, path, icon: Icon }) => (
            <li key={path} className="bg-card">
              <Link
                to={path}
                className="group flex h-full gap-4 p-5 -outline-offset-2 transition-colors hover:bg-accent/60 sm:flex-col sm:gap-0 sm:p-6"
              >
                <Icon className="mt-0.5 size-5 shrink-0 text-brand sm:mt-0" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="font-semibold transition-colors group-hover:text-brand sm:mt-8">{name}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-heading" className="mt-20 md:mt-28">
        <SectionHeading id="why-heading" title="Fast, private, and built for real developer work" />
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-t pt-5">
              <h3 className="font-semibold">{reason.title}</h3>
              <p className="mt-2 max-w-[28.4em] leading-relaxed text-muted-foreground">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="mt-20 md:mt-28">
        <SectionHeading
          id="guides-heading"
          title="Learn the workflow behind each tool"
          text="Step-by-step walkthroughs for formatting JSON, testing regex, and converting cURL requests, with copy-paste examples."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {featuredGuides.map(({ title, desc, link, icon: Icon }) => (
            <li key={link}>
              <Link
                to={link}
                className="group block h-full rounded-lg border bg-card p-6 transition-colors hover:border-input hover:bg-accent/60"
              >
                <Icon className="size-5 text-brand" aria-hidden="true" />
                <h3 className="mt-5 font-semibold transition-colors group-hover:text-brand">{title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{desc}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/guides">
            All 18 guides
            <ArrowRight />
          </Link>
        </Button>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="mt-20 grid gap-6 md:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16"
      >
        <h2 id="faq-heading" className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
          Frequently asked questions
        </h2>
        <FaqList items={faqs} />
      </section>
    </>
  );
}

function SectionHeading({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="mb-8">
      <h2 id={id} className="max-w-[18.1em] text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
        {title}
      </h2>
      {text && <p className="mt-2.5 max-w-[38.8em] text-muted-foreground">{text}</p>}
    </div>
  );
}
