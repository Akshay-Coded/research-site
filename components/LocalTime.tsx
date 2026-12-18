"use client";

import { useEffect, useState } from "react";

// A live clock in the site owner's time zone, for the contact section.
export default function LocalTime({ city, timeZone }: { city: string; timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    now ? new Intl.DateTimeFormat("en-GB", { timeZone, ...opts }).format(now) : "";
  const time = fmt({ hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const zone = now
    ? (new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "short" })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value ?? "")
    : "";
  const hour = now ? Number(fmt({ hour: "2-digit", hour12: false })) : 12;
  const awake = hour >= 8 && hour < 22;

  return (
    <div>
      <p className="flex items-baseline gap-3">
        <span className="display text-[2rem] leading-none tabular-nums" suppressHydrationWarning>
          {now ? time : "--:--:--"}
        </span>
        <span className="mono-meta">{zone}</span>
      </p>
      <p className="mono-meta mt-2">
        Local time in {city}
        {now && <> · {awake ? "likely at the desk" : "probably asleep"}</>}
      </p>
    </div>
  );
}
