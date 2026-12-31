import type { Metadata } from "next";
import { loadFederal } from "@/lib/data";
import { BonusTaxCalculator } from "@/components/BonusTaxCalculator";
import { ToolPage } from "@/components/ToolPage";
import { usd } from "@/lib/format";

export const metadata: Metadata = {
  title: "2026 Bonus Tax Calculator — Take-Home Pay Estimator",
  description:
    "Free 2026 bonus tax calculator. See your bonus after tax with the flat 22% method or added to a paycheck (aggregate method), plus Social Security and Medicare. No signup.",
  alternates: { canonical: "/bonus-tax-calculator/" },
};

export default function BonusTax() {
  const federal = loadFederal();
  const y = federal.taxYear;
  const sw = federal.supplementalWithholding;
  const cap = usd(federal.fica.socialSecurity.wageBase);
  // Relocation / signing bonus examples, all from the same 22% + FICA figures.
  const ficaRate = federal.fica.socialSecurity.rate + federal.fica.medicare.rate;
  const flatTotal = sw.rate + ficaRate;
  const flatPct = +(flatTotal * 100).toFixed(2);
  const reloc = 10000;
  const relocKept = reloc * (1 - flatTotal);
  const grossUp = reloc / (1 - flatTotal);
  return (
    <ToolPage
      appName="takehomepal Bonus Tax Calculator"
      title="2026 bonus tax estimator: how much will you keep?"
      lede={`On a $1,000 yearly bonus, you’d keep $703.50 before state tax under the flat method. That assumes ${sw.rate * 100}% federal withholding in ${y} and 7.65% for Social Security and Medicare. Compare that with adding the bonus to a paycheck. Neither estimate is your final tax bill.`}
      faq={[
        { q: "How much is a bonus taxed?", a: `Usually ${sw.rate * 100}% federal withholding plus 7.65% for Social Security and Medicare, so about 29.65% before any state tax. On a $5,000 bonus that's roughly $1,483 withheld and $3,518 kept in a state with no income tax.` },
        { q: `What is the bonus tax rate for ${y}?`, a: `The federal supplemental withholding rate is ${sw.rate * 100}% for ${y}, and ${sw.highRate * 100}% on supplemental wages over $1 million for the year. Social Security (6.2% up to ${cap} of total wages) and Medicare (1.45%) apply too.` },
        { q: "What is the supplemental tax rate?", a: "It's the flat rate the IRS lets employers use for pay outside your regular wages: bonuses, commissions, severance, back pay. It's a withholding shortcut, not a separate tax." },
        { q: "Why was so much taken out of my bonus?", a: "If your employer added the bonus to a regular paycheck, payroll software treats that big check as if you earned it every pay period. That pushes it into a higher bracket for withholding. Switch the calculator to “Added to a paycheck” to see the difference." },
        { q: "Do I get some of it back?", a: "Maybe. Withholding isn't your final tax. At filing, the bonus is just more income taxed at your real rate. If your top bracket is 12%, you'll likely get some back. At 24% or higher, the 22% may come up a little short." },
        { q: "Do states tax bonuses?", a: "Nine states don't tax wages at all: Texas, Florida, Washington, Tennessee, Nevada, South Dakota, Wyoming, Alaska and New Hampshire. Most others withhold bonuses at their own flat rate — New York's is 11.7%, plus 4.25% more in New York City. Pick “Another state” and enter it, or use the New York or Texas versions." },
        { q: "Is this the same as the ADP bonus calculator?", a: "No. This tool isn't from ADP and doesn't connect to any payroll system. It uses the same two IRS methods payroll providers use: the flat 22% rate, or the aggregate method on a regular check. Your real check can differ a little with your employer's setup, state or deductions." },
        { q: "What is a bonus tax rate calculator?", a: `It shows how much of a bonus is withheld. The flat method takes ${sw.rate * 100}% federal plus 7.65% for Social Security and Medicare, and then your state tax. The calculator also shows the other method, where the bonus is added to a regular paycheck.` },
        { q: "How is a relocation bonus taxed?", a: `Like any other bonus. For ${y} the IRS treats relocation payments and moving reimbursements as taxable wages for almost everyone (the old moving exclusion now only covers active-duty military and some intelligence community moves). Paid as its own check, a ${usd(reloc)} relocation bonus loses about ${flatPct}% to federal withholding, Social Security and Medicare, so you keep about ${usd(relocKept)} before state tax.` },
        { q: "Is a signing bonus taxed differently?", a: `No. A signing bonus is supplemental pay, the same as a year-end bonus or commission, so it's usually withheld at the flat ${sw.rate * 100}% federal rate plus 7.65% for Social Security and Medicare.` },
        { q: "What if my bonus is over $1 million?", a: `Everything above $1 million in supplemental wages for the year must be withheld at ${sw.highRate * 100}%. The calculator applies that automatically.` },
      ]}
      prose={
        <>
          <h2>How to estimate a Missouri or Kentucky bonus</h2>
          <p>
            For Missouri or Kentucky, choose <strong>Another state — enter its bonus rate</strong>.
            The calculator doesn’t look up either state’s rate. Ask payroll for the percentage they’ll withhold for state income tax on your bonus.
          </p>
          <p>
            If payroll gives you a dollar amount, divide it by the gross bonus and multiply by 100.
            For example, $80 withheld on a $2,000 bonus means you’d enter <strong>4</strong>, not 0.04.
            That’s an example, not an official rate for either state.
          </p>
          <p>
            On a combined check, use only the state withholding attributable to the bonus.
            If you only have the total, ask payroll what the same check would show without the bonus and subtract that amount.
          </p>
          <h2>How to enter a yearly bonus quoted as a percentage</h2>
          <p>
            Multiply your eligible pay by the bonus percentage. If you earned $80,000 and your payout is 10%, enter $8,000 as the bonus. Don’t divide it by 12 if you get one year-end payment.
          </p>
          <p>
            At 22% flat withholding, federal income tax takes $1,760. If the full bonus faces 7.65% in payroll taxes, subtract another $612. That leaves <strong>$5,628</strong> before state tax and other deductions.
          </p>
          <h2>Payroll bonus calculator: what comes out of the check</h2>
          <p>
            This payroll bonus calculator shows the same four deductions your payroll team takes from a bonus:
            federal income tax, Social Security, Medicare and state tax. Paid as its own check, the first three
            come to about {flatPct}% before state tax. A $3,000 bonus leaves about {usd(3000 * (1 - flatTotal))}.
          </p>
          <p>
            Enter the gross bonus. The calculator doesn’t model 401(k) or health plan deductions.
            If those appear on your bonus check, ask payroll for an estimate that includes them.
          </p>
          <h2>Bonus deduction calculator: what gets deducted</h2>
          <ul>
            <li>Federal income tax: {sw.rate * 100}% on a separate check.</li>
            <li>Social Security: 6.2%, until your pay for the year passes {cap}.</li>
            <li>Medicare: 1.45%.</li>
            <li>State tax: depends on your state. Nine states have none.</li>
          </ul>
          <h2>Bonus calculator after tax: how to read the result</h2>
          <p>
            To calculate a bonus after tax, take off {sw.rate * 100}% federal and 7.65% Social Security and
            Medicare, then your state tax. That&apos;s about {flatPct}% gone before state tax, so a $2,000
            bonus paid as its own check leaves about {usd(2000 * (1 - flatTotal))}.
          </p>
          <p>
            Want a bonus paycheck calculator view? Choose &quot;Added to a paycheck&quot; and enter your regular
            pay. It shows the combined check, like a bonus payroll calculator would. For your normal
            check without a bonus, use the <a href="/paycheck-calculator/">paycheck calculator</a>.
          </p>
          <h2>Two ways your bonus gets withheld</h2>
          <ul>
            <li><strong>Paid separately (flat method)</strong> — the bonus comes as its own payment and your employer withholds a flat {sw.rate * 100}% federal. Simple and predictable. This is what most people get.</li>
            <li><strong>Added to a paycheck (aggregate method)</strong> — the bonus is lumped into a regular check. Payroll runs the normal withholding math on the combined amount as if you earned it every period, then subtracts what it would have taken from the regular pay alone. The bigger the bonus compared to your normal check, the bigger the jump.</li>
          </ul>
          <p>
            Either way, Social Security (6.2%) and Medicare (1.45%) come out too. Social Security
            stops once your total pay for {y} passes {cap}, so a big year-end bonus can skip it.
          </p>
          <h2>How to check the bonus tax estimate against your pay stub</h2>
          <p>
            If your bonus came with regular pay, compare two pay stubs with the same base pay.
            Subtract your usual federal income tax withholding from the amount on the bonus check.
            Compare that difference with the calculator’s federal withholding estimate, not the total tax on the check.
          </p>
          <p>
            For example, if withholding rose from $180 to $430, the extra withholding was $250.
            Check for changes in regular hours or deductions before attributing all $250 to the bonus.
          </p>
          <h2>How to enter your bonus</h2>
          <ol>
            <li>Type the bonus amount and your regular pay.</li>
            <li>Pick how it&apos;s paid: its own check, or added to a regular paycheck.</li>
            <li>Pick your state, or choose &quot;Another state&quot; and enter your state rate.</li>
          </ol>
          <p>
            You get the federal withholding, Social Security, Medicare, state tax and the amount you keep.
            It works as a bonus payment calculator for any one-time pay: year-end, signing, retention or commission.
          </p>
          <h2>Supplemental wage calculator</h2>
          <p>
            &quot;Supplemental wages&quot; is the IRS name for pay outside your regular salary: bonuses, commissions,
            overtime pay, severance and back pay. Employers can withhold a flat {sw.rate * 100}% on it when it&apos;s
            paid separately. That is the bonus tax rate. The calculator applies it for you, and uses {sw.highRate * 100}% on
            anything over $1 million in a year.
          </p>
          <h2>What was the bonus tax rate in 2023?</h2>
          <p>
            The 2023 federal bonus tax rate was 22% for bonuses paid as their own check. It was 37% on
            supplemental pay over $1 million for the year. Social Security (6.2%, up to $160,200 of wages in 2023)
            and Medicare (1.45%) came out too.
          </p>
          <p>
            This calculator runs on {y} numbers. The 22% flat rate is the same, so a separate-check bonus
            is withheld the same way. The Social Security cap is different, so a very large bonus can differ a bit.
          </p>
          <h2>Tax and bonus calculator: how much is a bonus taxed?</h2>
          <p>
            A bonus paid as its own check loses about {flatPct}% before state tax: {sw.rate * 100}%
            federal plus 7.65% Social Security and Medicare. This tax and bonus calculator
            adds your state on top and shows what you keep.
          </p>
          <ul>
            <li>$1,000 bonus: about {usd(1000 * flatTotal)} withheld, {usd(1000 * (1 - flatTotal))} kept.</li>
            <li>$5,000 bonus: about {usd(5000 * flatTotal)} withheld, {usd(5000 * (1 - flatTotal))} kept.</li>
            <li>$10,000 bonus: about {usd(10000 * flatTotal)} withheld, {usd(10000 * (1 - flatTotal))} kept.</li>
          </ul>
          <p>
            These assume a separate check and no state tax. Working overtime too? Try the{" "}
            <a href="/overtime-calculator/">overtime calculator</a>.
          </p>
          <h2>Relocation bonus tax calculator</h2>
          <p>
            A relocation bonus is taxed the same way as any other bonus. The IRS lists payments for
            moving expenses as supplemental wages, and since the One Big Beautiful Bill Act the
            exclusion for moving reimbursements is gone for good, except for active-duty military
            moving on orders and some intelligence community employees. So for most people a
            relocation payment shows up on the W-2 as pay.
          </p>
          <p>
            Paid as its own check, a {usd(reloc)} relocation bonus loses about {flatPct}% to federal
            withholding, Social Security and Medicare, so you keep about {usd(relocKept)} before any
            state tax. Type your amount into the calculator above and pick your state to see the exact number.
          </p>
          <p>
            Some employers &quot;gross up&quot; a relocation bonus, meaning they pay extra so the amount
            after withholding matches what they promised. To land {usd(reloc)} after the {flatPct}%,
            they would need to pay about {usd(grossUp)} (more if your state taxes it). If your offer letter
            doesn&apos;t say whether the number is grossed up, ask HR before you sign.
          </p>
          <h2>Signing bonus tax calculator</h2>
          <p>
            With flat federal withholding and full Social Security and Medicare, set aside {flatPct}% before state tax. On a $10,000
            signing bonus, that&apos;s about {usd(10000 * flatTotal)} withheld and {usd(10000 * (1 - flatTotal))} kept.
            Enter your amount in the calculator above, pick your state, and you get the number for your check.
          </p>
          <p>
            For a $65,000 salary plus a $10,000 signing bonus, choose “Added to a paycheck” to try the aggregate method.
            Enter $65,000 under Annual salary, not $75,000. The $10,000 goes in Bonus amount only.
            Choose your pay frequency and filing status, then compare the two take-home amounts.
          </p>
          <h2>Signing bonus and commission tax</h2>
          <p>
            Signing bonuses, retention bonuses and commissions are all supplemental wages too, so the
            same {sw.rate * 100}% federal rate applies when they&apos;re paid separately. The calculator
            works for any of them: enter the amount, pick how it&apos;s paid, and see what you keep.
          </p>
          <h2>Retention bonus tax calculator</h2>
          <p>
            A retention bonus is taxed like any other bonus. Paid as its own check, about {flatPct}% is withheld
            before state tax: {sw.rate * 100}% federal plus 7.65% Social Security and Medicare. On a $5,000
            retention bonus, you keep about {usd(5000 * (1 - flatTotal))}.
          </p>
          <p>
            Type your amount into the calculator above and pick your state. If the bonus comes in a regular
            paycheck, switch to &quot;Added to a paycheck&quot;. Check your agreement too: some retention
            bonuses must be paid back if you leave early, and the tax withheld doesn&apos;t change that.
          </p>
          <h2>Withholding isn&apos;t the final tax</h2>
          <p>
            Your bonus is still just income. When you file, it&apos;s added to your salary and taxed at
            your real rate, and the withholding is credited against that. A bonus that looked
            brutal on the pay stub often comes back partly as a refund.
          </p>
          <h2>Bonus tax in Pennsylvania</h2>
          <p>
            Pennsylvania taxes a bonus at its flat 3.07% income tax rate, the same as the rest of your pay. On a
            $5,000 bonus paid as its own check, that&apos;s about $154 for the state, on top of 22% federal and
            7.65% Social Security and Medicare. Most Pennsylvania towns also charge a local earned income tax,
            and the rate depends on where you live and work. Pick “Another state”, enter 3.07% plus your local rate,
            and the calculator shows what you keep.
          </p>
          <p>
            By state: the <a href="/bonus-tax-calculator/ny/">New York bonus tax calculator</a> adds
            the state&apos;s 11.7% bonus rate, NYC or Yonkers tax and Paid Family Leave. The{" "}
            <a href="/bonus-tax-calculator/tx/">Texas bonus tax calculator</a> shows the no-state-tax case.
          </p>
          <p>
            Want the full picture of your regular pay? Try the{" "}
            <a href="/paycheck-calculator/">paycheck calculator</a>, or the{" "}
            <a href="/paycheck-calculator/tx/">Texas</a> and{" "}
            <a href="/paycheck-calculator/fl/">Florida</a> versions.
          </p>
        </>
      }
    >
      <BonusTaxCalculator federal={federal} />
    </ToolPage>
  );
}
