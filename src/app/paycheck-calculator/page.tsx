import type { Metadata } from "next";
import { loadFederal, loadAllStateConfigs, statesWithData } from "@/lib/data";
import { PaycheckCalculator } from "@/components/PaycheckCalculator";
import type { StateConfig } from "@/lib/engine/types";
import { usd } from "@/lib/format";

/** Federal + FICA only, for people in states we haven't published yet. */
const OTHER_STATE: StateConfig = {
  state: "OTHER",
  name: "Another state",
  type: "none",
  notIncluded: "State income tax isn't included for this option, so if your state has one your real check will be lower.",
};

export const metadata: Metadata = {
  title: "Paycheck Calculator & Payroll Checker 2026 — Take-Home Pay",
  description:
    "Free US paycheck calculator for 2026. Enter your salary to see federal income tax, Social Security and Medicare taken out — and the take-home pay you actually keep.",
  alternates: { canonical: "/paycheck-calculator/" },
};

export default function PaycheckHub() {
  const federal = loadFederal();
  const states = [...loadAllStateConfigs(), OTHER_STATE];
  const ready = statesWithData();
  const sdi = states.find((s) => s.state === "CA")?.caWithholding?.sdiRate ?? 0;

  const faq = [
    { q: "What is take-home pay?", a: "It's what lands in your bank account after federal tax, state tax, and FICA come out of your gross salary." },
    { q: "Does this calculator ask for my email?", a: "No. Nothing to sign up for. You type your salary, you see the number." },
    { q: "Why is my paycheck smaller than my salary ÷ pay periods?", a: "Taxes. Federal income tax, your state's income tax, and FICA (Social Security + Medicare) all come out first." },
    { q: "Are these numbers exact?", a: `They're estimates for the ${federal.taxYear} tax year, using the standard deduction and no credits. Your real paycheck can differ.` },
    { q: "My state isn't in the list. Can I still use this?", a: "Yes. Pick \"Another state\" to get federal tax and FICA. Your state's income tax isn't included yet, so subtract it on top." },
    { q: "How is California tax figured?", a: `With the EDD's ${federal.taxYear} withholding tables, the same ones payroll uses, plus ${+(sdi * 100).toFixed(2)}% for State Disability Insurance. That's what comes out of each check. Your final California tax is often a little lower, so a small refund is common.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "takehomepal Paycheck Calculator", applicationCategory: "FinanceApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="wrap">
        <div style={{ paddingTop: 40 }}>
          <h1>Paycheck calculator & payroll checker {federal.taxYear}</h1>
          <p className="lede" style={{ color: "var(--slate)", maxWidth: "60ch" }}>
            Use this payroll checker to compare estimated take-home pay with your pay stub. Pick your state, enter your salary or hourly rate and match your pay schedule.
          </p>
        </div>

        <PaycheckCalculator federal={federal} states={states} />

        <div className="prose">
          <h2>How your paycheck gets split</h2>
          <p>Your gross salary never hits your account whole. Up to four cuts come first:</p>
          <ul>
            <li><strong>Federal income tax</strong> — progressive brackets on income after the standard deduction.</li>
            <li><strong>State income tax</strong> — depends where you live. Nine states take nothing.</li>
            <li><strong>Social Security</strong> — 6.2% up to the {federal.taxYear} wage cap of {usd(federal.fica.socialSecurity.wageBase)}.</li>
            <li><strong>Medicare</strong> — 1.45%, plus 0.9% more on high earners.</li>
          </ul>
          <p>
            Pre-tax deductions like a 401(k) or HSA come out before income tax, so they
            shrink the taxable slice. That's the lever most people forget.
          </p>
          <h2>Paycheck checker: is your pay stub right?</h2>
          <p>For hourly pay, multiply regular hours by your rate. At $25 an hour, 38 hours means $950 before taxes. If your stub shows $900 for regular pay, check for two missing hours.</p>
          <p>To compare schedules, see <a href="/25-an-hour-weekly-after-taxes/">weekly pay after taxes at $25 an hour</a> for 20, 30 and 40 hours.</p>
          <p>
            Start with the current pay period, not the year-to-date column. Check gross pay first. If it’s off, compare your hours and rate before checking taxes.
          </p>
          <p>
            For example, a $62,400 salary split across 26 equal checks pays $2,400 gross every two weeks. Twice a month means 24 checks of $2,600. Picking the wrong schedule creates a $200 gap before taxes.
          </p>
          <p>
            Once gross pay matches, check your filing status and compare each deduction:
          </p>
          <ul>
            <li>Federal income tax, Social Security and Medicare should be close to the estimate.</li>
            <li>If federal tax is far off, your W-4 settings may differ from the standard deduction used here.</li>
            <li>Health insurance and other deductions aren&apos;t modeled. Enter 401(k) or HSA money in the pre-tax box.</li>
          </ul>
          <p>
            Small gaps are normal. This is an estimate with no credits, so it won&apos;t match
            payroll to the cent. A big gap is worth asking your payroll team about.
          </p>
          <h2>Paycheck planner: what if my pay changes?</h2>
          <p>
            Try a raise, a new state, or a bigger 401(k) contribution. Change one number at a time
            and watch your take-home move. Extra hours? See the <a href="/overtime-calculator/">overtime calculator</a>.
          </p>
          <h2>Paycheck calculators by state</h2>
          <ul>
            {ready.filter((s) => !s.noIncomeTax).map((s) => (
              <li key={s.abbr}><a href={`/paycheck-calculator/${s.abbr.toLowerCase()}/`}>{s.name} paycheck calculator</a> — state income tax and SDI included</li>
            ))}
          </ul>
          <p>These states don&apos;t tax wages, so federal tax and FICA are the whole story:</p>
          <ul>
            {ready.filter((s) => s.noIncomeTax).map((s) => (
              <li key={s.abbr}><a href={`/paycheck-calculator/${s.abbr.toLowerCase()}/`}>{s.name} paycheck calculator</a></li>
            ))}
          </ul>
          <p>
            Paid on a 1099 instead? Use the <a href="/1099-tax-calculator/">1099 tax calculator</a>.
            Getting a bonus? See what&apos;s left with the <a href="/bonus-tax-calculator/">bonus tax calculator</a>.
          </p>
        </div>

        <div className="prose faq">
          <h2>Questions people actually ask</h2>
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
