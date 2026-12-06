import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { AIRPORTS_AND_CITIES } from '../data/airportsAndCities';
import { COUNTRIES_DATA } from '../data/countriesData';
import { fetchLiveWeather, geocodeLocation, LiveWeatherResponse } from '../services/travelApis';
import {
  daysBetweenDates,
  formatDateInZone,
  formatMinutesToHm,
  formatTimeInZone,
  getTimezoneOffsetHours,
} from '../utils/travelMath';
import { DataSourceNotice, FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

export function PackingTimeToolsEngine({ slug }: Props) {
  switch (slug) {
    // Category E: Packing & Luggage
    case 'packing-list-generator':
    case 'family-packing-list':
    case 'business-packing-list':
      return <SmartPackingGenerator mode={slug === 'family-packing-list' ? 'family' : slug === 'business-packing-list' ? 'business' : 'general'} />;
    case 'luggage-weight-converter':
      return <LuggageWeightConverter />;
    case 'baggage-weight-calculator':
      return <ItemizedBaggageWeight />;
    case 'suitcase-size-calculator':
      return <SuitcaseSizeChecker />;
    case 'travel-essentials-checklist':
      return <TravelEssentialsChecklist />;
    case 'travel-clothing-planner':
      return <ClothingCapsulePlanner />;
    case 'luggage-volume-calculator':
      return <LuggageVolumeTool />;
    case 'trip-packing-planner':
      return <BagDistributionPlanner />;

    // Category F: Time & World Clock
    case 'world-clock':
      return <WorldClockTool />;
    case 'time-zone-converter':
      return <TimeZoneConverterTool />;
    case 'meeting-time-planner':
      return <MeetingOverlapTool />;
    case 'jet-lag-calculator':
      return <JetLagCalculatorTool />;
    case 'country-time-finder':
      return <CountryTimeFinderTool />;
    case 'utc-converter':
      return <UtcConverterTool />;
    case 'date-difference-calculator':
      return <DateDiffTool />;
    case 'international-date-calculator':
      return <DateOffsetTool />;
    case 'sunrise-sunset-finder':
    case 'daylight-hours-calculator':
      return <SolarDaylightTool focus={slug === 'daylight-hours-calculator' ? 'daylight' : 'sunrise'} />;
    default:
      return <SmartPackingGenerator mode="general" />;
  }
}

function SmartPackingGenerator({ mode }: { mode: 'general' | 'family' | 'business' }) {
  const [days, setDays] = useState(mode === 'business' ? 4 : 7);
  const [climate, setClimate] = useState<'warm' | 'mild' | 'cold'>('mild');
  const [adults, setAdults] = useState(mode === 'family' ? 2 : 1);
  const [kids, setKids] = useState(mode === 'family' ? 2 : 0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const items = useMemo(() => {
    const people = Math.max(1, adults + kids);
    const tops = Math.min(days + 1, 8) * people;
    const bottoms = Math.max(2, Math.ceil(days / 3)) * people;
    const base: { group: string; text: string }[] = [
      { group: 'Documents & Money', text: `Passports (${people}), visa copies, boarding passes, travel insurance` },
      { group: 'Documents & Money', text: 'Two payment cards (different networks) + small local emergency cash' },
      { group: 'Clothing', text: `${tops} breathable tops / shirts` },
      { group: 'Clothing', text: `${bottoms} trousers / shorts / skirts` },
      { group: 'Clothing', text: `${(days + 1) * people} pairs of underwear & socks` },
      { group: 'Clothing', text: 'Comfortable walking shoes + lightweight sleepwear' },
      { group: 'Tech & Power', text: 'Universal travel power adapter + multi-port USB-C charger' },
      { group: 'Tech & Power', text: 'Power bank (keep strictly in carry-on) + phone charging cables' },
      { group: 'Toiletries & Health', text: 'Under-100ml liquids bag: toothbrush, toothpaste, sunscreen, prescription meds' },
    ];

    if (climate === 'warm') {
      base.push({ group: 'Climate Gear', text: 'UV sunglasses, sun hat, swimwear, lightweight linen layer' });
    } else if (climate === 'cold') {
      base.push({ group: 'Climate Gear', text: 'Insulated packable jacket, thermal base layers, warm beanie & gloves' });
    } else {
      base.push({ group: 'Climate Gear', text: 'Compact umbrella / packable rain shell & versatile sweater' });
    }

    if (mode === 'business') {
      base.push({ group: 'Business Gear', text: `${Math.min(days, 5)} wrinkle-resistant dress shirts + tailored blazer` });
      base.push({ group: 'Business Gear', text: 'Laptop, charger, HDMI/USB-C presentation dongle & noise-cancelling earbuds' });
    }
    if (mode === 'family') {
      base.push({ group: 'Family & Kids', text: 'Kids transit snacks, refillable water bottles, compact travel games/headphones' });
      base.push({ group: 'Family & Kids', text: 'Pediatric thermometer, band-aids, motion sickness relief & wet wipes' });
    }
    return base;
  }, [days, climate, adults, kids, mode]);

  const done = items.filter((it) => checked[it.text]).length;
  const summary = [
    `RajTravelBox Packing List (${days} days, ${climate} climate)`,
    ...items.map((it) => `[${checked[it.text] ? 'x' : ' '}] (${it.group}) ${it.text}`),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Trip Duration (Days)</FieldLabel><input type="number" min={1} max={60} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Destination Climate</FieldLabel>
          <select value={climate} onChange={(e) => setClimate(e.target.value as 'warm' | 'mild' | 'cold')} className={INPUT_CLASS}>
            <option value="warm">Warm / Tropical (24°C+)</option>
            <option value="mild">Mild / Layered (12°C–23°C)</option>
            <option value="cold">Cold / Winter (&lt;12°C)</option>
          </select>
        </div>
        <div><FieldLabel>Adults</FieldLabel><input type="number" min={1} max={12} value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Children</FieldLabel><input type="number" min={0} max={10} value={kids} onChange={(e) => setKids(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-[#172C3A] dark:text-white">Interactive Checklist</span>
        <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{done} / {items.length} packed</span>
      </div>

      <div className="space-y-2">
        {items.map((it) => (
          <label key={it.text} className="flex items-start gap-3 p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] cursor-pointer hover:border-[#14A3A8]">
            <input type="checkbox" checked={!!checked[it.text]} onChange={() => setChecked((p) => ({ ...p, [it.text]: !p[it.text] }))} className="mt-0.5 w-4 h-4 accent-[#0B7285]" />
            <div className="text-sm">
              <span className="text-xs font-medium text-[#72828E] block">{it.group}</span>
              <span className={checked[it.text] ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-[#DCE8F0]'}>{it.text}</span>
            </div>
          </label>
        ))}
      </div>

      <ToolActionBar onReset={() => { setChecked({}); setDays(mode === 'business' ? 4 : 7); }} copyText={summary} downloadFilename="packing-list.txt" downloadContent={summary} />
    </div>
  );
}

function LuggageWeightConverter() {
  const [val, setVal] = useState(23);
  const [unit, setUnit] = useState<'kg' | 'lb' | 'oz'>('kg');

  const kg = unit === 'kg' ? val : unit === 'lb' ? val * 0.453592 : val * 0.0283495;
  const lb = kg * 2.20462;
  const oz = lb * 16;

  const summary = `Luggage Weight Conversion\n${kg.toFixed(2)} kg = ${lb.toFixed(2)} lb = ${oz.toFixed(1)} oz`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Luggage Weight</FieldLabel><input type="number" min={0} step="0.1" value={val} onChange={(e) => setVal(Math.max(0, Number(e.target.value)))} className={`${INPUT_CLASS} font-num`} /></div>
        <div>
          <FieldLabel>Input Unit</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'kg' | 'lb' | 'oz')} className={INPUT_CLASS}>
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
            <option value="oz">Ounces (oz)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Kilograms (kg)', value: `${kg.toFixed(2)} kg`, sublabel: kg <= 7 ? 'Fits strict 7 kg cabin' : kg <= 23 ? 'Fits standard 23 kg checked' : 'Check heavy bag fees', emphasis: true },
          { label: 'Pounds (lb)', value: `${lb.toFixed(2)} lb`, sublabel: lb <= 50 ? 'Under 50 lb US limit' : 'Exceeds 50 lb standard' },
          { label: 'Ounces (oz)', value: `${oz.toFixed(0)} oz` },
        ]}
      />

      <ToolActionBar onReset={() => { setVal(23); setUnit('kg'); }} copyText={summary} downloadFilename="luggage-weight.txt" downloadContent={summary} />
    </div>
  );
}

const PACK_WEIGHT_ITEMS = [
  { id: 'shell', name: 'Empty Carry-On / Suitcase Shell', unitKg: 2.6, defaultQty: 1 },
  { id: 'shirts', name: 'T-Shirts / Tops', unitKg: 0.2, defaultQty: 5 },
  { id: 'pants', name: 'Jeans / Trousers', unitKg: 0.65, defaultQty: 2 },
  { id: 'jacket', name: 'Jacket / Sweater', unitKg: 0.75, defaultQty: 1 },
  { id: 'shoes', name: 'Extra Pair of Shoes', unitKg: 0.9, defaultQty: 1 },
  { id: 'laptop', name: 'Laptop & Charger', unitKg: 1.6, defaultQty: 1 },
  { id: 'toiletries', name: 'Toiletry Pouch', unitKg: 0.65, defaultQty: 1 },
];

function ItemizedBaggageWeight() {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(PACK_WEIGHT_ITEMS.map((i) => [i.id, i.defaultQty]))
  );
  const [limitKg, setLimitKg] = useState(10);

  const totalKg = PACK_WEIGHT_ITEMS.reduce((acc, it) => acc + (counts[it.id] || 0) * it.unitKg, 0);
  const totalLb = totalKg * 2.20462;
  const remaining = limitKg - totalKg;

  const summary = [
    `Itemized Baggage Weight Estimate`,
    ...PACK_WEIGHT_ITEMS.map((i) => `- ${i.name} × ${counts[i.id] || 0} = ${((counts[i.id] || 0) * i.unitKg).toFixed(2)} kg`),
    `Total: ${totalKg.toFixed(2)} kg (${totalLb.toFixed(1)} lb) vs ${limitKg} kg limit`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <FieldLabel>Target Airline Limit (kg)</FieldLabel>
        <input type="number" min={5} max={35} value={limitKg} onChange={(e) => setLimitKg(Math.max(5, Number(e.target.value)))} className={INPUT_CLASS} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PACK_WEIGHT_ITEMS.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924]">
            <div>
              <div className="text-sm font-medium text-[#172C3A] dark:text-white">{item.name}</div>
              <div className="font-num text-xs text-[#72828E]">~{item.unitKg} kg each</div>
            </div>
            <input
              type="number"
              min={0}
              max={20}
              value={counts[item.id] || 0}
              onChange={(e) => setCounts((p) => ({ ...p, [item.id]: Math.max(0, Number(e.target.value)) }))}
              className="w-20 rounded-lg border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-2.5 py-1.5 text-sm font-num text-center"
            />
          </div>
        ))}
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Packed Weight', value: `${totalKg.toFixed(2)} kg`, sublabel: `${totalLb.toFixed(1)} lb`, emphasis: true },
          { label: 'Remaining Allowance', value: `${remaining >= 0 ? '+' : ''}${remaining.toFixed(2)} kg`, sublabel: remaining >= 0 ? 'Within target limit' : 'Over limit — remove items' },
          { label: 'Utilization', value: `${Math.round((totalKg / Math.max(1, limitKg)) * 100)}%` },
        ]}
      />

      <ToolActionBar
        onReset={() => setCounts(Object.fromEntries(PACK_WEIGHT_ITEMS.map((i) => [i.id, i.defaultQty])))}
        copyText={summary}
        downloadFilename="baggage-weight-breakdown.txt"
        downloadContent={summary}
      />
    </div>
  );
}

