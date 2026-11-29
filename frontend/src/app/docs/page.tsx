import type { Metadata } from "next";
import Link from "next/link";
import {
  IconArrowRight,
  IconBook,
  IconKey,
  IconHeartbeat,
  IconListCheck,
  IconRocket,
} from "@tabler/icons-react";

export const metadata: Metadata = {
  title: "User Guide — Curavex",
  description:
    "Curavex user guide: what the platform does, how to score patients, manage API keys, and understand plans, quotas, and rate limits.",
  alternates: { canonical: "https://curavex.pages.dev/docs" },
};

const SECTIONS = [
  { id: "overview", label: "What is Curavex" },
  { id: "getting-started", label: "Getting started" },
  { id: "scoring", label: "Scoring patients" },
  { id: "api-keys", label: "API keys" },
  { id: "plans", label: "Plans & quotas" },
];

const INPUT_FIELDS = [
  {
    field: "Age",
    type: "Number",
    accepted: "1 – 120",
    cohort: "18 – 79",
    note: "Years at baseline",
  },
  {
    field: "Gender",
    type: "Male | Female",
    accepted: "Male or Female",
    cohort: "—",
    note: "Biological sex stratum",
  },
  {
    field: "Condition",
    type: "One of 5",
    accepted:
      "Hypertension, Depression, Diabetes, Infection, Pain Relief",
    cohort: "—",
    note: "Primary clinical indication",
  },
  {
    field: "Drug_Name",
    type: "One of 3 per condition",
    accepted: "Approved compound only",
    cohort: "—",
    note: "Must match the selected condition",
  },
  {
    field: "Dosage_mg",
    type: "Number",
    accepted: "5 – 2000",
    cohort: "50 – 850",
    note: "Unit dose in milligrams",
  },
  {
    field: "Treatment_Duration_days",
    type: "Number",
    accepted: "1 – 365",
    cohort: "5 – 59",
    note: "Length of therapeutic course",
  },
];

const CONDITION_DRUGS = [
  ["Hypertension", "Amlodipine, Metoprolol, Losartan"],
  ["Depression", "Sertraline, Bupropion, Escitalopram"],
  ["Diabetes", "Metformin, Glipizide, Insulin Glargine"],
  ["Infection", "Ciprofloxacin, Amoxicillin, Azithromycin"],
  ["Pain Relief", "Ibuprofen, Paracetamol, Tramadol"],
];

const RATE_LIMITS = [
  ["Free", "60", "10,000", "5 web scores / month"],
  ["Standard (generated keys)", "300", "100,000", "10 calls / key / month"],
  ["Enterprise", "1,200", "1,000,000", "Custom contract volume"],
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-6">
      <h2 className="text-heading text-[var(--cv-text-primary)] border-t border-[var(--cv-border)] pt-8">
        {title}
      </h2>
      {children}
    </section>
  );
}

