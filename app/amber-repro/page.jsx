import { pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

// AMBER repro page. Copy from the Marketing brief (26 Oct 2026) with Cam's
// 27 Oct promise: "PDF for approval in 24 hours". Never say "plate-ready file"
// and never promise trapping here (trapping is done when the job goes to plates).
// "Free" is allowed on this page ONLY as "first job free" (Cam, 26 Oct 2026).

const amber = {
  email: "amber@flexoafrica.com",
  emailHref: "mailto:amber@flexoafrica.com?subject=AMBER%20first%20job",
  uploadUrl: "https://portal.flexoafrica.com/amber",
  uploadLabel: "portal.flexoafrica.com/amber",
  signupUrl: "https://portal.flexoafrica.com/signup",
  flyer: "/files/Flexo-Africa-AMBER-Repro-Flyer.jpg",
};

export const metadata = {
  ...pageSeo("/amber-repro"),
  title: { absolute: "Flexo Artwork and Repro Service, R499 a Job | AMBER by Flexo Africa" },
  description:
    "Flexo artwork prepared for printers across South Africa at a fixed R499 a job excl VAT. PDF for approval within 24 hours on working days. First job free, one per company.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AMBER Repro",
  serviceType: "Flexographic repro and prepress",
  description:
    "Artwork prepared for flexo by AMBER, our specialist repro AI, and checked by a prepress person. You get a PDF for approval within 24 hours on working days.",
  provider: {
    "@type": "Organization",
    name: site.legalName,
    url: site.url,
    logo: `${site.url}${site.logo}`,
  },
  areaServed: { "@type": "Country", name: "South Africa" },
  offers: {
    "@type": "Offer",
    price: "499",
    priceCurrency: "ZAR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: "499", priceCurrency: "ZAR", valueAddedTaxIncluded: false, unitText: "job" },
    areaServed: { "@type": "Country", name: "South Africa" },
    url: amber.uploadUrl,
    description: "Per job, excl VAT, 2 rounds of changes included. First job free, one per company.",
  },
};

export default function AmberReproPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Price />
      <Inbox />
      <Steps />
      <Needs />
      <Plainly />
      <Faq />
      <FinalCta />
    </>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="bg-surface-subtle border-b border-ink/10">
      <div className="container-x py-16 sm:py-24 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <span className="eyebrow">AMBER repro</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-ink max-w-3xl">
            Artwork in. PDF for approval in 24 hours.
          </h1>
          <p className="mt-4 text-lg text-ink-muted max-w-2xl">
            Flexo Africa in Durban prepares flexo artwork for packaging and label
            printers across South Africa, at a fixed price of R499 a job excl VAT.
            No DTP person needed. You send the artwork and the press details, and
            get a PDF for approval within 24 hours on working days.
          </p>
          <p className="mt-3 text-lg text-ink font-medium max-w-2xl">
            You can use AMBER for the artwork only. You do not have to order your
            plates from us.
          </p>
          <p className="mt-3 text-ink-muted max-w-2xl">
            AMBER, our specialist repro AI, preps your artwork for flexo. A real
            prepress person checks every file before it goes to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={amber.uploadUrl} className="btn-primary">
              Upload your job
            </a>
            <a href={amber.emailHref} className="btn-secondary">
              Email it to AMBER
            </a>
          </div>
          <p className="mt-5 text-sm text-ink">
            <a href={amber.emailHref} className="font-semibold underline underline-offset-2">{amber.email}</a>
            <span className="text-ink-muted"> or </span>
            <a href={amber.uploadUrl} className="font-semibold underline underline-offset-2">{amber.uploadLabel}</a>
          </p>
          <p className="mt-2 text-sm text-ink-muted max-w-xl">
            Send the artwork with all your specs. You need a Flexo Africa portal
            account first, and{" "}
            <a href={amber.signupUrl} className="underline underline-offset-2">signing up</a>{" "}
            takes 2 minutes.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Questions? WhatsApp{" "}
            <a href={site.contact.whatsappLink} className="underline underline-offset-2">{site.contact.whatsapp}</a>
          </p>
        </div>
        <img
          src="/images/amber/amber-logo-512.png"
          alt="AMBER logo"
          width="240"
          className="h-auto w-40 sm:w-56 lg:w-60 rounded-3xl shadow-card justify-self-start lg:justify-self-end"
        />
      </div>
    </section>
  );
}

/* ─── Price ───────────────────────────────────────────────────────────── */

function Price() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="rounded-2xl border border-ink/10 bg-white shadow-card p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-baseline gap-4 flex-wrap">
            <span className="text-6xl sm:text-7xl font-bold tracking-tight text-ink">R499</span>
            <div>
              <p className="text-lg font-semibold text-ink">per job, excl VAT</p>
              <p className="text-ink-muted">2 rounds of changes included</p>
            </div>
          </div>
          <div className="rounded-xl bg-accent text-white px-6 py-4">
            <p className="text-xs uppercase tracking-widest font-semibold text-white/80">Your first job</p>
            <p className="text-2xl font-bold">FREE</p>
            <p className="text-xs text-white/80">One per company</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink-muted">
          For comparison: one DTP salary is about R25,000 a month. That covers about
          50 AMBER jobs at R499, with no leave, sick days or software licences.
        </p>
      </div>
    </section>
  );
}

/* ─── What lands in your inbox ───────────────────────────────────────── */

