export const siteConfig = {
  brand: "DIGIT STUDIO",
  brandName: "Digit Studio",
  logoUrl: "/assets/aistudio/image_4670b5af.png",
  founder: "Emmanuel Oluyemi",
  role: "Founder & Creative Technologist",
  positioning:
    "An independent creative and digital studio. Branding, development, AI video and digital experiences for ambitious brands.",
  tagline:
    "Creative thinking, digital craft and visual storytelling for ambitious brands.",
  locationLine:
    "Based in Nigeria, working worldwide. Remote-first; some clients fly Emmanuel out for projects. Team members in the UK and the US.",
  availability: {
    open: true, // Switch to false to hide the pulsing availability badge
    label: "Open to project enquiries",
    replyTime: "Reply < 2 hrs",
  },
  contact: {
    whatsappNumber: "+2348028634791",
    whatsappDisplay: "+234 802 863 4791",
    whatsappUrl: "https://wa.me/2348028634791",
    email: "oluyemiemmanuel21@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/emmanueloluyemi",
    upworkUrl: "https://www.upwork.com/freelancers/~01c06bedf0cb7cfed6",
    fiverrUrl: "https://www.fiverr.com/users/brittanydedrick",
    // PLACEHOLDER: Supply Instagram URL when ready
    instagramUrl: null as string | null,
  },
  hero: {
    lines: ["Built to", "win", "clients", "that stay."],
    welcomeLine: "Hi, I'm Emmanuel. Tell me what you want to build.",
    // PLACEHOLDER: Set to "/media/emmanuel.mp4" or "/images/emmanuel.jpg" when supplied
    founderMediaUrl: null as string | null,
    // PLACEHOLDER: Set to "/media/hero-reel.mp4" if replacing the procedural 3D emblem
    heroVideoUrl: null as string | null,
  },
  team: [
    {
      id: "emmanuel",
      name: "Emmanuel Oluyemi",
      role: "Founder, Creative Direction & Lead Engineering",
      location: "Lagos, Nigeria (WAT)",
      note: "Leads every project directly from first call to final deployment.",
      // PLACEHOLDER: Supply real portrait path
      portraitUrl: null as string | null,
    },
    {
      id: "uk-partner",
      name: "UK Creative Partner",
      role: "3D, WebGL & Motion Direction",
      location: "London, UK (GMT)",
      note: "Collaborates on spatial web experiences and brand motion systems.",
      portraitUrl: null as string | null,
    },
    {
      id: "us-partner",
      name: "US Strategy & Editorial Partner",
      role: "Brand Voice, Copy & Growth",
      location: "New York, US (EST)",
      note: "Supports international launches, messaging, and campaign execution.",
      portraitUrl: null as string | null,
    },
  ],
} as const;
