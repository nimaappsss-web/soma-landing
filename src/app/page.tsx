import { TrackedCTA } from "@/components/TrackedCTA";
import { ScrollTracker } from "@/components/ScrollTracker";
import { Navbar } from "@/features/landing/components/Navbar";
import { HeroImages } from "@/features/landing/components/HeroImages";
import { HeroBackground } from "@/features/landing/components/HeroBackground";
import { SecondSection } from "@/features/landing/components/SecondSection";
import { ThirdSection } from "@/features/landing/components/ThirdSection";
import { FourthSection } from "@/features/landing/components/FourthSection";
import { FifthSection } from "@/features/landing/components/FifthSection";
import { SixthSection } from "@/features/landing/components/SixthSection";
import { SeventhSection } from "@/features/landing/components/SeventhSection";
import { Footer } from "@/features/landing/components/Footer";

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is SOMA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SOMA (also known as Checksoma, at checksoma.com) is a free, offline-first school management app that brings attendance, results, fees, and announcements into one place. It works with or without internet. Everything saves on your device and syncs when you reconnect.",
      },
    },
    {
      "@type": "Question",
      name: "Does SOMA really work offline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every feature works without internet, including attendance, results, fees and lesson notes. Data saves locally on your device and syncs automatically in the background when you reconnect. No data is ever lost.",
      },
    },
    {
      "@type": "Question",
      name: "Is SOMA a free school management app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SOMA is free for schools with 50 students or fewer. Larger schools pay a simple per-student fee per term, with no upfront cost and no long-term contract.",
      },
    },
    {
      "@type": "Question",
      name: "Who is SOMA for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SOMA is built for school principals and administrators, teachers, and parents. Principals get a full overview of attendance, results, and fees. Teachers mark attendance and record scores. Parents follow their child's progress and get notified about attendance.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd).replace(/</g, "\\u003c") }}
      />
      <ScrollTracker />
      <div id="home" className="h-screen h-screen-adaptive min-h-[700px] p-[10px]">
        <div className="relative h-full min-h-[680px] bg-soma-black rounded-[30px] overflow-hidden flex flex-col">
          <HeroBackground />
          <Navbar />

          <main className="relative z-10 w-full max-w-[1294px] mx-auto flex flex-col items-center px-6 pt-16 md:pt-20 flex-1">
            <h1 className="text-[32px] sm:text-[44px] md:text-[60px] lg:text-[80px] font-bold text-white text-center leading-[1.05] tracking-tight">
              Your school&apos;s work,
            </h1>
            <p className="text-[32px] sm:text-[44px] md:text-[60px] lg:text-[80px] font-hand font-bold text-soma-blue text-center leading-[1.1] italic mt-3 md:mt-4">
              all in one place.
            </p>

            <p className="max-w-[520px] mx-auto text-center text-white/60 text-[15px] md:text-[18px] mt-8 md:mt-10 leading-[1.7] bg-soma-black md:bg-transparent rounded-[16px] px-4 py-3 md:p-0 relative z-10">
              Attendance, results, fees, and announcements: everything your
              school needs, working offline and online. Install as an app on any
              phone or laptop, sync across devices. Free for schools under 50 students.
            </p>
            <p className="mt-4 text-[12px] md:text-[13px] text-white/40 text-center bg-soma-black md:bg-transparent rounded-[16px] px-4 py-3 md:p-0 relative z-10">
              SOMA, also known as Checksoma (checksoma.com), is a free edu tech app
              built for Nigerian schools and schools worldwide.
            </p>

            <div className="flex items-center justify-center gap-3 md:gap-4 mt-12 md:mt-16">
              <TrackedCTA
                href="mailto:support@checksoma.com?subject=Sales%20enquiry"
                section="hero"
                buttonName="Contact Sales"
                className="px-6 md:px-8 py-3 md:py-3.5 text-[12px] md:text-[13px] font-medium text-soma-black bg-white rounded-full hover:bg-white/90 transition-colors"
              >
                Contact Sales
              </TrackedCTA>
              <TrackedCTA
                href="https://app.checksoma.com"
                section="hero"
                buttonName="Explore SOMA"
                className="px-6 md:px-8 py-3 md:py-3.5 text-[12px] md:text-[13px] font-medium text-white bg-soma-blue rounded-full hover:bg-soma-blue/90 transition-colors"
              >
                Explore SOMA
              </TrackedCTA>
            </div>
          </main>

          <HeroImages />
        </div>
      </div>
      <div className="px-[10px]">
        <SecondSection />
        <ThirdSection />
        <FourthSection />
        <FifthSection />
        <SixthSection />
        <SeventhSection />
        <Footer />
      </div>
    </>
  );
}
