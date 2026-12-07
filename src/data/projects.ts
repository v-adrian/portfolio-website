import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Portfolio Website",
    description:
      "Built and deployed a responsive personal web portfolio to showcase software engineering skills, experiences, and projects. Implemented CI/CD pipelines utilizing GitHub Actions and Docker for streamlined deployments.",
    techStack: [
      "TypeScript",
      "ReactJS",
      "TailwindCSS",
      "Vite",
      "GitHub Actions",
      "Docker",
    ],
    categories: ["Software & AI", "DevOps & Networking"],
    githubUrl: "https://github.com/v-adrian/portfolio-website",
    liveUrl: "https://v-adrian.github.io/portfolio-website/",
    imageUrl: "images/portfolio-website.png",
  },
  {
    id: "proj-2",
    title: "Web Time Tracking System",
    description:
      "Built a multi-company employee attendance and leave management system serving 6 companies under SF Group of Companies with real-time PIN-based clock in/out, lateness calculation against configurable schedules, and role-based access for guards, staff, and HR. Achieved automated attendance tracking with day-specific schedule overrides, a two-level leave approval workflow, and an immutable admin audit trail.",
    techStack: ["Django", "MySQL", "Javascript", "openpyxl"],
    categories: ["Software & AI"],
    githubUrl: "https://github.com/CharlesMataOfficial/Time_Keeping_System",
    imageUrl: "images/time-tracking.png",
  },
  {
    id: "proj-3",
    title:
      "Crime Hotspot Prediction with Graph Attention Network and K-Means Clustering for Resource Allocation",
    description:
      "Achieved 0.032 RMSE and 0.023 MAE in predicting crime hotspots on a normalized 0–1 scale, outperforming baseline K-Means alone by ~40%. Developed the user interface with Django HTML templates, Tailwind CSS, and JavaScript, enabling interactive hotspot visualization and filter controls.",
    techStack: [
      "Django",
      "TailwindCSS",
      "JavaScript",
      "Python",
      "PyTorch",
      "Leaflet",
    ],
    categories: ["Software & AI"],
    githubUrl: "https://github.com/v-adrian/THESIS-24-CS-003",
    imageUrl: "images/crime-hotspot.png",
  },
  {
    id: "proj-4",
    title: "Sentinel",
    description:
      "Built a criminal face recognition prototype for Davao City checkpoints with ~95% accuracy in matching faces against a watchlist of 10+ persons of interest. Assisted in UI development, back end logic, and debugging using Django, Python, and JavaScript, enabling less than 3 second face capture to result time.",
    techStack: [
      "Python",
      "Django",
      "OpenCV",
      "JavaScript",
      "HTML",
      "CSS",
      "SQLite",
    ],
    categories: ["Software & AI"],
    githubUrl: "https://github.com/Sentinel-Eyes/Sentinel",
    liveUrl: "https://sentinel-eyes.github.io/Sentinel-Client/",
    imageUrl: "images/sentinel.png",
  },
  {
    id: "proj-5",
    title: "Self-Hosted Cloud Infrastructure",
    description:
      "Provisioned and hardened a public Linux VPS enforcing strict firewall rules (UFW), fail2ban, and SSH key-only access. Orchestrated containerized services via Docker and Docker Compose (RustDesk relay, Calagopus panel) with encrypted WireGuard and OpenVPN tunnels for remote administration.",
    techStack: [
      "Linux",
      "Docker",
      "Docker Compose",
      "WireGuard",
      "OpenVPN",
      "UFW",
      "fail2ban",
    ],
    categories: ["DevOps & Networking"],
  },
  {
    id: "proj-6",
    title: "Enterprise Virtualization & Firewall Lab",
    description:
      "Built a virtualized enterprise lab in Hyper-V deploying OPNsense with 802.1Q VLAN trunking, custom DHCP scopes, virtual switches, and firewall policies to simulate, isolate, and route secure inter-VLAN traffic between distinct Windows clients prior to physical rollouts.",
    techStack: [
      "Hyper-V",
      "OPNsense",
      "802.1Q VLAN",
      "DHCP",
      "Firewalls",
      "Windows",
    ],
    categories: ["DevOps & Networking"],
  },
];
