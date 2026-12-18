import Masthead from "./Masthead";
import Footer from "./Footer";

// Opening block for every inner page: a quiet eyebrow, a serif title and
// an optional introduction. `aside` fills the right-hand column with a
// few plain facts about the page (counts, dates), so the header is not
// a big title floating over empty space.
export function PageHeader({
  eyebrow,
  title,
  intro,
  aside,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="page-width">
      <div className="grid grid-cols-12 gap-x-6 pb-12 pt-14 lg:pb-16 lg:pt-20">
        <div className="col-span-12 lg:col-span-7">
          <p className="enter text-[0.9375rem] text-graphite">{eyebrow}</p>
          <h1 style={{ ["--delay" as string]: "50ms" }} className="enter display mt-3 text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[0.98]">
            {title}
          </h1>
          {intro && (
            <p style={{ ["--delay" as string]: "90ms" }} className="enter mt-6 max-w-[38rem] text-[1.0625rem] leading-[1.7]">
              {intro}
            </p>
          )}
        </div>
        {aside && (
          <div
            style={{ ["--delay" as string]: "130ms" }}
            className="enter col-span-12 mt-8 self-end text-[0.9375rem] leading-[1.6] text-graphite lg:col-span-4 lg:col-start-9 lg:mt-0"
          >
            {aside}
          </div>
        )}
      </div>
    </header>
  );
}

// Masthead, main landmark and footer around an inner page.
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Masthead />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
