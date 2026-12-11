"use client";

// Opens the browser's print dialog, where the CV can be saved as a PDF.
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="link cursor-pointer text-[0.9375rem] print:hidden">
      Print or save as PDF
    </button>
  );
}
