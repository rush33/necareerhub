/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Button } from "@heroui/button";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

import {
  explainerDescription,
  explainerGrid,
  explainerIndex,
  explainerItem,
  explainerTitle,
  title,
} from "@/components/heroui/primitives";
import CopyEmail from "@/components/public/copy-email/CopyEmail";

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16 px-4">
      {/* Hero Section */}
      <section className="text-left sm:text-center max-w-4xl mx-auto">
        <h1 className={title({ size: "md", className: "mb-6" })}>About</h1>
        <div className="mt-8 prose dark:prose-invert mx-auto">
          <p className="leading-relaxed">
            NE Career Hub is a dedicated job portal for North East India
            aspirants, making government exam notifications, vacancies, and
            eligibility details simple, timely, and accessible. We curate
            verified updates from official government sources and deliver them
            in a clean interface, with optional email alerts so you never miss
            deadlines or opportunities.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full">
        <div className="max-w-5xl mx-auto">
          <h2
            className={title({
              size: "sm",
              className: "text-left sm:text-center mb-12",
            })}
          >
            How It Works
          </h2>
          <div className={explainerGrid()}>
            <div className={explainerItem()}>
              <div className={explainerIndex()}>1</div>
              <div>
                <p className={explainerTitle()}>Official Sources Only</p>
                <p className={explainerDescription()}>
                  Every listing comes directly from government and PSU
                  notifications — not secondhand reports or aggregated feeds.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>2</div>
              <div>
                <p className={explainerTitle()}>Reviewed Before Publishing</p>
                <p className={explainerDescription()}>
                  Listings are checked for accuracy and categorized by state,
                  post type, and eligibility before going live.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>3</div>
              <div>
                <p className={explainerTitle()}>
                  Updated as Notifications Drop
                </p>
                <p className={explainerDescription()}>
                  New openings are added as soon as the official notice is out,
                  so you're not checking a stale list.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder / Our Story */}
      <section className="max-w-3xl mx-auto">
        <h2
          className={title({
            size: "sm",
            className: "text-left sm:text-center mb-10",
          })}
        >
          Founder Story
        </h2>

        <div className="flex flex-col sm:flex-row items-start gap-8">
          {/* Photo */}
          <div className="mt-6 md:mt-4 flex-shrink-0 mx-auto sm:mx-0">
            <img
              alt="Rushad Ahmed — Founder, NE Career Hub"
              height={120}
              src="https://assets.necareerhub.in/rush.jpg"
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                width: 120,
                height: 120,
              }}
              width={120}
            />
          </div>

          {/* Story */}
          <div className="md:mt-6 prose dark:prose-invert max-w-none text-left">
            <p>
              I&apos;m{" "}
              <Link
                className="font-semibold no-underline"
                href="YOUR_LINKEDIN_URL"
                rel="noopener noreferrer"
                target="_blank"
              >
                Rushad Ahmed
              </Link>
              , a developer from Assam. I started NE Career Hub in early 2026 —
              because all other sites have bad design, full of ads and
              information not presented properly.
            </p>
            <p>
              I built something focused specifically on this region, designed to
              work well on a phone, with filters that actually matter here —
              state, category, qualification. Over 4,000 people have signed up
              since, which I&apos;m genuinely grateful for.
            </p>
            <p>
              Personalised job matching is something I&apos;ve worked really
              hard on — so instead of browsing through every listing, you get
              jobs that fit your qualifications and preferences directly, saving
              your precious time so you can focus on preparing for the exam
              instead.
            </p>
          </div>
        </div>
      </section>

      {/* Work With Me */}
      <section className="max-w-3xl mx-auto text-left sm:text-center">
        <h2 className={title({ size: "sm", className: "mb-8" })}>
          Work With Me
        </h2>
        <div className="mt-4 prose max-w-none dark:prose-invert mx-auto">
          <p>
            I do freelance web development — Next.js, Supabase, full-stack
            product work. If you have something to build, reach out:
          </p>
          <p>
            <CopyEmail />
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="flex flex-col text-left sm:text-center max-w-2xl mx-auto space-y-6">
        <h3 className={title({ size: "sm", className: "text-3xl" })}>
          Never miss a deadline
        </h3>
        <Button
          as="a"
          className="self-start sm:self-center"
          endContent={<ArrowRightIcon className="h-3 w-3" />}
          href="/login"
          size="lg"
          variant="flat"
        >
          Sign up for job alerts
        </Button>
      </section>
    </div>
  );
}
