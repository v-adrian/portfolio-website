import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "exp-1",
    role: "IT Systems, Network & Software Consultant",
    company: "Self-Employed",
    location: "Polomolok, South Cotabato, Philippines",
    duration: "January 2026 — Present",
    description: [
      "Architected and deployed an on-premise dual-WAN network infrastructure using OpenWrt for two companies sharing a unified network, implementing automated ISP failover (Globe/PLDT), physical port isolation between business and residential subnets, and distributed Wi-Fi access points across multiple facilities.",
      "Provided ongoing IT support and system administration across both companies, troubleshooting system, connectivity, and user issues to keep daily operations reliable.",
      "Maintained and extended an existing production POS codebase, handling feature requests, bug fixes, and deployments.",
      "Managed client communication end-to-end across requirements gathering, timeline estimates, progress updates, and demo presentations to ensure alignment and timely delivery.",
    ],
  },
  {
    id: "exp-2",
    role: "Backend Developer",
    company: "Agridom",
    location: "Davao City, Philippines",
    duration: "January 2025 — July 2025",
    description: [
      "Designed and deployed Django backend for a DTR system, handling 50+ time entries per day with zero data loss.",
      "Developed RESTful APIs for core functions, reducing manual reporting time by ~2 hours/week for end users.",
      "Collaborated using Git and weekly sprints, maintaining a 90%+ feature completion rate across 12 sprints.",
    ],
  },
];
