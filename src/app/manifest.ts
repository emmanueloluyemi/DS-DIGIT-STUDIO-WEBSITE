import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Digit Studio — Creative Thinking, Digital Craft & Visual Storytelling",
    short_name: "Digit Studio",
    description:
      "An independent creative and digital studio based in Africa, working with clients worldwide.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F2ED",
    theme_color: "#F5F2ED",
  };
}