function SuitcaseSizeChecker() {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [h, setH] = useState(55);
  const [w, setW] = useState(38);
  const [d, setD] = useState(22);

  const factor = unit === 'cm' ? 1 : 2.54;
  const hCm = h * factor;
  const wCm = w * factor;
  const dCm = d * factor;
  const linearCm = hCm + wCm + dCm;
  const linearIn = linearCm / 2.54;

  const fitsIataCarryOn = hCm <= 56 && wCm <= 45 && dCm <= 25 && linearCm <= 118;
  const fitsBudgetUnderseat = hCm <= 40 && wCm <= 30 && dCm <= 20;
  const fitsStandardChecked = linearCm <= 158;

  const summary = `Suitcase Size Compliance\nDimensions: ${hCm.toFixed(1)} × ${wCm.toFixed(1)} × ${dCm.toFixed(1)} cm\nLinear Total: ${linearCm.toFixed(1)} cm (${linearIn.toFixed(1)} in)\nUnder-Seat Budget Bag: ${fitsBudgetUnderseat ? 'Pass' : 'Too Large'} | Full-Service Carry-On: ${fitsIataCarryOn ? 'Pass' : 'Check Carrier'} | Checked (158 cm): ${fitsStandardChecked ? 'Pass' : 'Oversize'}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Unit</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'cm' | 'in')} className={INPUT_CLASS}>
            <option value="cm">Centimeters (cm)</option>
            <option value="in">Inches (in)</option>
          </select>
        </div>
        <div><FieldLabel>Height ({unit})</FieldLabel><input type="number" min={1} value={h} onChange={(e) => setH(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Width ({unit})</FieldLabel><input type="number" min={1} value={w} onChange={(e) => setW(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Depth ({unit})</FieldLabel><input type="number" min={1} value={d} onChange={(e) => setD(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Linear Dimension', value: `${linearCm.toFixed(1)} cm`, sublabel: `${linearIn.toFixed(1)} linear inches`, emphasis: true },
          { label: 'Full-Service Carry-On', value: fitsIataCarryOn ? 'Compliant' : 'Exceeds Typical Cabin', sublabel: 'Benchmark: ≤ 56×45×25 cm' },
          { label: 'Standard Checked (158 cm)', value: fitsStandardChecked ? 'Compliant' : 'Oversize Fee Risk', sublabel: 'Standard 62 linear in limit' },
        ]}
      />

      <ToolActionBar onReset={() => { setUnit('cm'); setH(55); setW(38); setD(22); }} copyText={summary} downloadFilename="suitcase-size-check.txt" downloadContent={summary} />
    </div>
  );
}

const ESSENTIALS = [
  'Passport (valid 6+ months beyond return date)',
  'Printed & offline PDF copies of visa, flights, and hotel address',
  'Two separate bank cards + small local currency cash',
  'International travel health insurance card & emergency hotline',
  'Prescription medication in original labelled containers (carry-on)',
  'Universal plug adapter & portable power bank (under 100Wh)',
  'Unlocked smartphone / eSIM or international roaming configured',
  'Offline city maps & language translation pack downloaded',
];

function TravelEssentialsChecklist() {
  const [checked, setChecked] = useState<Record<number, boolean>>({ 0: true });
  const done = Object.values(checked).filter(Boolean).length;
  const summary = ESSENTIALS.map((e, i) => `[${checked[i] ? 'x' : ' '}] ${e}`).join('\n');

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-[#172C3A] dark:text-white">Core International Departure Essentials</span>
        <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{done} / {ESSENTIALS.length} verified</span>
      </div>
      <div className="space-y-2">
        {ESSENTIALS.map((e, i) => (
          <label key={i} className="flex items-center gap-3 p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] cursor-pointer">
            <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked((p) => ({ ...p, [i]: !p[i] }))} className="w-4 h-4 accent-[#0B7285]" />
            <span className={`text-sm ${checked[i] ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-[#DCE8F0]'}`}>{e}</span>
          </label>
        ))}
      </div>
      <ToolActionBar onReset={() => setChecked({})} copyText={summary} downloadFilename="travel-essentials.txt" downloadContent={summary} />
    </div>
  );
}

