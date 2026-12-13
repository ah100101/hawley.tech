import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://hawley.tech";

  return {
    title: "About - Alex Hawley",
    description:
      "Senior Manager of Partner Solutions Engineering at Vercel. 15+ years building web applications, ultramarathon runner, and world traveler.",
    openGraph: {
      type: "website",
      title: "About - Alex Hawley",
      description:
        "Senior Manager of Partner Solutions Engineering at Vercel. 15+ years building web applications, ultramarathon runner, and world traveler.",
      url: `${baseUrl}/about`,
    },
  };
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] bg-black text-white font-sans">
      <main className="flex-grow flex items-center justify-center w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-12 items-start w-full">
          <div className="md:col-span-1 mb-8 md:mb-0 flex flex-col items-center md:items-start">
            <Image
              src="https://5cjexcwufz95alg5.public.blob.vercel-storage.com/aph/alex-headshot"
              alt="Alex Hawley - Headshot"
              width={250}
              height={250}
              className="rounded-lg object-cover aspect-square border-2 border-white mb-6"
              priority
            />
            {/* Social links under the photo */}
            <div className="flex space-x-4">
              <a
                href="https://github.com/ah100101"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/ahawley37"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://x.com/hawley_tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <svg
                  aria-hidden="true"
                  width={20}
                  height={20}
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1.60022 2H5.80022L8.78759 6.16842L12.4002 2H14.0002L9.5118 7.17895L14.4002 14H10.2002L7.21285 9.83158L3.60022 14H2.00022L6.48864 8.82105L1.60022 2ZM10.8166 12.8L3.93657 3.2H5.18387L12.0639 12.8H10.8166Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="mailto:alex@hawley.tech"
                aria-label="Email"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="md:col-span-2 text-left px-4">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 leading-tight">
              Hi! I'm Alex.
            </h1>
            <div className="space-y-4 text-neutral-300 text-base sm:text-lg leading-relaxed">
              <p>
                I'm a Senior Manager of Partner Solutions Engineering at{" "}
                <Link href="https://vercel.com" className="font-bold">
                  Vercel
                </Link>
                . I collaborate with our partners to build the best experiences
                on the web.
              </p>
              <p>
                Before Vercel, I worked as a Web Developer, Software Quality
                Engineer, Tech Lead, Engineering Manager, and Solutions
                Architect at digital agencies in Chicago. For well over a
                decade, I shipped applications for businesses ranging from local
                moving companies to Fortune 500 enterprises.
              </p>
              <p>
                Shipping is great, but what I value the most is collaborating
                with teams to solve problems - especially when the path isn't
                easy.
              </p>
              <p>
                Similarly, outside of web development, I run long distances and
                have finished more than 35 marathons and ultramarathons. I've
                dabbled in high altitude treks including reaching the summit of
                Mount Kilimanjaro. Closer to home, I constantly walk my high
                energy Boxer/Lab, Kinzie, and take advantage of Chicago's
                superior food scene. I never enjoy ketchup on a hotdog.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
