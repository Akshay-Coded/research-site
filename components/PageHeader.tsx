import Masthead from "./Masthead";
import Footer from "./Footer";

// Opening block for every inner page: a mono eyebrow, a serif display
// title and an optional one-paragraph introduction.
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="page-width">
      <div className="grid grid-cols-12 gap-x-6 pb-14 pt-14 lg:pb-20 lg:pt-20">
        <p className="enter mono-caps col-span-12 text-oxblood">{eyebrow}</p>
        <h1 style={{ ["--delay" as string]: "50ms" }} className="enter display col-span-12 mt-4 text-[clamp(3rem,8vw,6.5rem)] uppercase leading-[0.9] lg:col-span-10">
          <span data-glitch={title} className="block">
            {title}
          </span>
        </h1>
        {intro && (
          <p style={{ ["--delay" as string]: "90ms" }} className="enter col-span-12 mt-8 max-w-[38rem] text-[1.0625rem] leading-[1.7] sm:col-span-9 lg:col-span-6 lg:col-start-2">
            {intro}
          </p>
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
