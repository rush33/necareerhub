<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of your project. PostHog was already partially set up with a `PostHogProvider`, `PostHogAuthSync` (user identification + auth events), and `PostHogPageView` (pageview tracking with UTM params). This integration extends that foundation by adding 8 business-critical events across 7 files, covering the full user journey from hero CTA to onboarding completion, job discovery, and job engagement.

Additionally:
- Set `NEXT_PUBLIC_POSTHOG_UI_HOST=https://eu.posthog.com` in `.env.local` (was missing)
- Added the `/ingest/array/:path*` reverse proxy rewrite to `next.config.js` (required alongside `/static/*`)

## Events instrumented

| Event | Description | File |
|---|---|---|
| `job_saved` | User successfully saves a job | `components/public/jobs/saveJobUi.tsx` |
| `job_unsaved` | User successfully removes a saved job | `components/public/jobs/saveJobUi.tsx` |
| `job_apply_clicked` | User clicks Apply (logged-in opens link; guest sees gate modal) — includes `is_logged_in` and `url_count` properties | `components/public/jobs/ApplyButton.tsx` |
| `jobs_searched` | User submits a valid search query — includes `query` property | `components/public/jobs/JobsSearchbar.tsx` |
| `onboarding_profile_submitted` | User completes the profile step of onboarding — includes `state` property | `app/onboarding/profile/ProfilePage.tsx` |
| `onboarding_completed` | User finishes onboarding by saving job preferences — includes `categories` and `category_count` | `app/onboarding/preferences/PreferencesPage.tsx` |
| `hero_signup_cta_clicked` | Guest clicks "Sign up to enable alerts" in the hero section | `components/public/hero/HeroAuthClient.tsx` |
| `jobs_filter_cleared` | User resets all active job filters | `components/public/filters/JobsFilters.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard**: [Analytics basics](https://eu.posthog.com/project/153739/dashboard/655861)
- **Onboarding Conversion Funnel** — hero CTA → sign in → profile → preferences: [fTBUE3In](https://eu.posthog.com/project/153739/insights/fTBUE3In)
- **Job Saves & Unsaves Over Time** — daily trend of save/unsave actions: [gLupMHW2](https://eu.posthog.com/project/153739/insights/gLupMHW2)
- **Apply Button Clicks — Logged In vs Guest** — apply intent broken down by auth state: [Wdp3cib0](https://eu.posthog.com/project/153739/insights/Wdp3cib0)
- **Job Searches Over Time** — daily search volume: [iQ1V3RkM](https://eu.posthog.com/project/153739/insights/iQ1V3RkM)
- **User Engagement — Key Actions** — daily unique users saving, applying, and searching: [fzuZxeFi](https://eu.posthog.com/project/153739/insights/fzuZxeFi)

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