function ClothingCapsulePlanner() {
  const [days, setDays] = useState(14);
  const [laundryInterval, setLaundryInterval] = useState(7);
  const effectiveDays = Math.min(days, laundryInterval) + 1;

  const tops = effectiveDays;
  const bottoms = Math.max(2, Math.ceil(effectiveDays / 3));
  const underwear = effectiveDays + 1;
  const outerLayers = effectiveDays >= 5 ? 2 : 1;

  const summary = `Travel Capsule Wardrobe (${days} days, laundry every ${laundryInterval} days)\nTops: ${tops} | Bottoms: ${bottoms} | Underwear & Socks: ${underwear} | Outer Layers: ${outerLayers} | Shoes: 2 pairs`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Total Trip Days</FieldLabel><input type="number" min={1} max={90} value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Laundry Cycle (Wash Every N Days)</FieldLabel><input type="number" min={3} max={30} value={laundryInterval} onChange={(e) => setLaundryInterval(Math.max(3, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Tops / Shirts', value: `${tops} pieces`, sublabel: `Based on ${effectiveDays} effective days`, emphasis: true },
          { label: 'Bottoms (Pants / Shorts)', value: `${bottoms} pieces`, sublabel: '1 bottom per ~3 wears' },
          { label: 'Underwear & Socks', value: `${underwear} pairs`, sublabel: `${outerLayers} outer layer(s) · 2 pairs of shoes` },
        ]}
      />

      <ToolActionBar onReset={() => { setDays(14); setLaundryInterval(7); }} copyText={summary} downloadFilename="clothing-capsule.txt" downloadContent={summary} />
    </div>
  );
}

