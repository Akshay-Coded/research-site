import type { NextConfig } from "next";

// Notes are rendered from content/notes/*.mdoc by components/NoteBody.tsx,
// so no MDX loader is needed here.
const nextConfig: NextConfig = {
  // Serve the plates and photos as AVIF where the browser takes it.
  images: { formats: ["image/avif", "image/webp"] },
  // The quick-access cube lives bottom left.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
