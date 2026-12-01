import type { MetadataRoute } from "next";

/** Web app manifest: home-screen name, brand colours and the padlock icons. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FinForge 2027",
    short_name: "FinForge",
    description: "Hyderabad's fraud detection and cybersecurity hackathon, 20–21 March 2027.",
    start_url: "/",
    display: "standalone",
    background_color: "#012b25",
    theme_color: "#012b25",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