function LuggageVolumeTool() {
  const [h, setH] = useState(55);
  const [w, setW] = useState(40);
  const [d, setD] = useState(20);

  const grossLiters = (h * w * d) / 1000;
  const usableLiters = grossLiters * 0.9;
  const cubicIn = grossLiters * 61.0237;
  const recTrip = usableLiters < 30 ? 'Weekend (1–3 days)' : usableLiters < 55 ? 'Carry-On Trip (4–7 days)' : usableLiters < 85 ? 'Extended Trip (1–2 weeks)' : 'Long Haul / Family (2+ weeks)';

  const summary = `Luggage Volume\nDimensions: ${h} × ${w} × ${d} cm\nGross Volume: ${grossLiters.toFixed(1)} L | Usable Interior: ~${usableLiters.toFixed(1)} L (${cubicIn.toFixed(0)} cu in)\nBest For: ${recTrip}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Height (cm)</FieldLabel><input type="number" min={5} value={h} onChange={(e) => setH(Math.max(5, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Width (cm)</FieldLabel><input type="number" min={5} value={w} onChange={(e) => setW(Math.max(5, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Depth (cm)</FieldLabel><input type="number" min={5} value={d} onChange={(e) => setD(Math.max(5, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Usable Capacity', value: `${usableLiters.toFixed(1)} L`, sublabel: `Gross exterior box: ${grossLiters.toFixed(1)} L`, emphasis: true },
          { label: 'Cubic Inches', value: `${cubicIn.toFixed(0)} in³` },
          { label: 'Recommended Trip Span', value: recTrip },
        ]}
      />

      <ToolActionBar onReset={() => { setH(55); setW(40); setD(20); }} copyText={summary} downloadFilename="luggage-volume.txt" downloadContent={summary} />
    </div>
  );
}

function BagDistributionPlanner() {
  const [items, setItems] = useState<{ id: string; name: string; bag: 'Personal' | 'Carry-On' | 'Checked' }[]>([
    { id: '1', name: 'Passport, Wallet & Boarding Pass', bag: 'Personal' },
    { id: '2', name: 'Laptop & Lithium Power Bank', bag: 'Personal' },
    { id: '3', name: '2 Days Spare Clothes & Meds', bag: 'Carry-On' },
    { id: '4', name: 'Main Wardrobe & Full-Size Toiletries', bag: 'Checked' },
  ]);
  const [newName, setNewName] = useState('');
  const [newBag, setNewBag] = useState<'Personal' | 'Carry-On' | 'Checked'>('Carry-On');

  const add = () => {
    if (!newName.trim()) return;
    setItems((p) => [...p, { id: String(Date.now()), name: newName.trim(), bag: newBag }]);
    setNewName('');
  };

  const summary = ['Personal', 'Carry-On', 'Checked']
    .map((bag) => `${bag}:\n${items.filter((i) => i.bag === bag).map((i) => `- ${i.name}`).join('\n') || '- (Empty)'}`)
    .join('\n\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Add item to assign..." className={`${INPUT_CLASS} sm:col-span-6`} />
        <select value={newBag} onChange={(e) => setNewBag(e.target.value as 'Personal' | 'Carry-On' | 'Checked')} className={`${INPUT_CLASS} sm:col-span-4`}>
          <option value="Personal">Personal Item (Under-Seat)</option>
          <option value="Carry-On">Carry-On Overhead</option>
          <option value="Checked">Checked Suitcase</option>
        </select>
        <button type="button" onClick={add} className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold py-2.5 cursor-pointer">
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(['Personal', 'Carry-On', 'Checked'] as const).map((bag) => (
          <div key={bag} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 space-y-2">
            <h3 className="text-sm font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{bag} Bag</h3>
            <ul className="space-y-1.5 text-sm text-[#172C3A] dark:text-[#DCE8F0]">
              {items.filter((i) => i.bag === bag).map((i) => (
                <li key={i.id} className="flex justify-between items-center gap-2">
                  <span>{i.name}</span>
                  <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== i.id))} className="text-xs text-[#72828E] hover:text-red-500 cursor-pointer">×</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ToolActionBar copyText={summary} downloadFilename="trip-bag-distribution.txt" downloadContent={summary} />
    </div>
  );
}

// CATEGORY F: TIME & WORLD CLOCK
const CLOCK_HUBS = [
  { city: 'New York', tz: 'America/New_York' },
  { city: 'London', tz: 'Europe/London' },
  { city: 'Paris', tz: 'Europe/Paris' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
  { city: 'New Delhi', tz: 'Asia/Kolkata' },
  { city: 'Singapore', tz: 'Asia/Singapore' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' },
  { city: 'Sydney', tz: 'Australia/Sydney' },
];

function WorldClockTool() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const summary = CLOCK_HUBS.map((h) => `${h.city}: ${formatTimeInZone(h.tz, now)} (${formatDateInZone(h.tz, now)})`).join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CLOCK_HUBS.map((h) => {
          const offset = getTimezoneOffsetHours(h.tz, now);
          return (
            <div key={h.city} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4">
              <div className="flex items-center justify-between text-xs text-[#72828E]">
                <span className="font-semibold text-[#172C3A] dark:text-white">{h.city}</span>
                <span className="font-num">UTC{offset >= 0 ? '+' : ''}{offset}</span>
              </div>
              <div className="font-num text-xl font-bold text-[#0B7285] dark:text-[#5EEAD4] mt-2">{formatTimeInZone(h.tz, now)}</div>
              <div className="text-xs text-[#72828E] mt-1">{formatDateInZone(h.tz, now)}</div>
            </div>
          );
        })}
      </div>
      <DataSourceNotice source="Browser Intl IANA Time Zone Database (DST-Aware Live Clock)" isLive />
      <ToolActionBar copyText={summary} downloadFilename="world-clock-snapshot.txt" downloadContent={summary} />
    </div>
  );
}

function TimeZoneConverterTool() {
  const [fromTz, setFromTz] = useState('Europe/London');
  const [toTz, setToTz] = useState('Asia/Kolkata');
  const [sourceDateTime, setSourceDateTime] = useState('2026-12-15T09:00');

  const zones = useMemo(() => Array.from(new Set(AIRPORTS_AND_CITIES.map((a) => a.timezone))), []);
  const fromOff = getTimezoneOffsetHours(fromTz);
  const toOff = getTimezoneOffsetHours(toTz);
  const utcMs = Date.parse(sourceDateTime + 'Z') - fromOff * 3600000;
  const targetDate = new Date(utcMs + toOff * 3600000);
  const targetStr = Number.isNaN(targetDate.getTime()) ? '—' : targetDate.toISOString().slice(0, 16).replace('T', ' ');

  const summary = `Time Zone Conversion\n${sourceDateTime.replace('T', ' ')} (${fromTz}) = ${targetStr} (${toTz})\nDifference: ${toOff - fromOff >= 0 ? '+' : ''}${(toOff - fromOff).toFixed(1)} hours`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>From Time Zone</FieldLabel>
          <select value={fromTz} onChange={(e) => setFromTz(e.target.value)} className={INPUT_CLASS}>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>To Time Zone</FieldLabel>
          <select value={toTz} onChange={(e) => setToTz(e.target.value)} className={INPUT_CLASS}>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Date & Time in Origin Zone</FieldLabel>
          <input type="datetime-local" value={sourceDateTime} onChange={(e) => setSourceDateTime(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Converted Time (${toTz})`, value: targetStr, emphasis: true },
          { label: 'Offset Difference', value: `${toOff - fromOff >= 0 ? '+' : ''}${(toOff - fromOff).toFixed(1)} hrs`, sublabel: `From UTC${fromOff >= 0 ? '+' : ''}${fromOff} to UTC${toOff >= 0 ? '+' : ''}${toOff}` },
          { label: 'Live Now in Target', value: formatTimeInZone(toTz) },
        ]}
      />

      <ToolActionBar onReset={() => { setFromTz('Europe/London'); setToTz('Asia/Kolkata'); setSourceDateTime('2026-12-15T09:00'); }} copyText={summary} downloadFilename="timezone-conversion.txt" downloadContent={summary} />
    </div>
  );
}

