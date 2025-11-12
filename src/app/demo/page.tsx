import Link from "next/link";
import { Metadata } from "next";
import { Suspense } from "react";
import { DemoForm } from "./sections/demo-form";

export const metadata: Metadata = {
  title: "Request a Demo | CannaCraft.AI",
  description: "Book a personalized walkthrough of the CannaCraft.AI automation platform.",
};

export default function DemoPage() {
  return (
    <main className="section-spacing">
      <div className="container max-w-4xl">
        <Link href="/" className="mb-6 inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-500">
          &larr; Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Request a Demo</h1>
        <p className="mt-3 text-base text-slate-600">
          Fill out the form below and we&apos;ll get in touch with you shortly.
        </p>
        <Suspense fallback={<div className="mt-10 text-slate-500">Loading form...</div>}>
          <DemoForm />
        </Suspense>
      </div>
    </main>
  );
}
