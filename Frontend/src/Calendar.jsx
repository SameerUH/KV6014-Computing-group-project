//   npm install date-fns @daypicker/react

import { useEffect, useMemo, useState } from "react";
import { addDays, format, formatISO, isToday, parseISO, startOfWeek } from "date-fns";
import { DayPicker } from "@daypicker/react";
import { enGB } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import Navbar from "./components/Navbar";

const availability_backend = '/API_backend/availability2.php';

const HOURS_PER_AVAILABLE_DAY = 2; // placeholder
const REWARD_PER_HOUR = 0.5; // placeholder

// One format for keys everywhere: "2026-11-30"
const toKey = (date) => formatISO(date, { representation: "date" });

// Media queries for the month view. The DayPicker sizes are set through inline CSS
// variables, so these need !important to override them on smaller screens.
const calendarMedia = `
@media (min-width: 640px) and (max-width: 767px) {
  .calendar-picker {
    --rdp-day-width: 64px !important;
    --rdp-day-height: 56px !important;
    --rdp-day_button-width: 52px !important;
    --rdp-day_button-height: 52px !important;
  }
}
@media (max-width: 639px) {
  .calendar-picker {
    --rdp-day-width: 40px !important;
    --rdp-day-height: 44px !important;
    --rdp-day_button-width: 38px !important;
    --rdp-day_button-height: 38px !important;
    --rdp-nav_button-width: 32px !important;
    --rdp-nav_button-height: 32px !important;
  }
}
`;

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
    <li className="flex items-center gap-6 max-sm:gap-3 border-b border-neutral-300 py-4 max-sm:py-3 last:border-b-0">
      <div className={`flex h-20 w-20 max-sm:h-16 max-sm:w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-neutral-900 leading-tight ${ isToday(date) ? "bg-neutral-900 text-white" : ""}`}>
        <span className="text-2xl max-sm:text-xl font-semibold">{format(date, "d")}</span>
        <span className="text-sm max-sm:text-xs">{format(date, "EEE")}</span>
      </div>
      <span className={`flex-1 text-center text-lg max-sm:text-base ${ available ? "text-neutral-900" : "text-neutral-400" }`}> {available ? "Available" : "Unavailable"} </span>
      <Switch checked={available} onChange={onToggle} label={`Available on ${format(date, "EEEE d MMMM")}`}/>
    </li>
  );
}

function Calendar() {
  const [view, setView] = useState("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [availability, setAvailability] = useState({}); // { "2026-11-30": true }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the user's saved days once when the page opens
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(availability_backend, { credentials: 'same-origin' });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Could not load your availability');
          return;
        }
        setAvailability(data.availability || {});
      } catch {
        setError('Could not reach the server...');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Saves ONE day. Updates the screen straight away, then rolls back if the server says no.
  const saveDay = async (key, available) => {
    setError('');
    setAvailability((prev) => ({ ...prev, [key]: available }));

    let message = 'Could not reach the server...';
    try {
      const res = await fetch(availability_backend, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ availability_date: key, available }),
      });
      if (res.ok) return;
      const data = await res.json().catch(() => ({}));
      message = data.error || 'Could not save your availability';
    } catch {
      // network failure: keep the default message
    }

    // Failed: put the day back how it was
    setAvailability((prev) => ({ ...prev, [key]: !available }));
    setError(message);
  };

  // Week view dates
  const monday = useMemo(
    () => addDays(startOfWeek(new Date(), { weekStartsOn: 1 }), weekOffset * 7),
    [weekOffset]
  );
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(monday, i)),
    [monday]
  );

  // Week -> backend
  const toggleDay = (date) => {
    const key = toKey(date);
    saveDay(key, !availability[key]);
  };

  // Month -> backend. DayPicker hands back the full list of selected dates,
  // so compare it with what we have and save only the day(s) that changed.
  const selectedDates = useMemo(
    () => Object.keys(availability).filter((k) => availability[k]).map(parseISO),
    [availability]
  );
  const handleMonthSelect = (dates = []) => {
    const next = new Set(dates.map(toKey));

    Object.keys(availability)
      .filter((k) => availability[k] && !next.has(k))
      .forEach((k) => saveDay(k, false));

    next.forEach((k) => {
      if (!availability[k]) saveDay(k, true);
    });
  };

  // Footer totals: derived, not stored
  const availableThisWeek = days.filter((d) => availability[toKey(d)]).length;
  const totalHours = availableThisWeek * HOURS_PER_AVAILABLE_DAY;
  const totalRewards = totalHours * REWARD_PER_HOUR;

  return (
    <>
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-white text-neutral-900">
      <header className="flex items-center justify-between px-10 pb-5 pt-10 max-sm:px-4 max-sm:pt-6 max-sm:flex-wrap max-sm:gap-3">
        <h1 className="text-5xl max-sm:text-3xl font-bold">Calendar</h1>
        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-lg border-2 border-neutral-900 text-lg max-sm:text-base">
            {["week", "month"].map((v) => (
              <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`px-6 py-2.5 max-sm:px-4 max-sm:py-2 capitalize ${ view === v ? "bg-neutral-900 text-white" : "bg-white" }`}>{v}</button>
            ))}
          </div>
          <button type="button" aria-label="Help" className="h-12 w-12 max-sm:h-10 max-sm:w-10 rounded-lg border-2 border-neutral-900 text-lg font-semibold"> ? </button>
        </div>
      </header>

      {error && <p className="px-10 max-sm:px-4 pb-4 text-red-600">{error}</p>}

      {loading ? (
        <p className="px-10 max-sm:px-4 py-8 text-lg">Loading your availability...</p>
      ) : view === "week" ? (
        <>
          <div className="flex items-stretch border-y border-neutral-300 bg-neutral-100">
            <button type="button" aria-label="Previous week" onClick={() => setWeekOffset((o) => o - 1)} className="w-16 max-sm:w-12 border-r border-neutral-300 text-3xl cursor-pointer">◂</button>
            <div className="flex-1 py-4 text-center text-lg max-sm:text-base">
              {weekLabel(weekOffset, monday)}
            </div>
            <button type="button" aria-label="Next week" onClick={() => setWeekOffset((o) => o + 1)} className="w-16 max-sm:w-12 border-l border-neutral-300 text-3xl cursor-pointer">▸</button>
          </div>
          <main className="flex-1 px-10 max-sm:px-4">
            <ul>
              {days.map((date) => (
                <DayRow key={toKey(date)} date={date} available={!!availability[toKey(date)]} onToggle={() => toggleDay(date)}/>
              ))}
            </ul>
          </main>
        </>
      ) : (
        <main className="flex flex-1 justify-center border-t border-neutral-300 px-4 pt-8 text-lg">
          <style>{calendarMedia}</style>
          <DayPicker
            className="calendar-picker"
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

      <section className="flex gap-12 border-t border-neutral-300 px-10 py-6 text-lg max-sm:flex-col max-sm:gap-2 max-sm:px-4 max-sm:py-4 max-sm:text-base">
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