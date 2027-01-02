import { loadAllStateConfigs, loadFederal } from '@/lib/data';
import { computePaycheck } from '@/lib/engine/tax';
import { PaycheckCalculator } from '@/components/PaycheckCalculator';
import { usd } from '@/lib/format';

const title = '$25 an hour is how much a week after taxes?';
export const metadata = {
  title,
  description: 'Compare weekly take-home pay at $25 an hour for 20, 30 and 40 hours. Check the Washington example or pick your own state.',
  alternates: { canonical: '/25-an-hour-weekly-after-taxes/' },
};

export default function WeeklyPay() {
  const federal = loadFederal();
  const states = [...loadAllStateConfigs()];
  const wa = states.find(s => s.state === 'WA')!;
  const weekly = (hours: number) => computePaycheck({
    grossAnnual: hours * 25 * 52, payFrequency: 'weekly', filingStatus: 'single', preTaxDeductions: 0,
  }, federal, wa).takeHomePerPeriod;
  return <section className="wrap">
    <div style={{ paddingTop: 40 }}>
      <h1>{title}</h1>
      <p className="lede">At $25 an hour for 40 hours, you take home about {usd(weekly(40))} a week in Washington. That’s $1,000 before taxes. This {federal.taxYear} estimate assumes you file single, work 52 weeks and have no pre-tax deductions.</p>
    </div>
    <div className="prose">
      <h2>Weekly pay by hours worked</h2>
      <p>Going from 30 to 40 hours adds $250 before taxes and about {usd(weekly(40) - weekly(30))} after taxes.</p>
      <table><thead><tr><th>Hours per week</th><th>Gross pay</th><th>Estimated take-home</th></tr></thead>
        <tbody>{[20, 30, 40].map(h => <tr key={h}><td>{h}</td><td>{usd(h * 25)}</td><td>{usd(weekly(h))}</td></tr>)}</tbody>
      </table>
      <p>Each row assumes the same hours every week. Your deposit may be lower if payroll also deducts insurance premiums.</p>
      <h2>Check your own weekly pay</h2>
      <p>The calculator starts at $52,000 a year, paid every two weeks. Select Weekly to match the 40-hour example. For shorter weeks, choose Hourly, enter 25 and set your hours.</p>
    </div>
    <PaycheckCalculator federal={federal} states={[wa, ...states.filter(s => s.state !== 'WA')]} defaultSalary={52000} />
    <p>For another rate, try the <a href="/paycheck-calculator/wa/">Washington paycheck calculator</a>.</p>
  </section>;
}
