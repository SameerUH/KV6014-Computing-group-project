//   npm install date-fns @daypicker/react

import { useMemo, useState } from "react";
import { addDays, format, formatISO, isToday, parseISO, startOfWeek } from "date-fns";
import { DayPicker } from "@daypicker/react";
import { enGB } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import Navbar from "./components/Navbar";


const HOURS_PER_AVAILABLE_DAY = 2; // placeholder
const REWARD_PER_HOUR = 0.5; // placeholder

// One format for keys everywhere: "2026-11-30"
const toKey = (date) => formatISO(date, { representation: "date" });

function weekLabel(offset, monday) {
  if (offset === 0) return "This week";
  if (offset === 1) return "Next week";
  if (offset === -1) return "Last week";
  return `${format(monday, "d MMM")} – ${format(addDays(monday, 6), "d MMM")}`;
}

function Switch({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`cursor-pointer relative h-9 w-16 shrink-0 rounded-full border-2 border-neutral-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900 ${ checked ? "bg-neutral-900" : "bg-white" }`}>
      {/* knob: 28px, track inner width 60px -> on position = 60 - 28 - 2 = 30px */}
      <span className={`absolute left-0 top-0.5 h-7 w-7 rounded-full transition-transform ${ checked ? "translate-x-7.5 bg-white" : "translate-x-0.5 bg-neutral-900" }`}/>
    </button>
  );
}

function DayRow({ date, available, onToggle }) {
  return (
    <li className="flex items-center gap-6 border-b border-neutral-300 py-4 last:border-b-0">
      <div className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-2 border-neutral-900 leading-tight ${ isToday(date) ? "bg-neutral-900 text-white" : ""}`}>
        <span className="text-2xl font-semibold">{format(date, "d")}</span>
        <span className="text-sm">{format(date, "EEE")}</span>
      </div>
      <span className={`flex-1 text-center text-lg ${ available ? "text-neutral-900" : "text-neutral-400" }`}> {available ? "Available" : "Unavailable"} </span>
      <Switch checked={available} onChange={onToggle} label={`Available on ${format(date, "EEEE d MMMM")}`}/>
    </li>
  );
}

function Calendar() {
  const [view, setView] = useState("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [availability, setAvailability] = useState({}); // { "2026-11-30": true }

  // Week view dates
  const monday = useMemo(
    () => addDays(startOfWeek(new Date(), { weekStartsOn: 1 }), weekOffset * 7),
    [weekOffset]
  );
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(monday, i)),
    [monday]
  );

  // Week -> state
  const toggleDay = (date) => {
    const key = toKey(date);
    setAvailability((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Month -> state. DayPicker hands back the full list of selected dates.
  const selectedDates = useMemo(
    () => Object.keys(availability).filter((k) => availability[k]).map(parseISO),
    [availability]
  );
  const handleMonthSelect = (dates = []) => {
    setAvailability(Object.fromEntries(dates.map((d) => [toKey(d), true])));
  };

  // Footer totals: derived, not stored
  const availableThisWeek = days.filter((d) => availability[toKey(d)]).length;
  const totalHours = availableThisWeek * HOURS_PER_AVAILABLE_DAY;
  const totalRewards = totalHours * REWARD_PER_HOUR;

  return (
    <>
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-white text-neutral-900">
      <header className="flex items-center justify-between px-10 pb-5 pt-10">
        <h1 className="text-5xl font-bold">Calendar</h1>
        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-lg border-2 border-neutral-900 text-lg">
            {["week", "month"].map((v) => (
              <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`px-6 py-2.5 capitalize ${ view === v ? "bg-neutral-900 text-white" : "bg-white" }`}>{v}</button>
            ))}
          </div>
          <button type="button" aria-label="Help" className="h-12 w-12 rounded-lg border-2 border-neutral-900 text-lg font-semibold"> ? </button>
        </div>
      </header>

      {view === "week" ? (
        <>
          <div className="flex items-stretch border-y border-neutral-300 bg-neutral-100">
            <button type="button" aria-label="Previous week" onClick={() => setWeekOffset((o) => o - 1)} className="w-16 border-r border-neutral-300 text-3xl cursor-pointer">◂</button>
            <div className="flex-1 py-4 text-center text-lg">
              {weekLabel(weekOffset, monday)}
            </div>
            <button type="button" aria-label="Next week" onClick={() => setWeekOffset((o) => o + 1)} className="w-16 border-l border-neutral-300 text-3xl cursor-pointer">▸</button>
          </div>
          <main className="flex-1 px-10">
            <ul>
              {days.map((date) => (
                <DayRow key={toKey(date)} date={date} available={!!availability[toKey(date)]} onToggle={() => toggleDay(date)}/>
              ))}
            </ul>
          </main>
        </>
      ) : (
        <main className="flex flex-1 justify-center border-t border-neutral-300 px-4 pt-8 text-lg">
          <DayPicker
            mode="multiple"
            selected={selectedDates}
            onSelect={handleMonthSelect}
            weekStartsOn={1}
            locale={enGB}
            // DayPicker is themed with CSS variables
            style={{
              "--rdp-accent-color": "#171717",
              "--rdp-accent-background-color": "#e5e5e5",
              "--rdp-day-width": "88px",
              "--rdp-day-height": "72px",
              "--rdp-day_button-width": "64px",
              "--rdp-day_button-height": "64px",
              "--rdp-nav_button-width": "40px",
              "--rdp-nav_button-height": "40px",
            }}
            // Centre the (larger) day buttons inside their cells so they line up
            // with the weekday labels
            styles={{ day_button: { margin: "0 auto" } }}
          />
        </main>
      )}

      <section className="flex gap-12 border-t border-neutral-300 px-10 py-6 text-lg">
        <p>
          <span className="font-medium">Total availability:</span> {totalHours}hrs
        </p>
        <p>
          <span className="font-medium">Total rewards:</span> £{totalRewards.toFixed(2)}
        </p>
      </section>
    </div>
    <Navbar />
    </>
  );
}

export default Calendar;