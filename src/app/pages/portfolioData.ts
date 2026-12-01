export type Project = {
  id: string;
  title: string;
  year?: string;
  state: string;
  role: string;
  summary: string;
  contribution: string;
  outcomeHeading: string;
  outcome: string;
  tools: string[];
};

export const projects: Project[] = [
  {
    id: "micro-drone",
    title: "Micro FPV camera drone",
    year: "2026",
    state: "Flight-tested",
    role: "Designer and builder",
    summary: "I built a compact FPV drone that carried an HD camera and flew for over 12 minutes.",
    contribution: "I chose a carbon-fiber-filled nylon frame and matched the motors to lithium-ion cells. Early flights triggered low-battery warnings under load, so I replaced the power wiring with thicker wire.",
    outcomeHeading: "Flight test",
    outcome: "The drone exceeded the eight-minute flight-time goal and recorded video with a RunCam Thumb Pro.",
    tools: ["Betaflight", "PA6-CF", "18650 lithium-ion cells", "RunCam Thumb Pro"],
  },
  {
    id: "airbrakes",
    title: "Alabama Rocketry airbrakes",
    year: "2025–26",
    state: "Bench-tested prototype",
    role: "Mechanical systems lead",
    summary: "I led the mechanical redesign of a competition rocket’s airbrakes and brought the mechanism to a working bench prototype.",
    contribution: "I took over the project mid-cycle. I revised the CAD, simplified the linkage to direct servo actuation, and used 3D-printed parts to check clearances inside the airframe. I also worked on servo integration and verified the mechanism’s travel.",
    outcomeHeading: "Bench test",
    outcome: "The team got the mechanism working on the bench. Flight qualification remained outstanding at the end of the project.",
    tools: ["Fusion 360", "PETG prototypes", "Servo actuation", "Arduino"],
  },
  {
    id: "5-inch-fpv",
    title: "5-inch FPV freestyle drone",
    year: "2025",
    state: "Flight-tested",
    role: "Builder and pilot",
    summary: "I scratch-built, wired, and tuned an analog FPV quadcopter and tested it to roughly 1.3 miles.",
    contribution: "I soldered and wired the electronics, integrated the speed controllers and brushless motors, and tuned and repaired the quad between flights.",
    outcomeHeading: "Flight test",
    outcome: "I recorded a maximum flight time of about 12 minutes and a tested range of roughly 1.3 miles.",
    tools: ["Analog FPV", "Electronic speed controllers", "Brushless motors", "Soldering"],
  },
  {
    id: "autonomous-tracker",
    title: "Autonomous quadcopter",
    state: "Research and planning",
    role: "Systems planning",
    summary: "I’m planning a quadcopter that uses onboard computer vision and range sensing.",
    contribution: "I’ve outlined how a Raspberry Pi 5, LiDAR, and a Cube Orange+ flight controller could work together. I’m studying computer vision with OpenCV before integrating the hardware.",
    outcomeHeading: "Current status",
    outcome: "The project is in the architecture and hardware planning stage. Integration and flight testing are still ahead.",
    tools: ["Raspberry Pi 5", "LiDAR", "Cube Orange+", "OpenCV"],
  },
];