function Inbox() {
  const items = [
    "Colour separated to your inks",
    "A separation report showing every plate and its coverage",
    "The barcode regenerated and checked",
    "Fonts, fine lines and minimum dots checked",
    "Checked by a person before it goes to you",
    "2 rounds of changes included",
  ];
  return (
    <section className="section bg-surface-subtle">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">What lands in your inbox</span>
          <h2 className="mt-3 text-3xl font-bold text-ink">A PDF for approval, ready to sign off.</h2>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
          <img
            src="/images/amber/amber-what-lands-in-your-inbox.jpg"
            alt="Example of what AMBER sends: the artwork colour separated, one picture per plate with its coverage, a separation report and the barcode regenerated"
            width="1456"
            className="w-full h-auto rounded-2xl shadow-card"
          />
          <ul className="space-y-3">
            {items.map((i) => (
              <li key={i} className="flex items-start gap-3 text-ink">
                <Tick />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─── How it works ────────────────────────────────────────────────────── */

function Steps() {
  const steps = [
    {
      step: "01",
      title: "Send it",
      blurb: `Email the artwork to ${amber.email} or upload it at ${amber.uploadLabel}, with your specs: printer and press, size, plate thickness, cylinder or repeat, and the inks.`,
    },
    {
      step: "02",
      title: "Approve it",
      blurb: "AMBER does the repro, then a person checks it. Your PDF for approval lands within 24 hours. Two rounds of changes are included.",
    },
    {
      step: "03",
      title: "Plates",
      blurb: "Approved? We prep it for press and quote your plates.",
    },
  ];
  return (
    <section className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 text-3xl font-bold text-ink">Three steps, no back and forth.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="rounded-xl border border-ink/10 bg-white p-6 shadow-card">
              <div className="text-sm font-semibold text-accent">{s.step}</div>
              <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{s.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── What we need / quoted first ────────────────────────────────────── */

function Needs() {
  const need = [
    "Artwork as PDF, AI or EPS, with fonts included or outlined",
    "Printer and press, and the size",
    "Plate thickness, cylinder or repeat",
    "The inks you print with. Not sure? Say so and we ask.",
  ];
  const quoted = [
    "Design from scratch and redraws",
    "Heavy retouching",
    "Printed contract proofs",
    "Plates, quoted once you approve",
  ];
  return (
    <section className="section bg-surface-subtle">
      <div className="container-x grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-white p-8 shadow-card border-l-4 border-accent">
          <h3 className="text-lg font-semibold text-ink">What we need from you</h3>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {need.map((n) => (
              <li key={n} className="flex items-start gap-2"><Dot /> {n}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-white p-8 shadow-card border-l-4 border-brand-blue">
          <h3 className="text-lg font-semibold text-ink">Quoted before we start</h3>
          <ul className="mt-5 space-y-2 text-sm text-ink">
            {quoted.map((n) => (
              <li key={n} className="flex items-start gap-2"><Dot /> {n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─── Said plainly ────────────────────────────────────────────────────── */

function Plainly() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <span className="eyebrow">Said plainly</span>
        <ul className="mt-4 space-y-3 text-ink-muted">
          <li>24 hours means working days, from when we have your files and press details. A job complete on Friday at 16:00 is due back on Monday at 16:00.</li>
          <li>One job is one artwork in one size. Each extra flavour or size is its own job.</li>
          <li>Your first job is free, one per company. After that it is R499 a job, excl VAT.</li>
        </ul>
        <p className="mt-6">
          <a href={amber.flyer} download className="font-semibold text-ink underline underline-offset-2">
            Download the one-page flyer
          </a>{" "}
          <span className="text-sm text-ink-muted">(picture, A4)</span>
        </p>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────────── */

function Faq() {
  const faqs = [
    {
      q: "How much does flexo artwork cost per job?",
      a: "R499 excl VAT a job, with 2 rounds of changes. One job is one artwork in one size. Your first job is free, one per company.",
    },
    {
      q: "Which printers is this for?",
      a: "Label, bag, flexible packaging and paper printers who print flexo and have no DTP person, or more work than their DTP person can handle.",
    },
    {
      q: "Who actually does the work?",
      a: "AMBER, our repro AI, prepares the file. A member of our prepress team checks every file before it goes back to you.",
    },
    {
      q: "What counts as a change?",
      a: "A round of changes is one list of corrections sent together. Two rounds are included.",
    },
    {
      q: "Can you make the plates too?",
      a: "Yes. Once you approve the PDF we prep it for press and quote your plates, or order them through portal.flexoafrica.com.",
    },
    {
      q: "I don't know my distortion or plate details.",
      a: "Tell us the printer and press, and we work it out with you.",
    },
  ];
  return (
    <section className="section bg-surface-subtle">
      <div className="container-x max-w-3xl">
        <span className="eyebrow">Questions</span>
        <h2 className="mt-3 text-3xl font-bold text-ink">Common questions, answered.</h2>
        <dl className="mt-8 space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-xl bg-white p-6 shadow-card">
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-2 text-ink-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─── Final call to action ───────────────────────────────────────────── */

function FinalCta() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="rounded-2xl bg-ink text-white p-10 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Send your first job today. It's on us.</h3>
            <p className="mt-2 text-white/80 max-w-xl">
              Email it to {amber.email} or upload it at {amber.uploadLabel}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={amber.uploadUrl} className="btn-primary whitespace-nowrap">Upload your job</a>
            <a href={amber.emailHref} className="btn-secondary whitespace-nowrap">Email it to AMBER</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tick() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-none text-accent" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
    </svg>
  );
}

function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />;
}