function DocTable({
  head,
  rows,
}: {
  head: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--cv-border)]">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--cv-border)] bg-[var(--cv-surface)]">
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-3 text-caption font-medium text-[var(--cv-text-secondary)]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-[var(--cv-border)] last:border-b-0"
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-body text-[var(--cv-text-primary)] align-top"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DocsPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-[65ch] space-y-4 pb-10">
        <div className="flex items-center gap-2 text-caption font-mono text-[var(--cv-text-secondary)]">
          <IconBook size={16} aria-hidden="true" />
          User guide
        </div>
        <h1 className="text-display leading-[1.05] tracking-[-0.03em] text-[var(--cv-text-primary)]">
          Curavex documentation
        </h1>
        <p className="text-body text-[var(--cv-text-secondary)]">
          Everything you need to use Curavex: score patients from the web
          console, call the prediction API from your own systems, manage API
          keys, and understand plans, quotas, and rate limits.
        </p>
      </div>

      <nav aria-label="On this page" className="pb-12">
        <ul className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--cv-border)] px-4 text-caption text-[var(--cv-text-secondary)] transition-colors hover:border-[var(--cv-border-strong)] hover:text-[var(--cv-text-primary)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-14 min-w-0">
          <Section id="overview" title="What is Curavex">
            <p className="text-body text-[var(--cv-text-secondary)]">
              Curavex is a clinical treatment-response regression and MLOps
              governance platform. It predicts a patient&apos;s therapeutic
              improvement score (0–10) from six clinical inputs — age, sex,
              indication, compound, dose, and treatment duration — and wraps
              that model in production controls: cohort scoring, model
              registry, drift detection, and per-key usage metering.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: IconHeartbeat,
                  title: "Patient scoring",
                  body: "Single-patient prognosis with a calibrated 95% confidence interval and per-feature attribution.",
                },
                {
                  icon: IconListCheck,
                  title: "Cohort scoring",
                  body: "Score entire patient cohorts via CSV upload on the prediction API.",
                },
                {
                  icon: IconKey,
                  title: "API keys & quotas",
                  body: "Tiered keys with monthly call limits, per-key usage dashboards, and rate limits.",
                },
                {
                  icon: IconRocket,
                  title: "MLOps observability",
                  body: "KS-test and PSI drift metrics, latency percentiles, and an inference audit trail.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[var(--cv-border)] bg-[var(--cv-surface)] p-5 space-y-3"
                  >
                    <Icon
                      size={22}
                      stroke={1.6}
                      className="text-[var(--cv-text-primary)]"
                      aria-hidden="true"
                    />
                    <h3 className="text-label text-[var(--cv-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-body text-[var(--cv-text-secondary)]">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Section>

          <Section id="getting-started" title="Getting started">
            <ol className="space-y-4 text-body text-[var(--cv-text-secondary)] list-none">
              {[
                [
                  "Create an account",
                  "Use the Sign in / Sign up button in the header. Accounts are free and require no card.",
                ],
                [
                  "Open Patient scoring",
                  "Go to /scoring. The free plan includes 5 scoring requests per calendar month — your remaining count is shown above the form.",
                ],
                [
                  "Generate an API key (optional)",
                  "Go to /monitoring to create a key for programmatic access. Keys are separate from your web quota.",
                ],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--cv-border)] font-mono text-caption tabular-nums text-[var(--cv-text-primary)]">
                    {i + 1}
                  </span>
                  <span>
                    <span className="font-medium text-[var(--cv-text-primary)]">
                      {title}.
                    </span>{" "}
                    {body}
                  </span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="scoring" title="Scoring patients">
            <p className="text-body text-[var(--cv-text-secondary)]">
              The <Link href="/scoring" className="text-[var(--cv-text-primary)] underline underline-offset-4">Patient scoring</Link>{" "}
              page takes six clinical inputs and returns a predicted
              improvement score on a 0–10 scale. Enter values directly or use
              the sliders; each field shows the accepted range and the range
              observed in the training cohort.
            </p>

            <DocTable
              head={["Field", "Accepted", "Training cohort", "Notes"]}
              rows={INPUT_FIELDS.map((f) => [
                f.field,
                f.accepted,
                f.cohort,
                f.note,
              ])}
            />

            <div className="space-y-3">
              <h3 className="text-label text-[var(--cv-text-primary)]">
                Approved compounds per condition
              </h3>
              <DocTable
                head={["Condition", "Approved compounds"]}
                rows={CONDITION_DRUGS}
              />
              <p className="text-caption text-[var(--cv-text-secondary)]">
                Only approved pairs are accepted — the compound list updates
                automatically when you change the condition. Inputs outside
                the accepted ranges are rejected before scoring.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-label text-[var(--cv-text-primary)]">
                Reading the result
              </h3>
              <ul className="space-y-2 text-body text-[var(--cv-text-secondary)] list-disc pl-5">
                <li>
                  <span className="text-[var(--cv-text-primary)]">
                    Improvement score
                  </span>{" "}
                  — predicted therapeutic response, 0–10.
                </li>
                <li>
                  <span className="text-[var(--cv-text-primary)]">
                    Efficacy tier
                  </span>{" "}
                  — Low (≤ 4.5), Medium (≤ 7.5), or High (&gt; 7.5).
                </li>
                <li>
                  <span className="text-[var(--cv-text-primary)]">
                    95% confidence interval
                  </span>{" "}
                  — derived from the active model&apos;s holdout RMSE
                  (±1.96 × RMSE, clamped to 0–10).
                </li>
                <li>
                  <span className="text-[var(--cv-text-primary)]">
                    Feature attribution
                  </span>{" "}
                  — which inputs moved the prediction most for this patient.
                </li>
                <li>
                  <span className="text-[var(--cv-text-primary)]">
                    Inference latency &amp; model ID
                  </span>{" "}
                  — the exact registered model that produced the score.
                </li>
              </ul>
              <p className="text-caption text-[var(--cv-text-secondary)]">
                Try a preset case with{" "}
                <code className="font-mono">/scoring?preset=hypertension</code>,{" "}
                <code className="font-mono">?preset=diabetes</code>,{" "}
                <code className="font-mono">?preset=infection</code>, or{" "}
                <code className="font-mono">?preset=depression</code>.
              </p>
            </div>
          </Section>

          <Section id="api-keys" title="API keys">
            <p className="text-body text-[var(--cv-text-secondary)]">
              API keys authenticate programmatic access to the prediction
              endpoints. Manage them on the{" "}
              <Link
                href="/monitoring"
                className="text-[var(--cv-text-primary)] underline underline-offset-4"
              >
                API Keys
              </Link>{" "}
              page, which has two tabs: <strong>Create</strong> for key
              management and code snippets, and{" "}
              <strong>Dashboard</strong> for usage tracking.
            </p>
            <ul className="space-y-2 text-body text-[var(--cv-text-secondary)] list-disc pl-5">
              <li>Up to <strong>3 keys per account</strong>; delete one to create another.</li>
              <li>
                The full key is shown <strong>once</strong> at creation — copy
                it immediately. Afterwards only a masked prefix/suffix is
                stored and displayed.
              </li>
              <li>
                Send the key as <code className="font-mono">X-API-Key</code> or{" "}
                <code className="font-mono">Authorization: Bearer</code> on
                every API request.
              </li>
              <li>
                Each key includes <strong>10 calls per calendar month</strong>;
                the Dashboard tab shows calls this month, total calls, and a
                per-key usage bar.
              </li>
            </ul>
          </Section>

          <Section id="plans" title="Plans & quotas">
            <DocTable
              head={["Plan", "Price", "Includes"]}
              rows={[
                [
                  "Free",
                  "$0 / month",
                  "5 web scoring requests per calendar month, confidence intervals, feature attribution, drift monitoring",
                ],
                [
                  "Enterprise",
                  "Custom",
                  "Custom volume and rate limits, private-cohort model training, SSO/SAML, VPC deployment, SLA",
                ],
              ]}
            />
            <DocTable
              head={["Tier", "Requests / min", "Calls / month", "Notes"]}
              rows={RATE_LIMITS}
            />
            <p className="text-caption text-[var(--cv-text-secondary)]">
              Quotas reset at the start of each calendar month (UTC). Web
              scoring consumes your account quota; API calls consume the
              calling key&apos;s quota. The public{" "}
              <code className="font-mono">demo_key_public_guest</code> sandbox
              key works without sign-in for testing.
            </p>
          </Section>
        </div>

        <aside className="lg:col-span-4 min-w-0">
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="rounded-xl border border-[var(--cv-border)] bg-[var(--cv-surface)] p-5 space-y-3">
              <h2 className="text-label text-[var(--cv-text-primary)]">
                Quick actions
              </h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/scoring"
                    className="group flex items-center justify-between gap-2 text-body text-[var(--cv-text-secondary)] hover:text-[var(--cv-text-primary)]"
                  >
                    Score a patient
                    <IconArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/monitoring"
                    className="group flex items-center justify-between gap-2 text-body text-[var(--cv-text-secondary)] hover:text-[var(--cv-text-primary)]"
                  >
                    Manage API keys
                    <IconArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#pricing"
                    className="group flex items-center justify-between gap-2 text-body text-[var(--cv-text-secondary)] hover:text-[var(--cv-text-primary)]"
                  >
                    View plans
                    <IconArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--cv-border)] bg-[var(--cv-surface)] p-5 space-y-2">
                <h2 className="text-label text-[var(--cv-text-primary)]">
                  Need help?
                </h2>
                <p className="text-body text-[var(--cv-text-secondary)]">
                  For enterprise volume, private deployments, or SSO, contact
                  sales from the pricing section.
                </p>
              </div>
            </div>
          </aside>
        </div>
    </section>
  );
}
