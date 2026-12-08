// Paths are relative to the site root, for example "./assets/images/my-photo.jpg".
window.siteContent = {
  portrait: {
    src: "./assets/images/portrait-preview.jpg",
    alt: "Sample portrait from the home page reference",
    position: "center",
  },
  // Add your CV to assets, then set a path such as "./assets/nicholas-lu-cv.pdf".
  cv: "",
  social: {
    github: "https://github.com/nicholaslupdx",
    linkedin: "",
  },
  // Add photos in display order. Location is shown under the active slide.
  gallery: [
    {
      src: "./assets/images/cascade-pass-preview.jpg",
      alt: "A hiker on a trail in front of forested mountain ridges",
      location: "Cascade Pass, WA",
    },
    {
      // Jeff Hollett, public domain: https://commons.wikimedia.org/wiki/File:Sahale_Arm_(42110743460).jpg
      src: "./assets/images/sahale-arm.jpg",
      alt: "Snow-streaked peaks surrounding a rocky alpine valley",
      location: "Sahale Arm, WA",
    },
    {
      // adrian, CC0: https://commons.wikimedia.org/wiki/File:Olympic_National_Park_(Unsplash).jpg
      src: "./assets/images/hurricane-ridge.jpg",
      alt: "A winding path through a misty evergreen forest",
      location: "Hurricane Ridge, WA",
    },
    {
      // National Park Service, public domain: https://commons.wikimedia.org/wiki/File:Mount_Rainier_from_Spray_Park_(539e94e6-3b45-4491-bbab-e9b3959571a8).JPG
      src: "./assets/images/spray-park.jpg",
      alt: "Mount Rainier above evergreens and a wildflower meadow",
      location: "Spray Park, WA",
    },
    {
      // Danielle Archuleta / NPS, public domain: https://commons.wikimedia.org/wiki/File:Bluffs_visitor_walking_sunset_ruby_beach_coast_d_archuleta_march_04_2015_(17371583691).jpg
      src: "./assets/images/ruby-beach.jpg",
      alt: "A person crossing a beach beneath a steep coastal bluff",
      location: "Ruby Beach, WA",
    },
  ],
  // Duplicate a project to add a row. Details appear when the row is opened.
  // Optional links: [{ label: "Source code", href: "https://github.com/..." }]
  projects: [
    {
      year: "2026",
      title: "Integrated Robotic Actuator",
      summary: "High-torque actuator design, torque sensing trade studies, and motor control firmware.",
      details: [
        "This project brings together the mechanical design of a high-torque actuator, a comparison of ways to measure torque, and the firmware that controls its motor.",
      ],
    },
    {
      year: "2025",
      title: "Out-of-Order Processor Pipeline",
      summary: "SystemVerilog pipelined CPU architecture with micro-op queues and branch prediction.",
      details: [
        "A CPU pipeline built in SystemVerilog that queues micro-operations for out-of-order execution and predicts branches to keep instructions flowing.",
      ],
    },
    {
      year: "2025",
      title: "Bipedal Locomotion Controller",
      summary: "Reinforcement learning walking policies and C++ hardware abstraction for humanoid robots.",
      details: [
        "The controller pairs a walking policy trained with reinforcement learning with a C++ layer for communicating with the robot hardware.",
      ],
    },
    {
      year: "2024",
      title: "Actuator Test Bench Pipeline",
      summary: "Automated Python data synchronization and torque characterization tooling.",
      details: [
        "Python tooling aligns data recorded during actuator tests so the synchronized measurements can be used to characterize torque.",
      ],
    },
  ],
};
