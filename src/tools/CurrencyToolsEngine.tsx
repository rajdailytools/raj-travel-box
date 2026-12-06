import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import {
  fetchHistoricalExchangeRates,
  fetchLatestExchangeRates,
  HistoricalRatesResponse,
  LiveRatesResponse,
  SUPPORTED_CURRENCIES,
} from '../services/travelApis';
import { formatMoney } from '../utils/travelMath';
import { DataSourceNotice, FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

export function CurrencyToolsEngine({ slug }: Props) {
  switch (slug) {
    case 'currency-converter':
      return <LiveCurrencyConverter />;
    case 'multi-currency-converter':
      return <MultiCurrencyConverter />;
    case 'exchange-rate-calculator':
      return <ExchangeRateMarkupTool />;
    case 'foreign-travel-budget':
      return <ForeignBudgetTool />;
    case 'currency-exchange-fee':
      return <CurrencyExchangeFeeTool />;
    case 'travel-tax-calculator':
      return <TravelTaxRefundTool />;
    case 'international-spending-calculator':
      return <InternationalSpendingLedger />;
    case 'currency-comparison':
      return <CurrencyComparisonLadder />;
    case 'travel-budget-splitter':
      return <BudgetBucketSplitter />;
    case 'exchange-rate-history':
      return <ExchangeRateHistoryExplorer />;
    default:
      return <LiveCurrencyConverter />;
  }
}

function useLiveRates(base: string) {
  const [data, setData] = useState<LiveRatesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = async (targetBase = base) => {
    setLoading(true);
    const res = await fetchLatestExchangeRates(targetBase);
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchLatestExchangeRates(base).then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [base]);

  return { data, loading, reload };
}

function LiveCurrencyConverter() {
  const [amount, setAmount] = useState(500);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const { data, loading, reload } = useLiveRates(from);

  const rate = data?.rates[to] ?? (from === to ? 1 : 0);
  const converted = amount * rate;
  const inverse = rate > 0 ? 1 / rate : 0;

  const summary = `${formatMoney(amount, from)} = ${formatMoney(converted, to)}\nRate: 1 ${from} = ${rate.toFixed(4)} ${to}\nSource: ${data?.source ?? 'Frankfurter ECB'} (${data?.date ?? ''})`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
        <div className="md:col-span-3">
          <FieldLabel>Amount</FieldLabel>
          <input type="number" min={0} step="any" value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={`${INPUT_CLASS} font-num`} />
        </div>
        <div className="md:col-span-3">
          <FieldLabel>From Currency</FieldLabel>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={() => { setFrom(to); setTo(from); }}
            aria-label="Swap currencies"
            className="h-10 w-10 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] hover:border-[#14A3A8] flex items-center justify-center text-[#0B7285] dark:text-[#29C2C6] cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>
        <div className="md:col-span-3">
          <FieldLabel>To Currency</FieldLabel>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-1 flex justify-end">
          <button
            type="button"
            onClick={() => reload(from)}
            aria-label="Refresh rates"
            className="h-10 w-10 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8] flex items-center justify-center text-[#72828E] cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Converted (${to})`, value: loading ? 'Loading...' : formatMoney(converted, to), sublabel: `From ${formatMoney(amount, from)}`, emphasis: true },
          { label: `1 ${from} equals`, value: loading ? '—' : `${rate.toFixed(4)} ${to}`, sublabel: 'Mid-market ECB rate' },
          { label: `1 ${to} equals`, value: loading ? '—' : `${inverse.toFixed(4)} ${from}`, sublabel: 'Inverse reference rate' },
        ]}
      />

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}

      <ToolActionBar
        onReset={() => { setAmount(500); setFrom('USD'); setTo('EUR'); }}
        copyText={summary}
        downloadFilename="currency-conversion.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function MultiCurrencyConverter() {
  const [amount, setAmount] = useState(1000);
  const [base, setBase] = useState('USD');
  const [targets, setTargets] = useState(['EUR', 'GBP', 'INR', 'JPY', 'SGD', 'CHF', 'AUD', 'CAD']);
  const { data, loading } = useLiveRates(base);

  const toggleTarget = (code: string) => {
    setTargets((prev) => (prev.includes(code) ? (prev.length > 1 ? prev.filter((c) => c !== code) : prev) : [...prev, code].slice(0, 10)));
  };

  const rows = targets.map((code) => {
    const rate = data?.rates[code] ?? (code === base ? 1 : 0);
    return { code, rate, value: amount * rate };
  });

  const summary = [
    `Multi-Currency Conversion (${formatMoney(amount, base)})`,
    ...rows.map((r) => `${r.code}: ${formatMoney(r.value, r.code)} (1 ${base} = ${r.rate.toFixed(4)} ${r.code})`),
    `Source: ${data?.source ?? 'Frankfurter ECB'} (${data?.date ?? ''})`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Base Amount</FieldLabel><input type="number" min={0} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={`${INPUT_CLASS} font-num`} /></div>
        <div>
          <FieldLabel>Base Currency</FieldLabel>
          <select value={base} onChange={(e) => setBase(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
      </div>

      <div>
        <FieldLabel>Select Target Currencies (up to 10)</FieldLabel>
        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_CURRENCIES.slice(0, 18).map((c) => {
            const active = targets.includes(c.code);
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => toggleTarget(c.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B7285] text-white'
                    : 'bg-[#F5FAFC] dark:bg-[#0B1924] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8]'
                }`}
              >
                {c.code}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {rows.map((r) => (
          <div key={r.code} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4">
            <div className="text-xs font-semibold text-[#72828E]">{r.code}</div>
            <div className="font-num text-lg font-bold text-[#172C3A] dark:text-white mt-1">
              {loading ? '...' : formatMoney(r.value, r.code)}
            </div>
            <div className="font-num text-[11px] text-[#72828E] mt-1">1 {base} = {r.rate.toFixed(4)}</div>
          </div>
        ))}
      </div>

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}
      <ToolActionBar onReset={() => { setAmount(1000); setBase('USD'); }} copyText={summary} downloadFilename="multi-currency-table.txt" downloadContent={summary} />
    </div>
  );
}

function ExchangeRateMarkupTool() {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [amount, setAmount] = useState(1000);
  const [offeredRate, setOfferedRate] = useState(0.87);
  const { data } = useLiveRates(from);

  const midRate = data?.rates[to] ?? 0.92;
  const midReceive = amount * midRate;
  const offeredReceive = amount * offeredRate;
  const hiddenLossTarget = midReceive - offeredReceive;
  const markupPct = midRate > 0 ? ((midRate - offeredRate) / midRate) * 100 : 0;

  const summary = `Exchange Rate Markup Audit\nPair: ${from} -> ${to} | Amount: ${formatMoney(amount, from)}\nLive Mid-Market Rate: ${midRate.toFixed(4)} (${formatMoney(midReceive, to)})\nOffered Kiosk/Bank Rate: ${offeredRate.toFixed(4)} (${formatMoney(offeredReceive, to)})\nHidden Markup: ${markupPct.toFixed(2)}% (Loss: ${formatMoney(hiddenLossTarget, to)})`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Sell Currency</FieldLabel>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 15).map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Buy Currency</FieldLabel>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 15).map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
        <div><FieldLabel>Amount to Exchange ({from})</FieldLabel><input type="number" min={0} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rate Offered to You (1 {from} = ? {to})</FieldLabel><input type="number" min={0} step="0.001" value={offeredRate} onChange={(e) => setOfferedRate(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Hidden Markup Percentage', value: `${markupPct.toFixed(2)}%`, sublabel: markupPct > 4 ? 'High kiosk markup — consider no-FX card' : 'Competitive spread', emphasis: true },
          { label: 'You Receive (Offered)', value: formatMoney(offeredReceive, to), sublabel: `Mid-market value: ${formatMoney(midReceive, to)}` },
          { label: 'Spread Cost Lost', value: formatMoney(Math.max(0, hiddenLossTarget), to), sublabel: `Live ECB: 1 ${from} = ${midRate.toFixed(4)} ${to}` },
        ]}
      />

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}
      <ToolActionBar onReset={() => { setFrom('USD'); setTo('EUR'); setAmount(1000); setOfferedRate(0.87); }} copyText={summary} downloadFilename="exchange-rate-audit.txt" downloadContent={summary} />
    </div>
  );
}

function ForeignBudgetTool() {
  const [home, setHome] = useState('USD');
  const [dest, setDest] = useState('JPY');
  const [days, setDays] = useState(7);
  const [destFixed, setDestFixed] = useState(65000);
  const [destDaily, setDestDaily] = useState(14000);
  const [cardFeePct, setCardFeePct] = useState(1.5);
  const { data } = useLiveRates(dest);

  const destTotal = destFixed + destDaily * days;
  const rate = data?.rates[home] ?? 0;
  const homeBase = destTotal * rate;
  const homeWithFee = homeBase * (1 + cardFeePct / 100);

  const summary = `Foreign Travel Budget\nLocal Total: ${formatMoney(destTotal, dest)} (${days} days)\nHome Equivalent (${home}): ${formatMoney(homeBase, home)}\nIncluding ${cardFeePct}% FX Fee: ${formatMoney(homeWithFee, home)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Home Currency</FieldLabel>
          <select value={home} onChange={(e) => setHome(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Destination Currency</FieldLabel>
          <select value={dest} onChange={(e) => setDest(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Trip Days</FieldLabel><input type="number" min={1} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fixed Local Costs ({dest})</FieldLabel><input type="number" min={0} value={destFixed} onChange={(e) => setDestFixed(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Daily Local Spend ({dest})</FieldLabel><input type="number" min={0} value={destDaily} onChange={(e) => setDestDaily(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Card FX Fee (%)</FieldLabel><input type="number" min={0} max={10} step="0.25" value={cardFeePct} onChange={(e) => setCardFeePct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Total in ${home} (With FX Fee)`, value: formatMoney(homeWithFee, home), sublabel: `${formatMoney(homeWithFee / Math.max(1, days), home)} / day`, emphasis: true },
          { label: `Total Local Spend (${dest})`, value: formatMoney(destTotal, dest), sublabel: `${days} days planned` },
          { label: 'Card FX Fee Impact', value: formatMoney(homeWithFee - homeBase, home), sublabel: `At ${cardFeePct}% bank markup` },
        ]}
      />

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}
      <ToolActionBar onReset={() => { setHome('USD'); setDest('JPY'); setDays(7); setDestFixed(65000); setDestDaily(14000); setCardFeePct(1.5); }} copyText={summary} downloadFilename="foreign-travel-budget.txt" downloadContent={summary} />
    </div>
  );
}

function CurrencyExchangeFeeTool() {
  const [spend, setSpend] = useState(2000);
  const [cardFeePct, setCardFeePct] = useState(3.0);
  const [kioskSpreadPct, setKioskSpreadPct] = useState(6.5);
  const [atmCount, setAtmCount] = useState(3);
  const [atmFixedFee, setAtmFixedFee] = useState(5);

  const stdCardFee = spend * (cardFeePct / 100);
  const kioskFee = spend * (kioskSpreadPct / 100);
  const atmTotalFee = atmCount * atmFixedFee + spend * 0.01;

  const summary = `Currency Exchange Fee Comparison on ${formatMoney(spend)}\nNo-FX-Fee Travel Card: ~$0.00 (network rate)\nStandard Bank Card (${cardFeePct}%): ${formatMoney(stdCardFee)}\nATM Withdrawals (${atmCount} × $${atmFixedFee} + 1%): ${formatMoney(atmTotalFee)}\nAirport Kiosk (${kioskSpreadPct}% spread): ${formatMoney(kioskFee)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Total Foreign Spend ($)</FieldLabel><input type="number" min={0} value={spend} onChange={(e) => setSpend(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Standard Card FX Fee (%)</FieldLabel><input type="number" min={0} max={15} step="0.25" value={cardFeePct} onChange={(e) => setCardFeePct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Cash Kiosk Spread (%)</FieldLabel><input type="number" min={0} max={25} step="0.5" value={kioskSpreadPct} onChange={(e) => setKioskSpreadPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Number of Foreign ATM Withdrawals</FieldLabel><input type="number" min={0} value={atmCount} onChange={(e) => setAtmCount(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fixed Fee per ATM Withdrawal ($)</FieldLabel><input type="number" min={0} value={atmFixedFee} onChange={(e) => setAtmFixedFee(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Potential Savings (No-FX Card vs Kiosk)', value: formatMoney(kioskFee), sublabel: `Avoids ${kioskSpreadPct}% kiosk spread`, emphasis: true },
          { label: 'Standard Bank Card Fees', value: formatMoney(stdCardFee), sublabel: `At ${cardFeePct}% FX surcharge` },
          { label: 'ATM Withdrawal Fees', value: formatMoney(atmTotalFee), sublabel: `${atmCount} withdrawals + ~1% network` },
        ]}
      />

      <ToolActionBar onReset={() => { setSpend(2000); setCardFeePct(3.0); setKioskSpreadPct(6.5); setAtmCount(3); setAtmFixedFee(5); }} copyText={summary} downloadFilename="fx-fee-comparison.txt" downloadContent={summary} />
    </div>
  );
}

function TravelTaxRefundTool() {
  const [grossPrice, setGrossPrice] = useState(600);
  const [vatPct, setVatPct] = useState(20);
  const [operatorFeePct, setOperatorFeePct] = useState(18);
  const [cityTaxNight, setCityTaxNight] = useState(4.5);
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(2);

  const vatEmbedded = grossPrice * (vatPct / (100 + vatPct));
  const netVatRefund = vatEmbedded * (1 - operatorFeePct / 100);
  const totalCityTax = cityTaxNight * nights * guests;

  const summary = `Travel Tax & VAT Refund\nGross Shopping Purchase: €${grossPrice.toFixed(2)} (${vatPct}% VAT)\nEmbedded VAT: €${vatEmbedded.toFixed(2)}\nEstimated Net VAT Refund (after ${operatorFeePct}% operator cut): €${netVatRefund.toFixed(2)}\nHotel City Tax (${nights} nights × ${guests} guests): €${totalCityTax.toFixed(2)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Shopping Purchase Total (€)</FieldLabel><input type="number" min={0} value={grossPrice} onChange={(e) => setGrossPrice(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Destination VAT / GST Rate (%)</FieldLabel><input type="number" min={0} max={30} value={vatPct} onChange={(e) => setVatPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Refund Operator Fee (% of VAT)</FieldLabel><input type="number" min={0} max={50} value={operatorFeePct} onChange={(e) => setOperatorFeePct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>City Tourist Tax (€ / person / night)</FieldLabel><input type="number" min={0} step="0.5" value={cityTaxNight} onChange={(e) => setCityTaxNight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Hotel Nights</FieldLabel><input type="number" min={0} value={nights} onChange={(e) => setNights(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Adult Guests</FieldLabel><input type="number" min={1} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Net VAT Refund', value: formatMoney(netVatRefund, 'EUR'), sublabel: `From ${formatMoney(vatEmbedded, 'EUR')} gross VAT`, emphasis: true },
          { label: 'Effective Net Item Price', value: formatMoney(grossPrice - netVatRefund, 'EUR'), sublabel: 'After tax-free refund' },
          { label: 'Total City Occupancy Tax', value: formatMoney(totalCityTax, 'EUR'), sublabel: `${nights} nights × ${guests} guests` },
        ]}
      />

      <ToolActionBar onReset={() => { setGrossPrice(600); setVatPct(20); setOperatorFeePct(18); setCityTaxNight(4.5); setNights(5); setGuests(2); }} copyText={summary} downloadFilename="travel-tax-vat.txt" downloadContent={summary} />
    </div>
  );
}

interface SpendItem {
  id: string;
  label: string;
  amount: number;
  currency: string;
}

function InternationalSpendingLedger() {
  const [home, setHome] = useState('USD');
  const [items, setItems] = useState<SpendItem[]>([
    { id: '1', label: 'Paris Rail Pass', amount: 120, currency: 'EUR' },
    { id: '2', label: 'Zurich Lunch & Ferry', amount: 85, currency: 'CHF' },
    { id: '3', label: 'London Underground & Museum', amount: 65, currency: 'GBP' },
  ]);
  const { data } = useLiveRates(home);

  const convertToHome = (amt: number, code: string) => {
    if (code === home) return amt;
    const rateHomeToCode = data?.rates[code];
    return rateHomeToCode && rateHomeToCode > 0 ? amt / rateHomeToCode : amt;
  };

  const totalHome = items.reduce((acc, it) => acc + convertToHome(it.amount, it.currency), 0);

  const summary = [
    `International Spending Ledger (Home: ${home})`,
    ...items.map((it) => `- ${it.label}: ${formatMoney(it.amount, it.currency)} ≈ ${formatMoney(convertToHome(it.amount, it.currency), home)}`),
    `Unified Total: ${formatMoney(totalHome, home)}`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-60">
          <FieldLabel>Home Reporting Currency</FieldLabel>
          <select value={home} onChange={(e) => setHome(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <button
          type="button"
          onClick={() => setItems((prev) => [...prev, { id: String(Date.now()), label: 'New Expense', amount: 50, currency: 'EUR' }])}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold cursor-pointer mt-5"
        >
          <Plus className="w-4 h-4" /> Add Purchase
        </button>
      </div>

      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="grid grid-cols-12 gap-2.5 items-center">
            <input
              type="text"
              value={it.label}
              onChange={(e) => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, label: e.target.value } : x)))}
              className={`${INPUT_CLASS} col-span-5`}
            />
            <input
              type="number"
              min={0}
              value={it.amount}
              onChange={(e) => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, amount: Math.max(0, Number(e.target.value)) } : x)))}
              className={`${INPUT_CLASS} col-span-3 font-num`}
            />
            <select
              value={it.currency}
              onChange={(e) => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, currency: e.target.value } : x)))}
              className={`${INPUT_CLASS} col-span-3`}
            >
              {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
            <button
              type="button"
              onClick={() => setItems((p) => (p.length > 1 ? p.filter((x) => x.id !== it.id) : p))}
              className="col-span-1 h-10 flex items-center justify-center rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] text-[#72828E] hover:text-red-500 cursor-pointer"
              aria-label="Delete item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <MetricGrid
        metrics={[
          { label: `Total Unified Spend (${home})`, value: formatMoney(totalHome, home), sublabel: `${items.length} multi-currency entries`, emphasis: true },
          { label: 'Average Purchase', value: formatMoney(totalHome / Math.max(1, items.length), home) },
          { label: 'Currencies Tracked', value: String(new Set(items.map((i) => i.currency)).size) },
        ]}
      />

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}
      <ToolActionBar onReset={() => setItems([{ id: '1', label: 'Paris Rail Pass', amount: 120, currency: 'EUR' }, { id: '2', label: 'Zurich Lunch & Ferry', amount: 85, currency: 'CHF' }])} copyText={summary} downloadFilename="international-spending.txt" downloadContent={summary} />
    </div>
  );
}

function CurrencyComparisonLadder() {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('JPY');
  const { data, loading } = useLiveRates(from);
  const rate = data?.rates[to] ?? 1;
  const steps = [1, 5, 10, 20, 50, 100, 250, 500, 1000];

  const summary = [
    `Pocket Currency Card: ${from} -> ${to}`,
    ...steps.map((n) => `${formatMoney(n, from, 0)} = ${formatMoney(n * rate, to)}`),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Base Currency</FieldLabel>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Comparison Currency</FieldLabel>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
        <table className="w-full text-sm">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">{from} Amount</th>
              <th className="text-right px-4 py-3 font-semibold">{to} Equivalent</th>
              <th className="text-right px-4 py-3 font-semibold">Inverse ({to} → {from})</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50] font-num">
            {steps.map((n) => (
              <tr key={n} className="hover:bg-[#F5FAFC]/60 dark:hover:bg-[#0B1924]/40">
                <td className="px-4 py-2.5 text-[#172C3A] dark:text-white">{formatMoney(n, from, 0)}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-[#0B7285] dark:text-[#5EEAD4]">
                  {loading ? '...' : formatMoney(n * rate, to)}
                </td>
                <td className="px-4 py-2.5 text-right text-[#72828E]">
                  {loading || rate <= 0 ? '...' : formatMoney(n / rate, from)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && <DataSourceNotice source={data.source} sourceUrl={data.sourceUrl} lastUpdated={data.date} isLive={data.isLive} warning={data.notice} />}
      <ToolActionBar onReset={() => { setFrom('USD'); setTo('JPY'); }} copyText={summary} downloadFilename={`currency-card-${from}-${to}.txt`} downloadContent={summary} />
    </div>
  );
}

function BudgetBucketSplitter() {
  const [total, setTotal] = useState(3000);
  const [currency, setCurrency] = useState('USD');
  const [flightsPct, setFlightsPct] = useState(30);
  const [staysPct, setStaysPct] = useState(35);
  const [foodPct, setFoodPct] = useState(20);
  const [activitiesPct, setActivitiesPct] = useState(10);
  const [bufferPct, setBufferPct] = useState(5);

  const sumPct = flightsPct + staysPct + foodPct + activitiesPct + bufferPct;
  const buckets = [
    { name: 'Flights & Transport', pct: flightsPct, set: setFlightsPct },
    { name: 'Hotels & Accommodation', pct: staysPct, set: setStaysPct },
    { name: 'Meals & Local Dining', pct: foodPct, set: setFoodPct },
    { name: 'Tours & Activities', pct: activitiesPct, set: setActivitiesPct },
    { name: 'Contingency Buffer', pct: bufferPct, set: setBufferPct },
  ];

  const summary = [
    `Travel Budget Allocation (${formatMoney(total, currency)})`,
    ...buckets.map((b) => `- ${b.name} (${b.pct}%): ${formatMoney((total * b.pct) / 100, currency)}`),
    `Total Percentage Assigned: ${sumPct}%`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Total Trip Budget</FieldLabel><input type="number" min={0} value={total} onChange={(e) => setTotal(Math.max(0, Number(e.target.value)))} className={`${INPUT_CLASS} font-num`} /></div>
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {buckets.map((b) => (
          <div key={b.name} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] p-3.5 bg-[#F5FAFC] dark:bg-[#0B1924]">
            <div className="flex justify-between items-center text-sm mb-2">
              <span className="font-medium text-[#172C3A] dark:text-white">{b.name}</span>
              <span className="font-num font-bold text-[#0B7285] dark:text-[#5EEAD4]">
                {b.pct}% · {formatMoney((total * b.pct) / 100, currency)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={70}
              value={b.pct}
              onChange={(e) => b.set(Number(e.target.value))}
              className="w-full accent-[#0B7285]"
            />
          </div>
        ))}
      </div>

      {sumPct !== 100 && (
        <p className="text-sm text-[#DC742D] dark:text-[#F5C96A]">
          Current total allocation is <span className="font-num font-bold">{sumPct}%</span>. Adjust sliders so your buckets add up to 100%.
        </p>
      )}

      <ToolActionBar
        onReset={() => { setTotal(3000); setFlightsPct(30); setStaysPct(35); setFoodPct(20); setActivitiesPct(10); setBufferPct(5); }}
        copyText={summary}
        downloadFilename="budget-allocation.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function ExchangeRateHistoryExplorer() {
  const [base, setBase] = useState('USD');
  const [target, setTarget] = useState('EUR');
  const [days, setDays] = useState(90);
  const [hist, setHist] = useState<HistoricalRatesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchHistoricalExchangeRates(base, target, days).then((res) => {
      if (active) {
        setHist(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [base, target, days]);

  const points = hist?.points ?? [];
  const rates = points.map((p) => p.rate);
  const latest = rates.length > 0 ? rates[rates.length - 1] : 0;
  const first = rates.length > 0 ? rates[0] : 0;
  const minVal = rates.length > 0 ? Math.min(...rates) : 0;
  const maxVal = rates.length > 0 ? Math.max(...rates) : 0;
  const changePct = first > 0 ? ((latest - first) / first) * 100 : 0;

  const summary = `Historical Exchange Rate (${base} -> ${target}, ${days} days)\nLatest: ${latest.toFixed(4)} | Period High: ${maxVal.toFixed(4)} | Period Low: ${minVal.toFixed(4)} | Change: ${changePct >= 0 ? '+' : ''}${changePct.toFixed(2)}%`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Base Currency</FieldLabel>
          <select value={base} onChange={(e) => setBase(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Target Currency</FieldLabel>
          <select value={target} onChange={(e) => setTarget(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Lookback Window</FieldLabel>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))} className={INPUT_CLASS}>
            <option value={30}>Last 30 Days</option>
            <option value={90}>Last 90 Days</option>
            <option value={180}>Last 180 Days</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Latest Rate (${base}/${target})`, value: loading ? 'Loading...' : latest > 0 ? latest.toFixed(4) : 'Unavailable', sublabel: `${changePct >= 0 ? '+' : ''}${changePct.toFixed(2)}% over ${days}d`, emphasis: true },
          { label: 'Period High', value: maxVal > 0 ? maxVal.toFixed(4) : '—' },
          { label: 'Period Low', value: minVal > 0 ? minVal.toFixed(4) : '—' },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 h-72">
        {loading ? (
          <div className="h-full flex items-center justify-center text-sm text-[#72828E]">Loading live ECB historical series...</div>
        ) : points.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm text-[#72828E]">
            {hist?.notice || 'No historical rate points available for this pair right now.'}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={points}>
              <defs>
                <linearGradient id="rtbFxGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14A3A8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#14A3A8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#72828E' }} minTickGap={25} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fill: '#72828E' }} width={56} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#E3EDF1', fontSize: 12 }} />
              <Area type="monotone" dataKey="rate" stroke="#0B7285" strokeWidth={2.2} fill="url(#rtbFxGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {hist && <DataSourceNotice source={hist.source} sourceUrl={hist.sourceUrl} lastUpdated={points[points.length - 1]?.date} isLive={hist.isLive} warning={hist.notice} />}
      <ToolActionBar onReset={() => { setBase('USD'); setTarget('EUR'); setDays(90); }} copyText={summary} downloadFilename={`fx-history-${base}-${target}.txt`} downloadContent={summary} />
    </div>
  );
}