function MeetingOverlapTool() {
  const [tz1, setTz1] = useState('America/New_York');
  const [tz2, setTz2] = useState('Europe/London');
  const [tz3, setTz3] = useState('Asia/Kolkata');
  const zones = useMemo(() => Array.from(new Set(AIRPORTS_AND_CITIES.map((a) => a.timezone))), []);

  const off1 = getTimezoneOffsetHours(tz1);
  const off2 = getTimezoneOffsetHours(tz2);
  const off3 = getTimezoneOffsetHours(tz3);

  const slots = Array.from({ length: 24 }, (_, utcH) => {
    const h1 = (utcH + off1 + 24) % 24;
    const h2 = (utcH + off2 + 24) % 24;
    const h3 = (utcH + off3 + 24) % 24;
    const good = h1 >= 8 && h1 <= 19 && h2 >= 8 && h2 <= 19 && h3 >= 8 && h3 <= 20;
    return { utcH, h1, h2, h3, good };
  });

  const fmtH = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 === 0.5 ? '30' : '00'}`;
  const idealSlots = slots.filter((s) => s.good);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>City / Zone 1</FieldLabel><select value={tz1} onChange={(e) => setTz1(e.target.value)} className={INPUT_CLASS}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></div>
        <div><FieldLabel>City / Zone 2</FieldLabel><select value={tz2} onChange={(e) => setTz2(e.target.value)} className={INPUT_CLASS}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></div>
        <div><FieldLabel>City / Zone 3</FieldLabel><select value={tz3} onChange={(e) => setTz3(e.target.value)} className={INPUT_CLASS}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></div>
      </div>

      <p className="text-sm text-[#72828E]">
        Found <strong className="text-[#0B7285] dark:text-[#5EEAD4] font-num">{idealSlots.length}</strong> shared daytime overlap window(s) (08:00–20:00 across all 3 zones).
      </p>

      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] max-h-80">
        <table className="w-full text-xs sm:text-sm font-num">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-[#72828E] sticky top-0">
            <tr>
              <th className="text-left px-3 py-2.5">UTC</th>
              <th className="text-left px-3 py-2.5">{tz1.split('/')[1]}</th>
              <th className="text-left px-3 py-2.5">{tz2.split('/')[1]}</th>
              <th className="text-left px-3 py-2.5">{tz3.split('/')[1]}</th>
              <th className="text-left px-3 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
            {slots.map((s) => (
              <tr key={s.utcH} className={s.good ? 'bg-[#14A3A8]/10' : ''}>
                <td className="px-3 py-2 text-[#72828E]">{fmtH(s.utcH)}</td>
                <td className="px-3 py-2 text-[#172C3A] dark:text-white">{fmtH(s.h1)}</td>
                <td className="px-3 py-2 text-[#172C3A] dark:text-white">{fmtH(s.h2)}</td>
                <td className="px-3 py-2 text-[#172C3A] dark:text-white">{fmtH(s.h3)}</td>
                <td className="px-3 py-2 font-sans text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{s.good ? 'Best Overlap' : 'Off-Hours'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function JetLagCalculatorTool() {
  const [zonesCrossed, setZonesCrossed] = useState(6);
  const [direction, setDirection] = useState<'east' | 'west'>('east');

  const recoveryDays = direction === 'east' ? zonesCrossed : Math.ceil(zonesCrossed / 1.5);
  const lightTip = direction === 'east'
    ? 'Seek bright outdoor morning light after arrival; avoid bright screens late at night.'
    : 'Seek bright late-afternoon sunlight to delay your circadian rhythm naturally.';

  const summary = `Jet Lag Recovery Plan\nDirection: ${direction === 'east' ? 'Eastward' : 'Westward'} across ${zonesCrossed} time zone(s)\nEstimated Adjustment Timeline: ~${recoveryDays} day(s)\nLight Strategy: ${lightTip}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Time Zones Crossed (Hours Difference)</FieldLabel><input type="number" min={1} max={12} value={zonesCrossed} onChange={(e) => setZonesCrossed(Math.max(1, Math.min(12, Number(e.target.value))))} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Direction of Flight</FieldLabel>
          <select value={direction} onChange={(e) => setDirection(e.target.value as 'east' | 'west')} className={INPUT_CLASS}>
            <option value="east">Eastward (e.g., New York → London / Europe → Asia)</option>
            <option value="west">Westward (e.g., London → New York / Asia → Europe)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Recovery Time', value: `~${recoveryDays} day(s)`, sublabel: direction === 'east' ? 'Eastward shifts advance body clock' : 'Westward shifts delay body clock', emphasis: true },
          { label: 'Recommended Pre-Shift', value: `${Math.min(3, Math.ceil(zonesCrossed / 3))} days prior`, sublabel: `Shift bedtime 30–60 min ${direction === 'east' ? 'earlier' : 'later'}` },
          { label: 'Hydration Target', value: '250 ml / hr', sublabel: 'Limit caffeine 6h before destination bedtime' },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 text-sm text-[#172C3A] dark:text-[#DCE8F0]">
        <strong>Light Exposure Guidance:</strong> {lightTip}
      </div>

      <ToolActionBar onReset={() => { setZonesCrossed(6); setDirection('east'); }} copyText={summary} downloadFilename="jet-lag-plan.txt" downloadContent={summary} />
    </div>
  );
}

