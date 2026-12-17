"use client";

import { useEffect, useRef, useState } from "react";

// A photo with a skeleton behind it until it has loaded. The photo itself is
// never hidden, so it still shows when scripts do not run. The parent must be
// positioned and sized.
export default function SkeletonImage({ className = "", alt, ...img }: React.ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);
  const [settled, setSettled] = useState(false);

  // The photo may have finished before React attached its handlers.
  useEffect(() => {
    if (ref.current?.complete) setSettled(true);
  }, []);

  return (
    <>
      {!settled && <span className="skeleton absolute inset-0 block" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...img} ref={ref} alt={alt} onLoad={() => setSettled(true)} onError={() => setSettled(true)} className={`relative ${className}`} />
    </>
  );
}
