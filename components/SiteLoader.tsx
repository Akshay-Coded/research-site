import { lossMark } from "@/lib/figures";

// The first-visit loader: a tumbling cube with the site's mark on every
// face. While the fonts load the page is covered by plain paper; the mark
// only fades in if that takes longer than a moment, so a fast visit never
// sees it. It shows only while <html> has the `loading` class, which is added
// by `startLoading` and removed by `finishLoading`, both inline scripts, so it
// never appears without JavaScript and never waits for React.

const MAX_WAIT = 2500; // ms; then the page shows with whatever has loaded

// In <head>: once per browser tab, and never over the editor.
export const startLoading = `try{if(!sessionStorage.getItem("seen")&&!location.pathname.startsWith("/keystatic")){sessionStorage.setItem("seen","1");document.documentElement.classList.add("loading")}}catch(e){}`;

// In <body>, where scripts wait for the stylesheet, so the font faces exist.
const finishLoading = `(function(){var h=document.documentElement;if(!h.classList.contains("loading"))return;var done=function(){h.classList.remove("loading")};setTimeout(done,${MAX_WAIT});try{Promise.all(['380 72px "Newsreader Variable"','400 16px "IBM Plex Sans"','400 12px "IBM Plex Mono"'].map(function(f){return document.fonts.load(f)})).then(done,done)}catch(e){done()}})()`;

export default function SiteLoader() {
  return (
    <>
      <div className="site-loader" aria-hidden="true">
        <div className="site-loader-mark">
          <div className="cube">
            {/* The mark is drawn once, on the first face, and reused on the rest. */}
            {[0, 1, 2, 3, 4, 5].map((face) => (
              <svg key={face} viewBox="0 0 40 40" className="cube-face">
                {face === 0 ? (
                  <g id="cube-mark">
                    <path d={lossMark()} fill="none" stroke="var(--color-on-fill)" strokeWidth="1.1" />
                    <circle cx="20" cy="20" r="1.1" fill="var(--color-on-fill)" />
                  </g>
                ) : (
                  <use href="#cube-mark" />
                )}
              </svg>
            ))}
          </div>
          <p className="mono-caps mt-12 text-graphite">Loading</p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: finishLoading }} />
    </>
  );
}