function CountryTimeFinderTool() {
  const [search, setSearch] = useState('');
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const filtered = COUNTRIES_DATA.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()) || c.capital.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="space-y-5">
      <div><FieldLabel>Search Country or Capital</FieldLabel><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g., Japan, India, Switzerland..." className={INPUT_CLASS} /></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.slice(0, 18).map((c) => (
          <div key={c.code} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[#172C3A] dark:text-white">{c.flag} {c.name}</span>
              <span className="font-num text-xs text-[#72828E]">{c.capital}</span>
            </div>
            <div className="font-num text-lg font-bold text-[#0B7285] dark:text-[#5EEAD4] mt-2">{formatTimeInZone(c.timezone, now)}</div>
            <div className="text-xs text-[#72828E] mt-0.5">{formatDateInZone(c.timezone, now)} · {c.timezone}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UtcConverterTool() {
  const [utcTime, setUtcTime] = useState('2026-12-15T14:00');
  const [targetTz, setTargetTz] = useState('Asia/Kolkata');
  const zones = useMemo(() => Array.from(new Set(AIRPORTS_AND_CITIES.map((a) => a.timezone))), []);
  const off = getTimezoneOffsetHours(targetTz);
  const localMs = Date.parse(utcTime + 'Z') + off * 3600000;
  const localStr = Number.isNaN(localMs) ? '—' : new Date(localMs).toISOString().slice(0, 16).replace('T', ' ');

  const summary = `UTC Conversion: ${utcTime.replace('T', ' ')} UTC = ${localStr} (${targetTz}, UTC${off >= 0 ? '+' : ''}${off})`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>UTC / Zulu Date & Time</FieldLabel><input type="datetime-local" value={utcTime} onChange={(e) => setUtcTime(e.target.value)} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Target Local Time Zone</FieldLabel>
          <select value={targetTz} onChange={(e) => setTargetTz(e.target.value)} className={INPUT_CLASS}>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Local Time (${targetTz})`, value: localStr, emphasis: true },
          { label: 'UTC Offset', value: `UTC${off >= 0 ? '+' : ''}${off}` },
          { label: 'Current UTC Clock', value: formatTimeInZone('UTC') },
        ]}
      />

      <ToolActionBar onReset={() => { setUtcTime('2026-12-15T14:00'); setTargetTz('Asia/Kolkata'); }} copyText={summary} downloadFilename="utc-conversion.txt" downloadContent={summary} />
    </div>
  );
}

function DateDiffTool() {
  const [d1, setD1] = useState('2027-03-15');
  const [d2, setD2] = useState('2027-04-02');
  const diff = Math.abs(daysBetweenDates(d1, d2));
  const weeks = Math.floor(diff / 7);
  const remDays = diff % 7;

  const summary = `Date Difference: ${d1} to ${d2}\n${diff} nights (${diff + 1} inclusive days) = ${weeks} weeks, ${remDays} days (${diff * 24} hours)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Start Date</FieldLabel><input type="date" value={d1} onChange={(e) => setD1(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>End Date</FieldLabel><input type="date" value={d2} onChange={(e) => setD2(e.target.value)} className={INPUT_CLASS} /></div>
      </div>
      <MetricGrid
        metrics={[
          { label: 'Exact Days Between', value: `${diff} days`, sublabel: `${diff + 1} inclusive calendar days`, emphasis: true },
          { label: 'Weeks & Days', value: `${weeks}w ${remDays}d` },
          { label: 'Total Hours', value: `${diff * 24} hrs` },
        ]}
      />
      <ToolActionBar onReset={() => { setD1('2027-03-15'); setD2('2027-04-02'); }} copyText={summary} downloadFilename="date-difference.txt" downloadContent={summary} />
    </div>
  );
}

function DateOffsetTool() {
  const [baseDate, setBaseDate] = useState('2027-07-10');
  const [offsetDays, setOffsetDays] = useState(-60);

  const resultDate = useMemo(() => {
    const d = new Date(baseDate + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return '—';
    d.setUTCDate(d.getUTCDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }, [baseDate, offsetDays]);

  const summary = `International Date Offset\nBase Date: ${baseDate} ${offsetDays >= 0 ? '+' : ''}${offsetDays} days = ${resultDate}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Reference Travel Date</FieldLabel><input type="date" value={baseDate} onChange={(e) => setBaseDate(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Days to Add (+) or Subtract (−)</FieldLabel><input type="number" min={-3650} max={3650} value={offsetDays} onChange={(e) => setOffsetDays(Number(e.target.value))} className={INPUT_CLASS} /></div>
      </div>
      <MetricGrid
        metrics={[
          { label: 'Calculated Target Date', value: resultDate, sublabel: `${offsetDays >= 0 ? `${offsetDays} days after` : `${Math.abs(offsetDays)} days before`} ${baseDate}`, emphasis: true },
          { label: 'Weeks Offset', value: `${(Math.abs(offsetDays) / 7).toFixed(1)} wks` },
          { label: 'Common Preset Use', value: offsetDays === -60 ? '60-Day Booking Window' : 'Custom Interval' },
        ]}
      />
      <ToolActionBar onReset={() => { setBaseDate('2027-07-10'); setOffsetDays(-60); }} copyText={summary} downloadFilename="international-date.txt" downloadContent={summary} />
    </div>
  );
}

function SolarDaylightTool({ focus }: { focus: 'sunrise' | 'daylight' }) {
  const [cityInput, setCityInput] = useState('Kyoto');
  const [wx, setWx] = useState<LiveWeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const lookup = async (query: string) => {
    setLoading(true);
    setError('');
    try {
      const places = await geocodeLocation(query);
      if (places.length === 0) {
        setError(`No city found for "${query}". Try a major city name.`);
      } else {
        const p = places[0];
        const data = await fetchLiveWeather(p.latitude, p.longitude, p.name, p.country);
        setWx(data);
      }
    } catch {
      setError('Could not reach live Open-Meteo solar service right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    lookup('Kyoto');
  }, []);

  const sunrise0 = wx?.daily.sunrise[0]?.split('T')[1] ?? '—';
  const sunset0 = wx?.daily.sunset[0]?.split('T')[1] ?? '—';
  const daylightMin0 = wx ? Math.round((wx.daily.daylightDurationSec[0] ?? 0) / 60) : 0;

  const summary = wx
    ? `Solar & Daylight Schedule for ${wx.locationName}, ${wx.country}\nToday Sunrise: ${sunrise0} | Sunset: ${sunset0} | Daylight: ${formatMinutesToHm(daylightMin0)}\nSource: ${wx.source}`
    : '';

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => { e.preventDefault(); lookup(cityInput); }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input type="text" value={cityInput} onChange={(e) => setCityInput(e.target.value)} placeholder="Enter any city (e.g., Reykjavik, Kyoto, Santorini)..." className={`${INPUT_CLASS} flex-1`} />
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold cursor-pointer whitespace-nowrap">
          <Search className="w-4 h-4" /> {loading ? 'Searching...' : 'Check Solar Times'}
        </button>
      </form>

      {error && <p className="text-sm text-[#DC742D]">{error}</p>}

      {wx && (
        <>
          <MetricGrid
            metrics={
              focus === 'sunrise'
                ? [
                    { label: `Today’s Sunrise (${wx.locationName})`, value: sunrise0, sublabel: `Timezone: ${wx.timezone}`, emphasis: true },
                    { label: 'Today’s Sunset', value: sunset0, sublabel: wx.daily.dates[0] },
                    { label: 'Total Daylight Duration', value: formatMinutesToHm(daylightMin0), sublabel: 'Live Open-Meteo astronomical data' },
                  ]
                : [
                    { label: `Daylight Length (${wx.locationName})`, value: formatMinutesToHm(daylightMin0), sublabel: `${(daylightMin0 / 60).toFixed(2)} hours of sun`, emphasis: true },
                    { label: 'Sunrise Time', value: sunrise0 },
                    { label: 'Sunset Time', value: sunset0 },
                  ]
            }
          />
          <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
            <table className="w-full text-sm font-num">
              <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
                <tr>
                  <th className="text-left px-4 py-2.5">Date</th>
                  <th className="text-left px-4 py-2.5">Sunrise</th>
                  <th className="text-left px-4 py-2.5">Sunset</th>
                  <th className="text-right px-4 py-2.5">Daylight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
                {wx.daily.dates.map((dt, idx) => (
                  <tr key={dt}>
                    <td className="px-4 py-2 text-[#172C3A] dark:text-white">{dt}</td>
                    <td className="px-4 py-2 text-[#0B7285] dark:text-[#5EEAD4]">{wx.daily.sunrise[idx]?.split('T')[1] ?? '—'}</td>
                    <td className="px-4 py-2 text-[#F28C45]">{wx.daily.sunset[idx]?.split('T')[1] ?? '—'}</td>
                    <td className="px-4 py-2 text-right text-[#72828E]">{formatMinutesToHm(Math.round((wx.daily.daylightDurationSec[idx] ?? 0) / 60))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DataSourceNotice source={wx.source} sourceUrl={wx.sourceUrl} lastUpdated={wx.current.time} isLive={wx.isLive} />
          <ToolActionBar copyText={summary} downloadFilename={`solar-${wx.locationName}.txt`} downloadContent={summary} />
        </>
      )}
    </div>
  );
}
