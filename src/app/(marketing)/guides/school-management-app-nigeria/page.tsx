import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "@/lib/site";

const pagePath = "/guides/school-management-app-nigeria";
const title = "School Management App in Nigeria: The Complete Guide for Schools";

export const metadata: Metadata = {
  title,
  description:
    "Looking for a school management app in Nigeria? Learn what to look for, why offline access matters, and how SOMA helps Nigerian schools manage attendance, results, fees and communication in one free app.",
  keywords: [
    "school management app Nigeria",
    "school management app in Nigeria",
    "school management software Nigeria",
    "free school management app Nigeria",
    "Nigeria school management system",
    "offline school management app Nigeria",
    "school attendance app Nigeria",
  ],
  alternates: {
    canonical: `${siteUrl}${pagePath}`,
    languages: {
      "en-NG": `${siteUrl}${pagePath}`,
      "x-default": `${siteUrl}${pagePath}`,
    },
  },
  openGraph: {
    type: "article",
    locale: "en_NG",
    url: `${siteUrl}${pagePath}`,
    siteName: "Soma",
    title,
    description:
      "A practical guide to choosing a school management app in Nigeria: what it should do, why offline matters, and how to roll it out without disrupting your school.",
    images: [
      {
        url: "/somaBg.png",
        width: 1200,
        height: 630,
        alt: "School management app in Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "What Nigerian schools should look for in a school management app, and how SOMA handles attendance, results and fees offline.",
    images: ["/somaBg.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description:
    "A practical guide to choosing and using a school management app in Nigeria, with a focus on attendance, results, fees and offline access.",
  author: { "@type": "Organization", name: "Soma", url: siteUrl },
  publisher: {
    "@type": "Organization",
    name: "Soma",
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
  },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: `${siteUrl}${pagePath}`,
  about: [
    { "@type": "Thing", name: "School management app Nigeria" },
    { "@type": "Thing", name: "School management software Nigeria" },
    { "@type": "Thing", name: "Offline school management app" },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
    {
      "@type": "ListItem",
      position: 3,
      name: "School Management App in Nigeria",
      item: `${siteUrl}${pagePath}`,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best school management app in Nigeria?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The best school management app for a Nigerian school is one that handles attendance, results, fees and parent communication in one place, works without reliable internet, and is simple enough for teachers to use on day one. SOMA is built around those needs and is free for schools with 50 students or fewer.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free school management app for Nigerian schools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. SOMA is free for schools with 50 students or fewer. Larger schools pay a simple per-student fee per term, with no setup fee and no long-term contract.",
      },
    },
    {
      "@type": "Question",
      name: "Can a school management app in Nigeria work offline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Offline-first apps like SOMA save attendance, results, fees and lesson notes on the device and sync automatically when a connection is available. This keeps school work moving through network outages.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to set up a school management app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With a guided setup wizard and bulk import for existing student and staff records, most schools can be fully set up in a single session, without lengthy training.",
      },
    },
  ],
};

export default function SchoolManagementAppNigeriaGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <article className="max-w-[780px] mx-auto">
        <Link href="/guides" className="text-[14px] font-medium text-soma-blue hover:underline">
          ← All guides
        </Link>

        <p className="text-[12px] md:text-[13px] font-semibold text-soma-blue tracking-widest uppercase mt-8 mb-4">
          School management in Nigeria
        </p>

        <h1 className="text-[32px] sm:text-[40px] md:text-[52px] font-semibold leading-[1.08] tracking-tight text-soma-black">
          School Management App in Nigeria: The Complete Guide for Schools
        </h1>

        <p className="text-[14px] text-gray-4 mt-4">December 16, 2026 | 7 min read</p>

        <p className="text-[17px] md:text-[19px] text-soma-black leading-[1.7] mt-8">
          A school management app in Nigeria should make life easier for principals,
          teachers, bursars and parents. It should bring attendance, results, fees and
          communication into one place, and it should keep working when the internet
          does not. This guide explains what to look for and how to roll it out smoothly.
        </p>

        <div className="mt-10 text-gray-4 leading-[1.8] space-y-6 text-[16px] md:text-[17px]">
          <h2 className="text-[22px] md:text-[26px] font-semibold text-soma-black mt-2">
            What a school management app should do
          </h2>
          <p>
            A school management app is more than a digital address book. It becomes the
            operating system of the school: the place where student records, daily
            attendance, assessment scores, fee records and parent updates live together.
            When those records are connected, staff stop copying data between registers,
            spreadsheets and WhatsApp groups.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Student and staff records:</strong> add students in bulk, organise classes and give each staff member the right access.</li>
            <li><strong>Attendance:</strong> mark the whole class quickly, then correct the few exceptions.</li>
            <li><strong>Results:</strong> record CA and exam scores that roll up into report cards.</li>
            <li><strong>Fees:</strong> build fee structures, generate invoices and track who has paid.</li>
            <li><strong>Communication:</strong> send announcements to staff and parents without long email threads.</li>
          </ul>

          <h2 className="text-[22px] md:text-[26px] font-semibold text-soma-black mt-10">
            Why offline access matters for Nigerian schools
          </h2>
          <p>
            In many schools, the network is reliable one minute and unavailable the next.
            A cloud-only app stops working at the exact moment a teacher needs to mark
            attendance or record a test score. An offline-first school management app saves
            every change on the phone or laptop first, then syncs when a connection returns.
          </p>
          <p>
            If your school has ever lost a term&apos;s records to a failed upload, or spent an
            afternoon re-entering scores after a network drop, offline access is not a nice
            extra. It is the feature that keeps the school running.
          </p>

          <h2 className="text-[22px] md:text-[26px] font-semibold text-soma-black mt-10">
            What to check before choosing one
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Does it work without internet, and do changes sync automatically?</li>
            <li>Can teachers use it on day one, or does it need weeks of training?</li>
            <li>Can you import existing student and staff records?</li>
            <li>Does it handle the Nigerian school term, CA and exam workflow?</li>
            <li>Is the pricing clear, with no setup fee or long-term contract?</li>
          </ol>

          <h2 className="text-[22px] md:text-[26px] font-semibold text-soma-black mt-10">
            How SOMA fits
          </h2>
          <p>
            SOMA is a free, offline-first school management app built for Nigerian schools.
            Attendance, results, fees, announcements, timetables and lesson notes all live in
            one place. Install it on any phone or laptop, work with or without internet, and
            every change syncs across the devices your team signs in on. It is free for
            schools with 50 students or fewer.
          </p>
          <p>
            See the full{" "}
            <Link href="/features" className="text-soma-blue hover:underline font-medium">
              school management app features
            </Link>
            , compare{" "}
            <Link href="/pricing" className="text-soma-blue hover:underline font-medium">
              pricing
            </Link>
            , or read our guide to{" "}
            <Link href="/guides/offline-school-management-app-nigeria" className="text-soma-blue hover:underline font-medium">
              how offline school management works
            </Link>.
          </p>

          <h2 className="text-[22px] md:text-[26px] font-semibold text-soma-black mt-10">
            Frequently asked questions
          </h2>
          <h3 className="text-[18px] font-semibold text-soma-black mt-6">
            What is the best school management app in Nigeria?
          </h3>
          <p>
            The best school management app for a Nigerian school is one that handles
            attendance, results, fees and parent communication in one place, works without
            reliable internet, and is simple enough for teachers to use on day one. SOMA is
            built around those needs and is free for schools with 50 students or fewer.
          </p>
          <h3 className="text-[18px] font-semibold text-soma-black mt-6">
            Is there a free school management app for Nigerian schools?
          </h3>
          <p>
            Yes. SOMA is free for schools with 50 students or fewer. Larger schools pay a
            simple per-student fee per term, with no setup fee and no long-term contract.
          </p>
          <h3 className="text-[18px] font-semibold text-soma-black mt-6">
            Can a school management app in Nigeria work offline?
          </h3>
          <p>
            Yes. Offline-first apps like SOMA save attendance, results, fees and lesson notes
            on the device and sync automatically when a connection is available. This keeps
            school work moving through network outages.
          </p>

          <div className="bg-soma-black rounded-[24px] p-8 text-center mt-12">
            <h2 className="text-[24px] md:text-[30px] font-semibold leading-tight text-white">
              Ready to try a school management app built for Nigeria?
            </h2>
            <p className="text-white/70 mt-4 text-[15px] md:text-[16px]">
              Start free for up to 50 students, or contact sales for larger schools.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link
                href="https://app.checksoma.com/onboarding"
                className="px-6 py-3 text-[14px] font-medium text-soma-black bg-white rounded-full hover:bg-white/90 transition-colors"
              >
                Get started free
              </Link>
              <Link
                href="mailto:support@checksoma.com?subject=School%20management%20app%20enquiry"
                className="px-6 py-3 text-[14px] font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors"
              >
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
