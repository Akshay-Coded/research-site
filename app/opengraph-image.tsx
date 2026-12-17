import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSite, siteUrl } from "@/lib/site";
import { lossLandscape, lossMark } from "@/lib/figures";

// The link preview shown when the site is shared (LinkedIn, Slack, X,
// WhatsApp). Every page uses it. It is drawn like the site: paper, ink, the
// mark, and Fig. 1's contours running off the right edge. Built once, at
// build time.

export const alt = "Akshay Rajinikanth: software engineering and machine learning for science";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Image generation reads ttf, otf or woff only, so these are the static
// woff builds of the site's faces.
const fonts = join(process.cwd(), "node_modules/@fontsource");
const newsreader = readFile(join(fonts, "newsreader/files/newsreader-latin-400-normal.woff"));
const plexMono = readFile(join(fonts, "ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff"));

const paper = "#edece6";
const ink = "#1b2229";
const graphite = "#565d64";
const oxblood = "#6a231c";

export default async function Image() {
  const { person } = await getSite();
  const fig = lossLandscape();
  const host = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: paper, position: "relative" }}>
        {/* Fig. 1, faint, bleeding off the right edge. */}
        <svg
          viewBox={`0 0 ${fig.width} ${fig.height}`}
          width={760}
          height={Math.round((760 * fig.height) / fig.width)}
          style={{ position: "absolute", right: -150, top: -60 }}
        >
          <path d={fig.minorContours} fill="none" stroke={ink} strokeWidth={0.6} opacity={0.14} />
          <path d={fig.contours} fill="none" stroke={ink} strokeWidth={0.9} opacity={0.26} />
          {fig.paths.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={ink} strokeWidth={0.85} opacity={0.4} />
          ))}
        </svg>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "64px 72px" }}>
          <svg viewBox="0 0 40 40" width={64} height={64}>
            <rect width="40" height="40" fill={oxblood} />
            <path d={lossMark()} fill="none" stroke={paper} strokeWidth={1.1} />
            <circle cx="20" cy="20" r="1.1" fill={paper} />
          </svg>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Newsreader",
                fontSize: 118,
                lineHeight: 0.88,
                letterSpacing: "-0.01em",
                textTransform: "uppercase",
                color: ink,
              }}
            >
              <span>{person.firstName}</span>
              <span>{person.lastName}</span>
            </div>
            <div style={{ display: "flex", marginTop: 28, maxWidth: 760, fontFamily: "Newsreader", fontSize: 38, lineHeight: 1.2, color: ink }}>
              {person.role}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: `1px solid ${ink}`,
              paddingTop: 18,
              fontFamily: "IBM Plex Mono",
              fontSize: 22,
              letterSpacing: "0.04em",
              color: graphite,
            }}
          >
            <span>{host}</span>
            <span>{person.location}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: await newsreader, style: "normal", weight: 400 },
        { name: "IBM Plex Mono", data: await plexMono, style: "normal", weight: 400 },
      ],
    },
  );
}
