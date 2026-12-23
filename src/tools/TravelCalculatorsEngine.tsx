import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AIRPORTS_AND_CITIES } from '../data/airportsAndCities';
import { SUPPORTED_CURRENCIES } from '../services/travelApis';
import {
  countBusinessAndWeekendDays,
  daysBetweenDates,
  formatMinutesToHm,
  formatMoney,
  formatNumber,
  haversineDistanceKm,
} from '../utils/travelMath';
import { FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

const TIP_GUIDES: Record<string, { label: string; restaurant: string; taxi: string; hotel: string; suggestedPct: number }> = {
  US: { label: 'United States', restaurant: '15% – 20%', taxi: '10% – 15%', hotel: '$2–$5/night', suggestedPct: 18 },
  CA: { label: 'Canada', restaurant: '15% – 20%', taxi: '10% – 15%', hotel: 'C$2–$5/night', suggestedPct: 15 },
  GB: { label: 'United Kingdom', restaurant: '10% – 12.5% (check service charge)', taxi: 'Round up / 10%', hotel: 'Optional', suggestedPct: 12 },
  EU: { label: 'Western Europe (France, Italy, Spain)', restaurant: '5% – 10% or round up', taxi: 'Round up', hotel: '€1–€2/bag', suggestedPct: 8 },
  IN: { label: 'India', restaurant: '5% – 10% (if no service charge)', taxi: 'Optional / round up', hotel: '₹100–₹200', suggestedPct: 10 },
  JP: { label: 'Japan', restaurant: '0% (tipping is not customary)', taxi: '0%', hotel: '0%', suggestedPct: 0 },
  AU: { label: 'Australia & New Zealand', restaurant: '0% – 10% (optional for great service)', taxi: 'Round up', hotel: 'Optional', suggestedPct: 0 },
  AE: { label: 'UAE / Dubai', restaurant: '10% – 15%', taxi: 'Round up', hotel: 'AED 10/bag', suggestedPct: 10 },
};

export function TravelCalculatorsEngine({ slug }: Props) {
  switch (slug) {
    case 'travel-budget-calculator':
    case 'trip-cost-calculator':
      return <TripBudgetTool isDetailed={slug === 'travel-budget-calculator'} />;
    case 'daily-travel-expense-calculator':
      return <DailyAllowanceTool />;
    case 'group-travel-cost-splitter':
      return <GroupCostSplitterTool />;
    case 'fuel-cost-calculator':
      return <FuelCostTool />;
    case 'road-trip-cost-calculator':
      return <RoadTripCostTool />;
    case 'flight-duration-calculator':
      return <FlightDurationTool />;
    case 'travel-date-calculator':
      return <TravelDateTool />;
    case 'vacation-days-calculator':
      return <VacationDaysTool />;
    case 'hotel-cost-calculator':
      return <HotelCostTool />;
    case 'travel-insurance-calculator':
      return <TravelInsuranceTool />;
    case 'per-person-trip-cost':
      return <PerPersonTripCostTool />;
    case 'travel-savings-calculator':
      return <TravelSavingsTool />;
    case 'trip-distance-calculator':
      return <MultiStopDistanceTool />;
    case 'travel-tip-calculator':
      return <TravelTipTool />;
    case 'hotel-price-per-night-calculator':
      return <HotelPricePerNightTool />;
    case 'room-sharing-cost-calculator':
      return <RoomSharingCostTool />;
    case 'hotel-stay-budget-calculator':
      return <HotelStayBudgetTool />;
    case 'public-transport-budget-calculator':
      return <PublicTransportBudgetTool />;
    case 'travel-expense-tracker':
      return <TravelExpenseTrackerTool />;
    default:
      return <TripBudgetTool isDetailed />;
  }
}

function TripBudgetTool({ isDetailed }: { isDetailed: boolean }) {
  const [currency, setCurrency] = useState('USD');
  const [days, setDays] = useState(7);
  const [travellers, setTravellers] = useState(2);
  const [flights, setFlights] = useState(1200);
  const [hotelPerNight, setHotelPerNight] = useState(160);
  const [foodPerDay, setFoodPerDay] = useState(45);
  const [transitPerDay, setTransitPerDay] = useState(20);
  const [activitiesTotal, setActivitiesTotal] = useState(280);
  const [visasInsurance, setVisasInsurance] = useState(140);
  const [contingencyPct, setContingencyPct] = useState(isDetailed ? 10 : 0);

  const reset = () => {
    setCurrency('USD');
    setDays(7);
    setTravellers(2);
    setFlights(1200);
    setHotelPerNight(160);
    setFoodPerDay(45);
    setTransitPerDay(20);
    setActivitiesTotal(280);
    setVisasInsurance(140);
    setContingencyPct(isDetailed ? 10 : 0);
  };

  const safeDays = Math.max(1, days);
  const safeTravellers = Math.max(1, travellers);
  const nights = Math.max(1, safeDays - 1);
  const lodgingTotal = hotelPerNight * nights;
  const foodTotal = foodPerDay * safeDays * safeTravellers;
  const transitTotal = transitPerDay * safeDays * safeTravellers;
  const subtotal = flights + lodgingTotal + foodTotal + transitTotal + activitiesTotal + visasInsurance;
  const buffer = subtotal * (Math.max(0, contingencyPct) / 100);
  const grandTotal = subtotal + buffer;
  const perPerson = grandTotal / safeTravellers;
  const perDay = grandTotal / safeDays;

  const summary = [
    `RajTravelBox – ${isDetailed ? 'Travel Budget' : 'Trip Cost'} Summary`,
    `Currency: ${currency} | Days: ${safeDays} | Travellers: ${safeTravellers}`,
    `Flights / Main Transport: ${formatMoney(flights, currency)}`,
    `Lodging (${nights} nights): ${formatMoney(lodgingTotal, currency)}`,
    `Meals: ${formatMoney(foodTotal, currency)}`,
    `Local Transit: ${formatMoney(transitTotal, currency)}`,
    `Activities & Sightseeing: ${formatMoney(activitiesTotal, currency)}`,
    `Visas & Insurance: ${formatMoney(visasInsurance, currency)}`,
    `Contingency (${contingencyPct}%): ${formatMoney(buffer, currency)}`,
    `GRAND TOTAL: ${formatMoney(grandTotal, currency)}`,
    `Per Person: ${formatMoney(perPerson, currency)} | Per Day: ${formatMoney(perDay, currency)}`,
  ].join('\n');

  const breakdown = [
    { label: 'Flights & Main Transport', amount: flights },
    { label: `Accommodation (${nights} nights)`, amount: lodgingTotal },
    { label: 'Meals & Dining', amount: foodTotal },
    { label: 'Local Transit', amount: transitTotal },
    { label: 'Activities & Entries', amount: activitiesTotal },
    { label: 'Visas & Insurance', amount: visasInsurance },
    ...(buffer > 0 ? [{ label: `Contingency Buffer (${contingencyPct}%)`, amount: buffer }] : []),
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 16).map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} – {c.name} ({c.symbol})
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Trip Duration (Days)</FieldLabel>
          <input type="number" min={1} max={365} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Number of Travellers</FieldLabel>
          <input type="number" min={1} max={50} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Flights / Main Transport (Total)</FieldLabel>
          <input type="number" min={0} value={flights} onChange={(e) => setFlights(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Hotel / Stay per Night (Total Room)</FieldLabel>
          <input type="number" min={0} value={hotelPerNight} onChange={(e) => setHotelPerNight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Meals per Person / Day</FieldLabel>
          <input type="number" min={0} value={foodPerDay} onChange={(e) => setFoodPerDay(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Local Transit per Person / Day</FieldLabel>
          <input type="number" min={0} value={transitPerDay} onChange={(e) => setTransitPerDay(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Activities & Tours (Total)</FieldLabel>
          <input type="number" min={0} value={activitiesTotal} onChange={(e) => setActivitiesTotal(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Visas, SIM & Travel Insurance (Total)</FieldLabel>
          <input type="number" min={0} value={visasInsurance} onChange={(e) => setVisasInsurance(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Contingency Buffer (%)</FieldLabel>
          <input type="number" min={0} max={50} value={contingencyPct} onChange={(e) => setContingencyPct(Math.max(0, Math.min(50, Number(e.target.value))))} className={INPUT_CLASS} />
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Estimated Budget', value: formatMoney(grandTotal, currency), sublabel: `${safeDays} days · ${safeTravellers} traveller(s)`, emphasis: true },
          { label: 'Cost Per Person', value: formatMoney(perPerson, currency), sublabel: `${formatMoney(perPerson / safeDays, currency)} per person/day` },
          { label: 'Average Daily Spend', value: formatMoney(perDay, currency), sublabel: `Includes ${contingencyPct}% buffer (${formatMoney(buffer, currency)})` },
        ]}
      />

      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-[#172C3A] dark:text-white">Category Allocation</h3>
        <div className="space-y-2">
          {breakdown.map((item) => {
            const pct = grandTotal > 0 ? (item.amount / grandTotal) * 100 : 0;
            return (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#172C3A] dark:text-[#DCE8F0] font-medium">{item.label}</span>
                  <span className="font-num text-[#72828E] dark:text-[#9AB0BE]">
                    {formatMoney(item.amount, currency)} ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E3EDF1] dark:bg-[#1E3E50] overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#0B7285] to-[#14A3A8]" style={{ width: `${Math.min(100, pct)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ToolActionBar onReset={reset} copyText={summary} downloadFilename="trip-budget-summary.txt" downloadContent={summary} />
    </div>
  );
}

function DailyAllowanceTool() {
  const [currency, setCurrency] = useState('USD');
  const [totalFund, setTotalFund] = useState(2500);
  const [prepaid, setPrepaid] = useState(1100);
  const [reserve, setReserve] = useState(200);
  const [days, setDays] = useState(10);
  const [travellers, setTravellers] = useState(1);

  const spendable = Math.max(0, totalFund - prepaid - reserve);
  const dailyGroup = spendable / Math.max(1, days);
  const dailyPerson = dailyGroup / Math.max(1, travellers);

  const summary = `Daily Travel Allowance (${currency})\nTotal Fund: ${formatMoney(totalFund, currency)}\nPrepaid: ${formatMoney(prepaid, currency)}\nReserve: ${formatMoney(reserve, currency)}\nAvailable On-Trip Cash: ${formatMoney(spendable, currency)}\nDaily Allowance: ${formatMoney(dailyGroup, currency)}/day (${formatMoney(dailyPerson, currency)}/person/day)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Total Available Trip Fund</FieldLabel>
          <input type="number" min={0} value={totalFund} onChange={(e) => setTotalFund(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Already Prepaid (Flights & Hotels)</FieldLabel>
          <input type="number" min={0} value={prepaid} onChange={(e) => setPrepaid(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Emergency Reserve (Hold Back)</FieldLabel>
          <input type="number" min={0} value={reserve} onChange={(e) => setReserve(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Trip Days</FieldLabel>
          <input type="number" min={1} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Travellers</FieldLabel>
          <input type="number" min={1} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
      </div>

      {totalFund < prepaid + reserve && (
        <p className="text-sm text-[#DC742D] dark:text-[#F5C96A]">
          Note: Prepaid costs plus emergency reserve exceed your total fund. Increase your fund or reduce prepaid costs.
        </p>
      )}

      <MetricGrid
        metrics={[
          { label: 'Daily Allowance (Per Person)', value: formatMoney(dailyPerson, currency), sublabel: 'Safe daily spend on meals, transit & fun', emphasis: true },
          { label: 'Daily Group Allowance', value: formatMoney(dailyGroup, currency), sublabel: `Across ${travellers} traveller(s)` },
          { label: 'Total On-Trip Spendable Fund', value: formatMoney(spendable, currency), sublabel: `${formatMoney(reserve, currency)} protected in reserve` },
        ]}
      />

      <ToolActionBar
        onReset={() => { setTotalFund(2500); setPrepaid(1100); setReserve(200); setDays(10); setTravellers(1); }}
        copyText={summary}
        downloadFilename="daily-travel-allowance.txt"
        downloadContent={summary}
      />
    </div>
  );
}

interface GroupMember {
  id: string;
  name: string;
  paid: number;
}

function GroupCostSplitterTool() {
  const [currency, setCurrency] = useState('USD');
  const [members, setMembers] = useState<GroupMember[]>([
    { id: '1', name: 'Aarav', paid: 680 },
    { id: '2', name: 'Maya', paid: 320 },
    { id: '3', name: 'Liam', paid: 140 },
    { id: '4', name: 'Sofia', paid: 60 },
  ]);

  const addMember = () =>
    setMembers((prev) => [...prev, { id: String(Date.now()), name: `Traveller ${prev.length + 1}`, paid: 0 }]);

  const removeMember = (id: string) => {
    if (members.length <= 2) return;
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const { total, equalShare, transfers } = useMemo(() => {
    const sum = members.reduce((acc, m) => acc + Math.max(0, m.paid), 0);
    const share = members.length > 0 ? sum / members.length : 0;
    const debtors = members
      .map((m) => ({ name: m.name || 'Traveller', bal: Math.max(0, m.paid) - share }))
      .filter((x) => x.bal < -0.01)
      .map((x) => ({ name: x.name, owes: -x.bal }))
      .sort((a, b) => b.owes - a.owes);
    const creditors = members
      .map((m) => ({ name: m.name || 'Traveller', bal: Math.max(0, m.paid) - share }))
      .filter((x) => x.bal > 0.01)
      .map((x) => ({ name: x.name, owed: x.bal }))
      .sort((a, b) => b.owed - a.owed);

    const settlements: { from: string; to: string; amount: number }[] = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amount = Math.min(debtors[i].owes, creditors[j].owed);
      if (amount > 0.01) {
        settlements.push({ from: debtors[i].name, to: creditors[j].name, amount });
      }
      debtors[i].owes -= amount;
      creditors[j].owed -= amount;
      if (debtors[i].owes <= 0.01) i++;
      if (creditors[j].owed <= 0.01) j++;
    }
    return { total: sum, equalShare: share, transfers: settlements };
  }, [members]);

  const summary = [
    `Group Travel Cost Split (${currency})`,
    `Total Spend: ${formatMoney(total, currency)} | Equal Share: ${formatMoney(equalShare, currency)} per person`,
    '',
    'Contributions:',
    ...members.map((m) => `- ${m.name}: paid ${formatMoney(m.paid, currency)}`),
    '',
    'Settlement Transfers:',
    ...(transfers.length > 0
      ? transfers.map((t) => `- ${t.from} pays ${t.to}: ${formatMoney(t.amount, currency)}`)
      : ['- Everyone is settled!']),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-56">
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <button
          type="button"
          onClick={addMember}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold transition-colors cursor-pointer mt-5"
        >
          <Plus className="w-4 h-4" /> Add Traveller
        </button>
      </div>

      <div className="space-y-2.5">
        {members.map((m) => (
          <div key={m.id} className="grid grid-cols-12 gap-3 items-center">
            <input
              type="text"
              value={m.name}
              onChange={(e) => setMembers((prev) => prev.map((x) => (x.id === m.id ? { ...x, name: e.target.value } : x)))}
              placeholder="Traveller name"
              className={`${INPUT_CLASS} col-span-6 sm:col-span-7`}
            />
            <input
              type="number"
              min={0}
              value={m.paid}
              onChange={(e) => setMembers((prev) => prev.map((x) => (x.id === m.id ? { ...x, paid: Math.max(0, Number(e.target.value)) } : x)))}
              placeholder="Amount paid"
              className={`${INPUT_CLASS} col-span-4 sm:col-span-4 font-num`}
            />
            <button
              type="button"
              onClick={() => removeMember(m.id)}
              disabled={members.length <= 2}
              aria-label="Remove traveller"
              className="col-span-2 sm:col-span-1 flex items-center justify-center h-10 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] text-[#72828E] hover:text-red-500 disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Group Spend', value: formatMoney(total, currency), emphasis: true },
          { label: 'Fair Share Per Person', value: formatMoney(equalShare, currency), sublabel: `${members.length} participants` },
          { label: 'Transfers Needed', value: String(transfers.length), sublabel: 'Minimal settlement count' },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] p-4 bg-[#F5FAFC] dark:bg-[#0B1924] space-y-2">
        <h3 className="text-sm font-semibold text-[#172C3A] dark:text-white">Who Pays Whom</h3>
        {transfers.length === 0 ? (
          <p className="text-sm text-[#72828E]">All group members have contributed equally — no transfers needed.</p>
        ) : (
          <ul className="space-y-2">
            {transfers.map((t, i) => (
              <li key={i} className="flex items-center justify-between text-sm py-1.5 border-b last:border-0 border-[#E3EDF1] dark:border-[#1E3E50]">
                <span className="text-[#172C3A] dark:text-[#DCE8F0]">
                  <strong>{t.from}</strong> sends to <strong>{t.to}</strong>
                </span>
                <span className="font-num font-bold text-[#0B7285] dark:text-[#5EEAD4]">{formatMoney(t.amount, currency)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ToolActionBar
        onReset={() => setMembers([{ id: '1', name: 'Aarav', paid: 680 }, { id: '2', name: 'Maya', paid: 320 }, { id: '3', name: 'Liam', paid: 140 }, { id: '4', name: 'Sofia', paid: 60 }])}
        copyText={summary}
        downloadFilename="group-travel-split.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function FuelCostTool() {
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [distance, setDistance] = useState(600);
  const [efficiency, setEfficiency] = useState(15); // km/L or MPG
  const [fuelPrice, setFuelPrice] = useState(1.65);
  const [roundTrip, setRoundTrip] = useState(false);
  const [passengers, setPassengers] = useState(2);

  const totalDistance = roundTrip ? distance * 2 : distance;
  const fuelNeeded = efficiency > 0 ? totalDistance / efficiency : 0;
  const totalCost = fuelNeeded * fuelPrice;
  const perPassenger = totalCost / Math.max(1, passengers);
  const distUnit = unitSystem === 'metric' ? 'km' : 'miles';
  const volUnit = unitSystem === 'metric' ? 'L' : 'gal';

  const summary = `Fuel Cost Estimate\nDistance: ${totalDistance} ${distUnit}\nEfficiency: ${efficiency} ${unitSystem === 'metric' ? 'km/L' : 'MPG'}\nFuel Required: ${fuelNeeded.toFixed(2)} ${volUnit}\nTotal Fuel Cost: $${totalCost.toFixed(2)} ($${perPassenger.toFixed(2)}/person)`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => { setUnitSystem('metric'); setDistance(600); setEfficiency(15); setFuelPrice(1.65); }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${unitSystem === 'metric' ? 'bg-[#0B7285] text-white' : 'bg-[#F5FAFC] dark:bg-[#0B1924] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50]'}`}
        >
          Metric (km & Liters)
        </button>
        <button
          type="button"
          onClick={() => { setUnitSystem('imperial'); setDistance(380); setEfficiency(32); setFuelPrice(3.75); }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${unitSystem === 'imperial' ? 'bg-[#0B7285] text-white' : 'bg-[#F5FAFC] dark:bg-[#0B1924] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50]'}`}
        >
          US Imperial (Miles & Gallons)
        </button>
        <label className="ml-auto inline-flex items-center gap-2 text-sm text-[#172C3A] dark:text-[#DCE8F0] cursor-pointer">
          <input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} className="rounded accent-[#0B7285]" />
          Round Trip (×2)
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>One-Way Distance ({distUnit})</FieldLabel>
          <input type="number" min={1} value={distance} onChange={(e) => setDistance(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Efficiency ({unitSystem === 'metric' ? 'km/L' : 'MPG'})</FieldLabel>
          <input type="number" min={1} step="0.5" value={efficiency} onChange={(e) => setEfficiency(Math.max(0.5, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Fuel Price (per {volUnit})</FieldLabel>
          <input type="number" min={0} step="0.05" value={fuelPrice} onChange={(e) => setFuelPrice(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Passengers Splitting</FieldLabel>
          <input type="number" min={1} max={12} value={passengers} onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Fuel Cost', value: formatMoney(totalCost, 'USD'), sublabel: `For ${formatNumber(totalDistance, 0)} ${distUnit}`, emphasis: true },
          { label: 'Fuel Volume Needed', value: `${fuelNeeded.toFixed(2)} ${volUnit}`, sublabel: `${(totalCost / Math.max(1, totalDistance)).toFixed(3)} / ${distUnit}` },
          { label: 'Cost Per Passenger', value: formatMoney(perPassenger, 'USD'), sublabel: `Split among ${passengers} people` },
        ]}
      />

      <ToolActionBar
        onReset={() => { setUnitSystem('metric'); setDistance(600); setEfficiency(15); setFuelPrice(1.65); setRoundTrip(false); setPassengers(2); }}
        copyText={summary}
        downloadFilename="fuel-cost-estimate.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function RoadTripCostTool() {
  const [distanceKm, setDistanceKm] = useState(1200);
  const [kmPerL, setKmPerL] = useState(14);
  const [fuelPrice, setFuelPrice] = useState(1.6);
  const [tolls, setTolls] = useState(42);
  const [nights, setNights] = useState(2);
  const [hotelRate, setHotelRate] = useState(125);
  const [foodPerDay, setFoodPerDay] = useState(55);
  const [passengers, setPassengers] = useState(2);

  const fuelLiters = distanceKm / Math.max(1, kmPerL);
  const fuelCost = fuelLiters * fuelPrice;
  const lodgingCost = nights * hotelRate;
  const foodCost = (nights + 1) * foodPerDay;
  const total = fuelCost + tolls + lodgingCost + foodCost;
  const perPerson = total / Math.max(1, passengers);

  const summary = `Road Trip Cost Summary\nDistance: ${distanceKm} km (${fuelLiters.toFixed(1)} L)\nFuel: ${formatMoney(fuelCost)}\nTolls & Parking: ${formatMoney(tolls)}\nLodging (${nights} nights): ${formatMoney(lodgingCost)}\nMeals (${nights + 1} days): ${formatMoney(foodCost)}\nTotal: ${formatMoney(total)} (${formatMoney(perPerson)}/person)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Total Distance (km)</FieldLabel><input type="number" min={1} value={distanceKm} onChange={(e) => setDistanceKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Mileage (km/L)</FieldLabel><input type="number" min={1} step="0.5" value={kmPerL} onChange={(e) => setKmPerL(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fuel Price ($/L)</FieldLabel><input type="number" min={0} step="0.05" value={fuelPrice} onChange={(e) => setFuelPrice(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Tolls & Parking ($)</FieldLabel><input type="number" min={0} value={tolls} onChange={(e) => setTolls(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Overnight Stays</FieldLabel><input type="number" min={0} value={nights} onChange={(e) => setNights(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Motel / Hotel per Night ($)</FieldLabel><input type="number" min={0} value={hotelRate} onChange={(e) => setHotelRate(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Food & Coffee per Day ($)</FieldLabel><input type="number" min={0} value={foodPerDay} onChange={(e) => setFoodPerDay(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Travellers</FieldLabel><input type="number" min={1} value={passengers} onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Road Trip Cost', value: formatMoney(total), sublabel: `Fuel ${formatMoney(fuelCost)} + Lodging ${formatMoney(lodgingCost)}`, emphasis: true },
          { label: 'Cost Per Person', value: formatMoney(perPerson), sublabel: `Split across ${passengers} passengers` },
          { label: 'Total Cost per km', value: `$${(total / Math.max(1, distanceKm)).toFixed(2)}/km`, sublabel: `${fuelLiters.toFixed(1)} L fuel total` },
        ]}
      />

      <ToolActionBar
        onReset={() => { setDistanceKm(1200); setKmPerL(14); setFuelPrice(1.6); setTolls(42); setNights(2); setHotelRate(125); setFoodPerDay(55); setPassengers(2); }}
        copyText={summary}
        downloadFilename="road-trip-cost.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function FlightDurationTool() {
  const [depDate, setDepDate] = useState('2026-12-15T10:00');
  const [depOffset, setDepOffset] = useState(0);
  const [arrDate, setArrDate] = useState('2026-12-15T13:15');
  const [arrOffset, setArrOffset] = useState(-5);

  const depUtcMs = Date.parse(depDate + 'Z') - depOffset * 3600000;
  const arrUtcMs = Date.parse(arrDate + 'Z') - arrOffset * 3600000;
  const diffMin = Number.isFinite(depUtcMs) && Number.isFinite(arrUtcMs) ? Math.round((arrUtcMs - depUtcMs) / 60000) : 0;
  const valid = diffMin > 0;

  const summary = `Flight Duration Calculation\nDeparture: ${depDate} (UTC${depOffset >= 0 ? '+' : ''}${depOffset})\nArrival: ${arrDate} (UTC${arrOffset >= 0 ? '+' : ''}${arrOffset})\nActual Elapsed Flight Time: ${valid ? formatMinutesToHm(diffMin) : 'Invalid (arrival before departure)'}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Departure Local Date & Time</FieldLabel>
          <input type="datetime-local" value={depDate} onChange={(e) => setDepDate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Departure Time Zone (UTC Offset in Hours)</FieldLabel>
          <input type="number" step="0.5" min={-12} max={14} value={depOffset} onChange={(e) => setDepOffset(Number(e.target.value))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Arrival Local Date & Time</FieldLabel>
          <input type="datetime-local" value={arrDate} onChange={(e) => setArrDate(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Arrival Time Zone (UTC Offset in Hours)</FieldLabel>
          <input type="number" step="0.5" min={-12} max={14} value={arrOffset} onChange={(e) => setArrOffset(Number(e.target.value))} className={INPUT_CLASS} />
        </div>
      </div>

      {!valid && (
        <p className="text-sm text-[#DC742D] dark:text-[#F5C96A]">
          Arrival UTC time is before departure UTC time. Please check your date or UTC offsets.
        </p>
      )}

      <MetricGrid
        metrics={[
          { label: 'Actual Elapsed Duration', value: valid ? formatMinutesToHm(diffMin) : '—', sublabel: valid ? `${diffMin} total minutes` : 'Check inputs', emphasis: true },
          { label: 'Time Zone Shift', value: `${arrOffset - depOffset >= 0 ? '+' : ''}${arrOffset - depOffset} hrs`, sublabel: arrOffset >= depOffset ? 'Eastward / Same zone' : 'Westward travel' },
          { label: 'Decimal Flight Hours', value: valid ? `${(diffMin / 60).toFixed(2)} hrs` : '—', sublabel: 'True UTC elapsed time' },
        ]}
      />

      <ToolActionBar
        onReset={() => { setDepDate('2026-12-15T10:00'); setDepOffset(0); setArrDate('2026-12-15T13:15'); setArrOffset(-5); }}
        copyText={summary}
        downloadFilename="flight-duration.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function TravelDateTool() {
  const [departure, setDeparture] = useState('2027-01-10');
  const [nights, setNights] = useState(9);

  const returnDate = useMemo(() => {
    const d = new Date(departure + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return 'Invalid Date';
    d.setUTCDate(d.getUTCDate() + Math.max(1, nights));
    return d.toISOString().slice(0, 10);
  }, [departure, nights]);

  const checkInDate = useMemo(() => {
    const d = new Date(departure + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return '—';
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }, [departure]);

  const summary = `Travel Date Plan\nDeparture: ${departure}\nNights: ${nights} (${nights + 1} calendar days)\nReturn Date: ${returnDate}\nOnline Check-in Opens (~24h prior): ${checkInDate}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Departure Date</FieldLabel><input type="date" value={departure} onChange={(e) => setDeparture(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Trip Length (Nights)</FieldLabel><input type="number" min={1} max={365} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Return Date', value: returnDate, sublabel: `${nights} hotel nights`, emphasis: true },
          { label: 'Total Calendar Days', value: `${nights + 1} days`, sublabel: 'Including departure & return days' },
          { label: '24h Airline Check-In', value: checkInDate, sublabel: 'Set reminder 1 day before departure' },
        ]}
      />

      <ToolActionBar onReset={() => { setDeparture('2027-01-10'); setNights(9); }} copyText={summary} downloadFilename="travel-dates.txt" downloadContent={summary} />
    </div>
  );
}

function VacationDaysTool() {
  const [start, setStart] = useState('2027-03-13');
  const [end, setEnd] = useState('2027-03-21');
  const [publicHolidays, setPublicHolidays] = useState(1);

  const stats = useMemo(() => countBusinessAndWeekendDays(start, end), [start, end]);
  const ptoNeeded = Math.max(0, stats.weekdays - Math.max(0, publicHolidays));
  const leverage = ptoNeeded > 0 ? (stats.totalDays / ptoNeeded).toFixed(2) : '∞';

  const summary = `Vacation Days / PTO Plan\nTrip Range: ${start} to ${end}\nTotal Calendar Days: ${stats.totalDays}\nWeekend Days Included: ${stats.weekends}\nPublic Holidays on Weekdays: ${publicHolidays}\nPaid Leave (PTO) Days Needed: ${ptoNeeded}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>First Day Away</FieldLabel><input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Last Day Away</FieldLabel><input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Public Holidays (on Weekdays)</FieldLabel><input type="number" min={0} max={20} value={publicHolidays} onChange={(e) => setPublicHolidays(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'PTO / Leave Days Used', value: `${ptoNeeded} days`, sublabel: `${stats.weekdays} weekdays minus ${publicHolidays} holiday(s)`, emphasis: true },
          { label: 'Total Vacation Days', value: `${stats.totalDays} days`, sublabel: `Includes ${stats.weekends} weekend days` },
          { label: 'Leave Efficiency Ratio', value: `${leverage}×`, sublabel: 'Total days off per PTO day spent' },
        ]}
      />

      <ToolActionBar onReset={() => { setStart('2027-03-13'); setEnd('2027-03-21'); setPublicHolidays(1); }} copyText={summary} downloadFilename="vacation-days-pto.txt" downloadContent={summary} />
    </div>
  );
}

function HotelCostTool() {
  const [currency, setCurrency] = useState('USD');
  const [rate, setRate] = useState(150);
  const [nights, setNights] = useState(4);
  const [rooms, setRooms] = useState(1);
  const [taxPct, setTaxPct] = useState(14);
  const [resortFeePerNight, setResortFeePerNight] = useState(15);

  const base = rate * nights * rooms;
  const tax = base * (taxPct / 100);
  const fees = resortFeePerNight * nights * rooms;
  const total = base + tax + fees;
  const effectiveNight = total / Math.max(1, nights * rooms);

  const summary = `Hotel Stay Cost (${currency})\nBase: ${formatMoney(base, currency)} (${nights} nights × ${rooms} room)\nTaxes (${taxPct}%): ${formatMoney(tax, currency)}\nResort / City Fees: ${formatMoney(fees, currency)}\nTrue Checkout Total: ${formatMoney(total, currency)} (${formatMoney(effectiveNight, currency)}/room/night)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Base Nightly Room Rate</FieldLabel><input type="number" min={0} value={rate} onChange={(e) => setRate(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Nights</FieldLabel><input type="number" min={1} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rooms</FieldLabel><input type="number" min={1} value={rooms} onChange={(e) => setRooms(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Hotel Tax / VAT (%)</FieldLabel><input type="number" min={0} max={50} step="0.5" value={taxPct} onChange={(e) => setTaxPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>City / Resort Fee per Night</FieldLabel><input type="number" min={0} value={resortFeePerNight} onChange={(e) => setResortFeePerNight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Checkout Cost', value: formatMoney(total, currency), sublabel: `Taxes & fees add ${formatMoney(tax + fees, currency)}`, emphasis: true },
          { label: 'Effective Nightly Rate', value: formatMoney(effectiveNight, currency), sublabel: 'True all-in price per room/night' },
          { label: 'Base Room Subtotal', value: formatMoney(base, currency), sublabel: `${nights} nights × ${rooms} room(s)` },
        ]}
      />

      <ToolActionBar onReset={() => { setRate(150); setNights(4); setRooms(1); setTaxPct(14); setResortFeePerNight(15); }} copyText={summary} downloadFilename="hotel-cost.txt" downloadContent={summary} />
    </div>
  );
}

function TravelInsuranceTool() {
  const [tripValue, setTripValue] = useState(3000);
  const [age, setAge] = useState(34);
  const [days, setDays] = useState(10);
  const [tier, setTier] = useState<'basic' | 'standard' | 'comprehensive'>('standard');
  const [travellers, setTravellers] = useState(1);

  const tierRate = tier === 'basic' ? 0.042 : tier === 'standard' ? 0.058 : 0.088;
  const ageFactor = age < 30 ? 0.9 : age < 50 ? 1.0 : age < 65 ? 1.35 : 1.9;
  const durFactor = days <= 7 ? 0.95 : days <= 15 ? 1.05 : days <= 30 ? 1.2 : 1.45;
  const midEstimate = tripValue * tierRate * ageFactor * durFactor * travellers;
  const lowEstimate = midEstimate * 0.85;
  const highEstimate = midEstimate * 1.2;

  const summary = `Travel Insurance Planning Estimate (USD)\nInsured Trip Value: ${formatMoney(tripValue)} | Age: ${age} | Days: ${days} | Tier: ${tier}\nEstimated Range: ${formatMoney(lowEstimate)} – ${formatMoney(highEstimate)} (Midpoint: ${formatMoney(midEstimate)})\nNote: Benchmark planning estimate only. Request official quotes from licensed insurers.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Insured Trip Cost per Person ($)</FieldLabel><input type="number" min={100} value={tripValue} onChange={(e) => setTripValue(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Primary Traveller Age</FieldLabel><input type="number" min={1} max={99} value={age} onChange={(e) => setAge(Math.max(1, Math.min(99, Number(e.target.value))))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Trip Duration (Days)</FieldLabel><input type="number" min={1} max={180} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Coverage Tier</FieldLabel>
          <select value={tier} onChange={(e) => setTier(e.target.value as 'basic' | 'standard' | 'comprehensive')} className={INPUT_CLASS}>
            <option value="basic">Basic Medical & Emergency (~4–5%)</option>
            <option value="standard">Standard Cancellation + Medical (~5–7%)</option>
            <option value="comprehensive">Comprehensive + Cancel For Any Reason (~8–11%)</option>
          </select>
        </div>
        <div><FieldLabel>Travellers</FieldLabel><input type="number" min={1} max={20} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Premium Range', value: `${formatMoney(lowEstimate, 'USD', 0)} – ${formatMoney(highEstimate, 'USD', 0)}`, sublabel: 'Planning benchmark only', emphasis: true },
          { label: 'Midpoint Estimate', value: formatMoney(midEstimate), sublabel: `${((midEstimate / Math.max(1, tripValue * travellers)) * 100).toFixed(1)}% of insured trip cost` },
          { label: 'Daily Coverage Equivalent', value: formatMoney(midEstimate / Math.max(1, days)), sublabel: `For ${days} days` },
        ]}
      />

      <ToolActionBar onReset={() => { setTripValue(3000); setAge(34); setDays(10); setTier('standard'); setTravellers(1); }} copyText={summary} downloadFilename="travel-insurance-estimate.txt" downloadContent={summary} />
    </div>
  );
}

function PerPersonTripCostTool() {
  const [travellers, setTravellers] = useState(4);
  const [sharedLodging, setSharedLodging] = useState(1200);
  const [sharedCarFuel, setSharedCarFuel] = useState(400);
  const [indivFlight, setIndivFlight] = useState(420);
  const [indivMeals, setIndivMeals] = useState(180);
  const [indivActivities, setIndivActivities] = useState(120);

  const sharedTotal = sharedLodging + sharedCarFuel;
  const sharedEach = sharedTotal / Math.max(1, travellers);
  const indivEach = indivFlight + indivMeals + indivActivities;
  const totalPerPerson = sharedEach + indivEach;
  const groupGrandTotal = totalPerPerson * Math.max(1, travellers);

  const summary = `Per Person Trip Cost\nTravellers: ${travellers}\nShared Costs Split: ${formatMoney(sharedEach)} each (Total shared: ${formatMoney(sharedTotal)})\nIndividual Costs: ${formatMoney(indivEach)} each\nTotal Per Person: ${formatMoney(totalPerPerson)}\nWhole Group Total: ${formatMoney(groupGrandTotal)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Total Travellers</FieldLabel><input type="number" min={1} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Shared Villa / Hotel Total ($)</FieldLabel><input type="number" min={0} value={sharedLodging} onChange={(e) => setSharedLodging(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Shared Car Rental & Fuel ($)</FieldLabel><input type="number" min={0} value={sharedCarFuel} onChange={(e) => setSharedCarFuel(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Individual Flight / Ticket ($)</FieldLabel><input type="number" min={0} value={indivFlight} onChange={(e) => setIndivFlight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Individual Food Budget ($)</FieldLabel><input type="number" min={0} value={indivMeals} onChange={(e) => setIndivMeals(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Individual Passes & Tours ($)</FieldLabel><input type="number" min={0} value={indivActivities} onChange={(e) => setIndivActivities(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Per Person', value: formatMoney(totalPerPerson), sublabel: `${formatMoney(sharedEach)} shared + ${formatMoney(indivEach)} personal`, emphasis: true },
          { label: 'Shared Portion Each', value: formatMoney(sharedEach), sublabel: `From ${formatMoney(sharedTotal)} shared pool` },
          { label: 'Entire Group Total', value: formatMoney(groupGrandTotal), sublabel: `${travellers} travellers combined` },
        ]}
      />

      <ToolActionBar onReset={() => { setTravellers(4); setSharedLodging(1200); setSharedCarFuel(400); setIndivFlight(420); setIndivMeals(180); setIndivActivities(120); }} copyText={summary} downloadFilename="per-person-trip-cost.txt" downloadContent={summary} />
    </div>
  );
}

function TravelSavingsTool() {
  const [target, setTarget] = useState(4200);
  const [saved, setSaved] = useState(600);
  const [months, setMonths] = useState(12);

  const remaining = Math.max(0, target - saved);
  const perMonth = remaining / Math.max(1, months);
  const perWeek = remaining / Math.max(1, months * 4.333);
  const progressPct = target > 0 ? Math.min(100, (saved / target) * 100) : 100;

  const summary = `Travel Savings Plan\nGoal: ${formatMoney(target)} | Saved: ${formatMoney(saved)} (${progressPct.toFixed(1)}%)\nRemaining: ${formatMoney(remaining)} over ${months} months\nSave ${formatMoney(perMonth)}/month or ${formatMoney(perWeek)}/week.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Target Trip Budget ($)</FieldLabel><input type="number" min={0} value={target} onChange={(e) => setTarget(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Already Saved ($)</FieldLabel><input type="number" min={0} value={saved} onChange={(e) => setSaved(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Months Until Departure</FieldLabel><input type="number" min={1} max={120} value={months} onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-[#72828E]">Current Progress</span>
          <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{progressPct.toFixed(1)}% funded</span>
        </div>
        <div className="h-2.5 rounded-full bg-[#E3EDF1] dark:bg-[#1E3E50] overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#0B7285] to-[#14A3A8]" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Required Monthly Savings', value: formatMoney(perMonth), sublabel: `For ${months} months`, emphasis: true },
          { label: 'Weekly Savings Target', value: formatMoney(perWeek), sublabel: `${formatMoney(remaining / Math.max(1, months * 30))}/day` },
          { label: 'Remaining to Save', value: formatMoney(remaining), sublabel: `Goal: ${formatMoney(target)}` },
        ]}
      />

      <ToolActionBar onReset={() => { setTarget(4200); setSaved(600); setMonths(12); }} copyText={summary} downloadFilename="travel-savings-plan.txt" downloadContent={summary} />
    </div>
  );
}

function MultiStopDistanceTool() {
  const [stops, setStops] = useState<string[]>(['DEL', 'DXB', 'LHR']);

  const legs = useMemo(() => {
    const out: { from: string; to: string; km: number }[] = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = AIRPORTS_AND_CITIES.find((c) => c.iata === stops[i]);
      const b = AIRPORTS_AND_CITIES.find((c) => c.iata === stops[i + 1]);
      if (a && b) {
        out.push({ from: `${a.city} (${a.iata})`, to: `${b.city} (${b.iata})`, km: haversineDistanceKm(a.lat, a.lng, b.lat, b.lng) });
      }
    }
    return out;
  }, [stops]);

  const totalKm = legs.reduce((acc, l) => acc + l.km, 0);
  const totalMi = totalKm * 0.621371;
  const totalNm = totalKm / 1.852;

  const summary = [
    'Multi-Stop Trip Distance',
    ...legs.map((l, i) => `Leg ${i + 1}: ${l.from} -> ${l.to}: ${Math.round(l.km)} km`),
    `Total: ${Math.round(totalKm)} km | ${Math.round(totalMi)} mi | ${Math.round(totalNm)} NM`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        {stops.map((code, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="font-num text-xs font-semibold text-[#72828E] w-14">Stop {idx + 1}</span>
            <select
              value={code}
              onChange={(e) => setStops((prev) => prev.map((s, i) => (i === idx ? e.target.value : s)))}
              className={INPUT_CLASS}
            >
              {AIRPORTS_AND_CITIES.map((c) => (
                <option key={c.iata} value={c.iata}>
                  {c.city}, {c.country} ({c.iata})
                </option>
              ))}
            </select>
            {stops.length > 2 && (
              <button
                type="button"
                onClick={() => setStops((prev) => prev.filter((_, i) => i !== idx))}
                className="p-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] text-[#72828E] hover:text-red-500 cursor-pointer"
                aria-label="Remove stop"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
        {stops.length < 6 && (
          <button
            type="button"
            onClick={() => setStops((prev) => [...prev, 'JFK'])}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Another City Stop
          </button>
        )}
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Distance (Kilometers)', value: `${formatNumber(totalKm, 0)} km`, sublabel: `${legs.length} route leg(s)`, emphasis: true },
          { label: 'Total Distance (Miles)', value: `${formatNumber(totalMi, 0)} mi`, sublabel: 'Statute miles' },
          { label: 'Nautical Miles', value: `${formatNumber(totalNm, 0)} NM`, sublabel: 'Great-circle geodesic path' },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
        {legs.map((leg, i) => (
          <div key={i} className="px-4 py-2.5 flex items-center justify-between text-sm">
            <span className="text-[#172C3A] dark:text-[#DCE8F0]">{leg.from} → {leg.to}</span>
            <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{formatNumber(leg.km, 0)} km</span>
          </div>
        ))}
      </div>

      <ToolActionBar onReset={() => setStops(['DEL', 'DXB', 'LHR'])} copyText={summary} downloadFilename="trip-distance.txt" downloadContent={summary} />
    </div>
  );
}

function TravelTipTool() {
  const [region, setRegion] = useState('US');
  const [bill, setBill] = useState(120);
  const [tipPct, setTipPct] = useState(18);
  const [diners, setDiners] = useState(3);

  const guide = TIP_GUIDES[region];
  const tipAmount = bill * (tipPct / 100);
  const totalBill = bill + tipAmount;
  const perPerson = totalBill / Math.max(1, diners);

  const summary = `Travel Tip Summary (${guide.label})\nBill: $${bill.toFixed(2)} | Tip (${tipPct}%): $${tipAmount.toFixed(2)}\nTotal: $${totalBill.toFixed(2)} | Per Person (${diners}): $${perPerson.toFixed(2)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Destination Region</FieldLabel>
          <select
            value={region}
            onChange={(e) => {
              const next = e.target.value;
              setRegion(next);
              setTipPct(TIP_GUIDES[next].suggestedPct);
            }}
            className={INPUT_CLASS}
          >
            {Object.entries(TIP_GUIDES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div><FieldLabel>Bill Amount</FieldLabel><input type="number" min={0} step="0.5" value={bill} onChange={(e) => setBill(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Tip Percentage (%)</FieldLabel><input type="number" min={0} max={50} value={tipPct} onChange={(e) => setTipPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Split Between Diners</FieldLabel><input type="number" min={1} max={30} value={diners} onChange={(e) => setDiners(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Tip Amount', value: formatMoney(tipAmount), sublabel: `${tipPct}% of bill`, emphasis: true },
          { label: 'Total With Tip', value: formatMoney(totalBill), sublabel: `Base bill ${formatMoney(bill)}` },
          { label: 'Per Person', value: formatMoney(perPerson), sublabel: `Split ${diners} ways` },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div><span className="text-[#72828E] block">Restaurants ({guide.label})</span><strong className="text-[#172C3A] dark:text-white mt-0.5 block">{guide.restaurant}</strong></div>
        <div><span className="text-[#72828E] block">Taxis</span><strong className="text-[#172C3A] dark:text-white mt-0.5 block">{guide.taxi}</strong></div>
        <div><span className="text-[#72828E] block">Hotel Housekeeping</span><strong className="text-[#172C3A] dark:text-white mt-0.5 block">{guide.hotel}</strong></div>
      </div>

      <ToolActionBar onReset={() => { setRegion('US'); setBill(120); setTipPct(18); setDiners(3); }} copyText={summary} downloadFilename="travel-tip.txt" downloadContent={summary} />
    </div>
  );
}

function HotelPricePerNightTool() {
  const [currency, setCurrency] = useState('USD');
  const [totalBill, setTotalBill] = useState(940);
  const [extraFees, setExtraFees] = useState(60);
  const [nights, setNights] = useState(5);
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(2);

  const safeNights = Math.max(1, nights);
  const safeRooms = Math.max(1, rooms);
  const safeGuests = Math.max(1, guests);
  const grandTotal = Math.max(0, totalBill) + Math.max(0, extraFees);
  const perNight = grandTotal / (safeNights * safeRooms);
  const perGuestPerNight = perNight / safeGuests;

  const summary = `Hotel Price Per Night (${currency})\nTotal Bill: ${formatMoney(grandTotal, currency)}\nAll-In Per Room/Night: ${formatMoney(perNight, currency)}\nPer Guest/Night: ${formatMoney(perGuestPerNight, currency)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Total Quoted Stay Bill</FieldLabel><input type="number" min={0} value={totalBill} onChange={(e) => setTotalBill(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Extra Cleaning / City Fees</FieldLabel><input type="number" min={0} value={extraFees} onChange={(e) => setExtraFees(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Total Nights</FieldLabel><input type="number" min={1} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rooms Booked</FieldLabel><input type="number" min={1} value={rooms} onChange={(e) => setRooms(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Total Guests</FieldLabel><input type="number" min={1} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'All-In Price Per Night', value: formatMoney(perNight, currency), sublabel: `Across ${safeRooms} room(s) × ${safeNights} nights`, emphasis: true },
          { label: 'Cost Per Guest / Night', value: formatMoney(perGuestPerNight, currency), sublabel: `Shared by ${safeGuests} guest(s)` },
          { label: 'Total Checkout Amount', value: formatMoney(grandTotal, currency), sublabel: `Includes ${formatMoney(extraFees, currency)} extra fees` },
        ]}
      />

      <ToolActionBar onReset={() => { setTotalBill(940); setExtraFees(60); setNights(5); setRooms(1); setGuests(2); }} copyText={summary} downloadFilename="hotel-price-per-night.txt" downloadContent={summary} />
    </div>
  );
}

function RoomSharingCostTool() {
  const [currency, setCurrency] = useState('USD');
  const [roomTotal, setRoomTotal] = useState(1200);
  const [guests, setGuests] = useState([
    { id: '1', name: 'Guest 1', nights: 4 },
    { id: '2', name: 'Guest 2', nights: 4 },
    { id: '3', name: 'Guest 3', nights: 2 },
  ]);

  const totalGuestNights = guests.reduce((acc, g) => acc + Math.max(0, g.nights), 0);
  const breakdown = guests.map((g) => {
    const share = totalGuestNights > 0 ? (Math.max(0, roomTotal) * Math.max(0, g.nights)) / totalGuestNights : 0;
    return { ...g, share };
  });

  const summary = [
    `Room Sharing Split (${currency}) – Total: ${formatMoney(roomTotal, currency)}`,
    ...breakdown.map((b) => `- ${b.name} (${b.nights} nights): ${formatMoney(b.share, currency)}`),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Total Room / Villa Cost</FieldLabel><input type="number" min={0} value={roomTotal} onChange={(e) => setRoomTotal(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => setGuests((prev) => [...prev, { id: String(Date.now()), name: `Guest ${prev.length + 1}`, nights: 2 }])}
            className="w-full h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Guest
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {breakdown.map((g) => (
          <div key={g.id} className="grid grid-cols-12 gap-2 sm:gap-3 items-center">
            <input
              type="text"
              value={g.name}
              onChange={(e) => setGuests((prev) => prev.map((x) => x.id === g.id ? { ...x, name: e.target.value } : x))}
              className={`${INPUT_CLASS} col-span-5`}
            />
            <input
              type="number"
              min={1}
              value={g.nights}
              onChange={(e) => setGuests((prev) => prev.map((x) => x.id === g.id ? { ...x, nights: Math.max(0, Number(e.target.value)) } : x))}
              aria-label={`${g.name} nights`}
              className={`${INPUT_CLASS} col-span-3 font-num`}
            />
            <div className="col-span-3 text-right font-num text-sm font-bold text-[#0284C7] dark:text-[#67E8F9] truncate">
              {formatMoney(g.share, currency)}
            </div>
            <button
              type="button"
              disabled={guests.length <= 2}
              onClick={() => setGuests((prev) => prev.filter((x) => x.id !== g.id))}
              aria-label="Remove guest"
              className="col-span-1 h-10 flex items-center justify-center rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] text-[#486581] hover:text-red-500 disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Room Cost', value: formatMoney(roomTotal, currency), emphasis: true },
          { label: 'Total Guest-Nights', value: String(totalGuestNights), sublabel: `${guests.length} guests` },
          { label: 'Cost Per Guest-Night', value: formatMoney(totalGuestNights > 0 ? roomTotal / totalGuestNights : 0, currency) },
        ]}
      />

      <ToolActionBar onReset={() => { setRoomTotal(1200); setGuests([{ id: '1', name: 'Guest 1', nights: 4 }, { id: '2', name: 'Guest 2', nights: 4 }, { id: '3', name: 'Guest 3', nights: 2 }]); }} copyText={summary} downloadFilename="room-sharing-cost.txt" downloadContent={summary} />
    </div>
  );
}

function HotelStayBudgetTool() {
  const [currency, setCurrency] = useState('USD');
  const [totalBudget, setTotalBudget] = useState(1000);
  const [nights, setNights] = useState(5);
  const [rooms, setRooms] = useState(1);
  const [taxPct, setTaxPct] = useState(12);
  const [feePerNight, setFeePerNight] = useState(10);

  const safeSlots = Math.max(1, nights) * Math.max(1, rooms);
  const allInPerNight = Math.max(0, totalBudget) / safeSlots;
  const maxBaseRate = Math.max(0, (allInPerNight - Math.max(0, feePerNight)) / (1 + Math.max(0, taxPct) / 100));

  const summary = `Hotel Stay Budget (${currency})\nTotal Lodging Budget: ${formatMoney(totalBudget, currency)}\nMax All-In / Room / Night: ${formatMoney(allInPerNight, currency)}\nMax Base Listed Rate (before ${taxPct}% tax & ${formatMoney(feePerNight, currency)} fee): ${formatMoney(maxBaseRate, currency)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Total Lodging Budget Cap</FieldLabel><input type="number" min={0} value={totalBudget} onChange={(e) => setTotalBudget(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Nights</FieldLabel><input type="number" min={1} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rooms Needed</FieldLabel><input type="number" min={1} value={rooms} onChange={(e) => setRooms(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Expected Hotel Tax / VAT (%)</FieldLabel><input type="number" min={0} max={50} step="0.5" value={taxPct} onChange={(e) => setTaxPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>City / Resort Fee per Night</FieldLabel><input type="number" min={0} value={feePerNight} onChange={(e) => setFeePerNight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Max Base Room Rate / Night', value: formatMoney(maxBaseRate, currency), sublabel: 'Before taxes & nightly fees', emphasis: true },
          { label: 'All-In Budget / Room / Night', value: formatMoney(allInPerNight, currency), sublabel: `${nights} nights × ${rooms} room(s)` },
          { label: 'Est. Taxes & Fees Reserve', value: formatMoney(Math.max(0, totalBudget - maxBaseRate * safeSlots), currency) },
        ]}
      />

      <ToolActionBar onReset={() => { setTotalBudget(1000); setNights(5); setRooms(1); setTaxPct(12); setFeePerNight(10); }} copyText={summary} downloadFilename="hotel-stay-budget.txt" downloadContent={summary} />
    </div>
  );
}

function PublicTransportBudgetTool() {
  const [currency, setCurrency] = useState('USD');
  const [days, setDays] = useState(5);
  const [ridesPerDay, setRidesPerDay] = useState(4);
  const [singleFare, setSingleFare] = useState(2.8);
  const [passPrice, setPassPrice] = useState(38);
  const [airportTransfer, setAirportTransfer] = useState(18);
  const [travellers, setTravellers] = useState(1);

  const payPerRide = Math.max(1, days) * Math.max(0, ridesPerDay) * Math.max(0, singleFare) * Math.max(1, travellers);
  const passTotal = Math.max(0, passPrice) * Math.max(1, travellers);
  const transfersTotal = Math.max(0, airportTransfer) * Math.max(1, travellers);
  const bestOption = passTotal < payPerRide ? 'Transit Pass' : 'Pay-Per-Ride';
  const savings = Math.abs(payPerRide - passTotal);
  const recommendedTotal = Math.min(payPerRide, passTotal) + transfersTotal;

  const summary = `Public Transport Budget (${currency})\nPay-Per-Ride: ${formatMoney(payPerRide, currency)}\nUnlimited Pass: ${formatMoney(passTotal, currency)}\nAirport Transfers: ${formatMoney(transfersTotal, currency)}\nBest Option: ${bestOption} (saves ${formatMoney(savings, currency)})\nRecommended Total: ${formatMoney(recommendedTotal, currency)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Days in City</FieldLabel><input type="number" min={1} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Avg Rides per Day</FieldLabel><input type="number" min={0} value={ridesPerDay} onChange={(e) => setRidesPerDay(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Single Ticket Fare</FieldLabel><input type="number" min={0} step="0.1" value={singleFare} onChange={(e) => setSingleFare(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Multi-Day Pass Price (per person)</FieldLabel><input type="number" min={0} value={passPrice} onChange={(e) => setPassPrice(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Round-Trip Airport Rail/Bus</FieldLabel><input type="number" min={0} value={airportTransfer} onChange={(e) => setAirportTransfer(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Travellers</FieldLabel><input type="number" min={1} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Recommended Option', value: bestOption, sublabel: `Saves ${formatMoney(savings, currency)}`, emphasis: true },
          { label: 'Pay-Per-Ride Total', value: formatMoney(payPerRide + transfersTotal, currency), sublabel: `Includes ${formatMoney(transfersTotal, currency)} airport transfer` },
          { label: 'Pass Option Total', value: formatMoney(passTotal + transfersTotal, currency), sublabel: `Includes ${formatMoney(transfersTotal, currency)} airport transfer` },
        ]}
      />

      <ToolActionBar onReset={() => { setDays(5); setRidesPerDay(4); setSingleFare(2.8); setPassPrice(38); setAirportTransfer(18); setTravellers(1); }} copyText={summary} downloadFilename="public-transport-budget.txt" downloadContent={summary} />
    </div>
  );
}

interface ExpenseEntry {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}

const EXPENSE_STORAGE_KEY = 'rtb-expense-tracker-v1';

function TravelExpenseTrackerTool() {
  const [currency, setCurrency] = useState('USD');
  const [budgetTarget, setBudgetTarget] = useState(2000);
  const [items, setItems] = useState<ExpenseEntry[]>(() => {
    try {
      const saved = localStorage.getItem(EXPENSE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [
      { id: 'seed-1', title: 'Airport Express Train', category: 'Transport', amount: 24, date: new Date().toISOString().slice(0, 10) },
      { id: 'seed-2', title: 'Welcome Dinner', category: 'Food', amount: 58, date: new Date().toISOString().slice(0, 10) },
    ];
  });
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');

  const persist = (next: ExpenseEntry[]) => {
    setItems(next);
    try {
      localStorage.setItem(EXPENSE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const addItem = () => {
    const val = Number(amount);
    if (!title.trim() || !Number.isFinite(val) || val <= 0) return;
    const next: ExpenseEntry[] = [
      { id: String(Date.now()), title: title.trim(), category, amount: val, date: new Date().toISOString().slice(0, 10) },
      ...items,
    ];
    persist(next);
    setTitle('');
    setAmount('');
  };

  const totalSpent = items.reduce((acc, x) => acc + Math.max(0, x.amount), 0);
  const remaining = budgetTarget - totalSpent;

  const summary = [
    `RajTravelBox Travel Expense Tracker (${currency})`,
    `Budget Target: ${formatMoney(budgetTarget, currency)} | Spent: ${formatMoney(totalSpent, currency)} | Remaining: ${formatMoney(remaining, currency)}`,
    '',
    ...items.map((i) => `- [${i.date}] ${i.category}: ${i.title} — ${formatMoney(i.amount, currency)}`),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            {SUPPORTED_CURRENCIES.slice(0, 12).map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Trip Budget Target</FieldLabel>
          <input type="number" min={0} value={budgetTarget} onChange={(e) => setBudgetTarget(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div className="sm:col-span-2 flex items-end text-xs text-[#486581] dark:text-[#9FC5E0] pb-2">
          Entries are stored locally in your browser (localStorage) — never uploaded to a server.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] p-4">
        <div className="sm:col-span-5">
          <FieldLabel>Expense Description</FieldLabel>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Museum ticket, Metro card" className={INPUT_CLASS} />
        </div>
        <div className="sm:col-span-3">
          <FieldLabel>Category</FieldLabel>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={INPUT_CLASS}>
            {['Flights', 'Hotel', 'Food', 'Transport', 'Activities', 'Shopping', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <FieldLabel>Amount</FieldLabel>
          <input type="number" min={0} step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className={`${INPUT_CLASS} font-num`} />
        </div>
        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={addItem}
            className="w-full h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Recorded Spend', value: formatMoney(totalSpent, currency), sublabel: `${items.length} item(s)`, emphasis: true },
          { label: remaining >= 0 ? 'Budget Remaining' : 'Over Budget By', value: formatMoney(Math.abs(remaining), currency), sublabel: `Target ${formatMoney(budgetTarget, currency)}` },
          { label: 'Average Expense', value: formatMoney(items.length > 0 ? totalSpent / items.length : 0, currency) },
        ]}
      />

      <div className="rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] divide-y divide-[#BAE6FD]/60 dark:divide-[#1B4263] overflow-hidden">
        {items.length === 0 ? (
          <p className="p-6 text-center text-sm text-[#486581] dark:text-[#9FC5E0]">No expenses recorded yet. Add your first trip expense above.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-3 bg-white dark:bg-[#0F2940]">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#102A43] dark:text-white truncate">{item.title}</div>
                <div className="text-xs text-[#486581] dark:text-[#9FC5E0]">{item.category} · {item.date}</div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-num text-sm font-bold text-[#0284C7] dark:text-[#67E8F9]">{formatMoney(item.amount, currency)}</span>
                <button
                  type="button"
                  aria-label={`Delete ${item.title}`}
                  onClick={() => persist(items.filter((x) => x.id !== item.id))}
                  className="p-1.5 rounded-lg text-[#486581] hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ToolActionBar onReset={() => persist([])} copyText={summary} downloadFilename="travel-expenses.txt" downloadContent={summary} />
    </div>
  );
}
