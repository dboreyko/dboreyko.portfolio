export type Project = {
  id: string;
  title: string;
  status: string;
  role: string;
  methods: string[];
  result: string;
  summary: string;
  image?: string;
  placeholder?: string;
};

export type ArchiveProject = {
  title: string;
  desc: string;
  tags: string[];
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type Experience = {
  role: string;
  org: string;
  meta?: string;
  date: string;
};

export type MediaItem = {
  title: string;
  placeholder: string;
};

export type CaseStudyProject = {
  title: string;
  status: string;
  date: string;
  summary: string;
  tags: string[];
  problem: string;
  constraints: string[];
  designProcess: string;
  techStack: string[];
  iterations: string[];
  failures: string;
  results: string;
  youtubeLink?: boolean;
};

export const projects: Project[] = [
  {
    id: "micro-drone",
    title: "Portable Micro Cinematic Drone",
    status: "Built & Tested (2026)",
    role: "Hardware & Systems Designer",
    methods: ["FPV", "UAV", "Li-ion", "PA6-CF", "Analog Video", "Flight Testing"],
    result: "Built a compact endurance-focused FPV platform and refined weight, power, and camera placement for stable cinematic flight.",
    summary: "Designed and tested a lightweight FPV cinematic drone using a PA6-CF frame, dual Li-ion power architecture, analog FPV operation, and a RunCam Thumb recording system.",
    image: "https://images.unsplash.com/photo-1776963638301-513cbd37eadd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJib24lMjBmaWJlciUyMGFlcm9zcGFjZXxlbnwxfHx8fDE3NzkyMjQ0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "airbrakes",
    title: "Airbrakes System — Alabama Rocketry",
    status: "Team Lead / Prototype Development (2025–2026)",
    role: "Mechanical Systems Lead",
    methods: ["Rocketry", "CAD", "Servo Actuation", "Arduino", "Fabrication", "Systems Integration"],
    result: "Advanced the system significantly under a compressed timeline and learned how mechanical design, electronics, safety requirements, and team coordination affect whether a system is competition-ready.",
    summary: "Led mechanical airbrake development after inheriting a delayed system mid-cycle. Worked through CAD revisions, printed prototypes, servo actuation, Arduino integration, tight-tolerance fitment, and integration constraints inside a rocket airframe.",
    image: "https://images.unsplash.com/photo-1778034499048-2723ed47a30b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBsYXVuY2glMjBwYWR8ZW58MXx8fHwxNzc5MjI0NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "5-inch-fpv",
    title: "5-Inch FPV Freestyle Drone",
    status: "Built & Tested (2025)",
    role: "Builder & Pilot",
    methods: ["FPV", "Soldering", "ESCs", "Brushless Motors", "Flight Testing", "Analog Video"],
    result: "Achieved approximately 12-minute max flight time and around 1.3 miles tested range while building practical experience in wiring, tuning, repair, and real-world FPV flight.",
    summary: "Scratch-built an analog FPV quadcopter with ESCs, brushless motors, custom wiring, soldering, tuning, and flight testing.",
    placeholder: "flight footage pending",
  },
  {
    id: "autonomous-tracker",
    title: "Autonomous Quadcopter System",
    status: "Research / Pre-Build Phase",
    role: "Systems Integrator",
    methods: ["Autonomy", "Raspberry Pi", "OpenCV", "LiDAR", "Cube Orange+", "UAV Systems"],
    result: "Defined a staged development path for vision, tracking, gimbal/sensor integration, flight platform setup, and future autonomous behavior.",
    summary: "Early-stage autonomous UAV platform using Raspberry Pi 5, LiDAR, Cube Orange+ flight controller, and OpenCV research. Current focus is computer vision fundamentals, system architecture, and hardware planning before full integration.",
    placeholder: "system architecture diagram",
  },
];

export const archive: ArchiveProject[] = [
  { title: "Variable Power Supply Bench", desc: "Built a 48V / 10A variable bench power supply from an AC converter and step-down converter, integrating wiring, soldering, and circuit safety into a low-cost shop tool.", tags: ["Power Systems", "Soldering", "Wiring", "Circuit Safety"] },
  { title: "Engineering Portfolio Website", desc: "Designed and built this portfolio through Figma, front-end implementation, and AI-assisted iteration focused on technical storytelling and performance.", tags: ["Figma", "Front-End", "Documentation", "AI-Assisted Workflow"] },
  { title: "Custom Airsoft Accessories Business", desc: "Designed and sold airsoft-compatible launchers and BB accessories using Fusion 360, 3D printing, customer feedback, and small-scale production.", tags: ["Fusion 360", "3D Printing", "Product Design", "Small Business"] },
  { title: "ESP32 Camera Experiments", desc: "Experiments with ESP32 camera setup, debugging, embedded hardware, and basic wireless video workflow.", tags: ["ESP32", "Embedded", "Camera", "Debugging"] },
  { title: "CAD Experiments", desc: "Additional Fusion 360 designs, prototype mechanisms, 3D-printed parts, and mechanical design studies.", tags: ["Fusion 360", "CAD", "3D Printing", "Prototyping"] },
  { title: "Drone Repairs & Older Builds", desc: "Repair work, tuning, wiring fixes, frame experiments, and smaller FPV platform testing.", tags: ["FPV", "Repair", "Tuning", "Wiring"] },
];

export const skillCategories: SkillCategory[] = [
  { title: "Aerospace / UAV Systems", skills: ["FPV drone building & tuning", "UAV systems integration", "Flight testing", "Analog video systems", "Flight controllers", "Endurance & weight optimization"] },
  { title: "Mechanical / Fabrication", skills: ["Fusion 360 (5+ years)", "3D printing & prototyping", "PA6-CF / carbon-fiber-related fabrication", "Mechanical mechanisms", "Servo linkages", "Tight-tolerance fitment"] },
  { title: "Electronics / Embedded", skills: ["Soldering & wiring", "ESC & brushless motor integration", "Power distribution", "Arduino / C++ basics", "Raspberry Pi hardware", "LiDAR & sensor integration", "Basic PCB layout and circuit diagrams"] },
  { title: "Software / Tools", skills: ["Python", "C++ / Arduino", "OpenCV learning", "Excel", "AI-assisted front-end iteration", "Technical documentation"] },
  { title: "Languages", skills: ["English — Native", "Russian — Fluent", "Spanish — Conversational", "Japanese — Basic"] },
];

export const experiences: Experience[] = [
  { role: "Aerospace Engineering Student", org: "University of Alabama", meta: "STEM Path to MBA, Honors College", date: "Present" },
  { role: "Airbrakes Team Lead — Mechanical Systems", org: "Alabama Rocketry Association", meta: "IREC / Rocketry Development", date: "2025 - 2026" },
  { role: "Member", org: "AIAA", meta: "American Institute of Aeronautics and Astronautics", date: "Present" },
  { role: "Lived and studied independently in Sapporo, Japan", org: "Study Abroad — Hokkaido International School", date: "2024 - 2025" },
  { role: "CourseCo mechanic & outdoor service, window/solar cleaning venture, and restaurant operations experience", org: "Work / Business Experience", date: "2023 - 2024" },
  { role: "Public speaking / youth mentoring and 100+ hours with Council on Aging", org: "Leadership & Volunteering", date: "2021 - Present" },
];

export const mediaItems: MediaItem[] = [
  { title: "Flight Footage — Micro Drone DVR to HD Comparison", placeholder: "Flight Footage" },
  { title: "Test Log — Airbrakes Mechanism Fitment Review", placeholder: "Test Log" },
  { title: "Build Log — 5-Inch Quadcopter Build Timelapse", placeholder: "Build Log" },
  { title: "Design Notes — Autonomous Quadcopter System Architecture", placeholder: "Design Notes" },
];

export const caseStudyProjects: Record<string, CaseStudyProject> = {
  "micro-drone": {
    title: "Portable Micro Cinematic Drone", status: "Active", date: "2026", summary: "Lightweight FPV cinematic drone using a PA6-CF frame, dual Li-ion power architecture, analog FPV operation, and RunCam Thumb recording. Designed for compact endurance flight and stable cinematic footage.", tags: ["FPV", "UAV", "Li-ion", "PA6-CF", "Analog Video"], problem: "Existing cinematic FPV drones are either too large to be truly portable for field operations, or too small to carry high-quality recording equipment with adequate flight times.", constraints: ["Sub-250g target weight", "Must carry external HD camera (RunCam)", "Minimum 8-minute endurance", "High durability for field crashes"], designProcess: "Evaluated multiple frame materials before selecting PA6-CF for its stiffness-to-weight ratio. Calculated thrust requirements and selected motors optimized for Li-ion cell discharge rates rather than standard LiPo packs.", techStack: ["Betaflight", "PA6-CF Frame", "Li-ion 18650 Cells", "RunCam Thumb Pro", "Analog VTX"], iterations: ["V1: Standard carbon frame, too heavy, poor flight time.", "V2: Switched to PA6-CF, optimized motor kv for Li-ion packs, yielding +40% endurance."], failures: "Initial wiring gauge was too thin for peak current draw, causing voltage sag and early low-battery warnings. Re-wired with thicker gauge and optimized soldering joints.", results: "Achieved targeted flight time. Smooth footage acquisition. Frame survived 10+ hard field crashes with no structural failure.", youtubeLink: true,
  },
  airbrakes: {
    title: "Airbrakes System — Alabama Rocketry", status: "Completed Prototype", date: "2025–2026", summary: "Led mechanical airbrake development after inheriting a delayed system mid-cycle. Advanced CAD, prototyping, servo actuation, Arduino integration, tight-tolerance fitment, and carbon fiber-compatible fabrication.", tags: ["Rocketry", "CAD", "Servo Actuation", "Arduino"], problem: "Inherited a critically delayed airbrake mechanism mid-cycle that needed to integrate into a high-powered rocket payload section without compromising structural integrity.", constraints: ["Severe time constraints", "Strict space limitations within the airframe", "Must interface with existing flight computer", "High aerodynamic loading at deployment"], designProcess: "Conducted an immediate system audit. Scrapped overly complex linkages in favor of a direct-drive servo mechanism to increase reliability. Transitioned to 3D printed prototyping for rapid fit-checks before final fabrication.", techStack: ["Fusion 360", "Arduino", "High-Torque Servos", "Carbon Fiber", "3D Printing (PETG)"], iterations: ["Prototype 1: Fitment test, tolerances too loose causing binding.", "Prototype 2: Adjusted tolerances, verified servo throw limits.", "Final: Carbon fiber compatible integration."], failures: "System did not fully qualify for flight due to timeline limitations inherited at the start. However, the mechanism itself was successfully bench-tested.", results: "Advanced a dead project to a functional bench prototype. Learned crucial lessons about system integration, inheriting technical debt, and managing deadlines.", youtubeLink: false,
  },
};

export const fallbackCaseStudy: CaseStudyProject = {
  title: "Project Documentation", status: "Archived", date: "202X", summary: "Technical documentation currently unavailable.", tags: ["Archived"], problem: "Data not found.", constraints: ["N/A"], designProcess: "N/A", techStack: ["N/A"], iterations: ["N/A"], failures: "N/A", results: "N/A",
};
