// Paths are relative to the site root, for example "./assets/images/my-photo.jpg".
window.siteContent = {
  portrait: {
    src: "./assets/images/portrait.jpg",
    alt: "Sample portrait from the home page reference",
    position: "center",
  },
  // Add your CV to assets, then set a path such as "./assets/nicholas-lu-cv.pdf".
  cv: "./assets/resume.pdf",
  social: {
    github: "https://github.com/nicholaslupdx",
    linkedin: "https://www.linkedin.com/in/nicholas-lu-um/",
  },
  // Add photos in display order. Location is shown under the active slide.
  gallery: [
    {
      src: "./assets/images/tart.jpg",
      alt: "A delectable dessert",
      location: "Ann Arbor, MI",
    },
    {
      src: "./assets/images/red_sun.jpg",
      alt: "A crimson sun over the beautiful Detroit ...construction?",
      location: "Somewhere near Detroit, MI",
    },
    {
      src: "./assets/images/texas_roadhouse.jpg",
      alt: "Mmm... steak... (Can you tell I like food?)",
      location: "Ann Arbor, MI",
    },
    {
      src: "./assets/images/somerset.jpg",
      alt: "A monument to mankinds achievement... or a vessel for Shake Shack?",
      location: "Troy, MI",
    },
    {
      src: "./assets/images/trophy.jpg",
      alt: "Many of these pictures are unserious, but winning the American Solar Challenge is one of the happiest momements of my life. Solar car changed my life.",
      location: "Casper, WY",
    },
    {
      src: "./assets/images/pumpkin.jpg",
      alt: "Puuumpkin!!!",
      location: "Fenton, MI",
    },
    {
      src: "./assets/images/seattle.jpg",
      alt: "Pike Place Market, home of flying fish!",
      location: "Seattle, WA",
    },
    
  ],
  // Duplicate a project to add a row. Details appear when the row is opened.
  // Optional links: [{ label: "Source code", href: "https://github.com/..." }]
  projects: [
    {
      year: "2026",
      title: "Custom Torque Sensor - Schaeffler",
      summary: "Researched and developed a novel torque sensor for strainwave actuators",
      details: [
        "Over my summer internship at the Schaeffler Group in Troy, MI, I researched methods to accomplish torque sensing without an explicit strain-gauge sensor. I characterized actuators and created mathematical models to derive torque from various proxy signals. Work was packaged as a low-latency task that can be run in the background and not interfere with high-speed controls.",
      ],
    },
    {
      year: "2026",
      title: "SMT R10K Processor",
      summary: "SystemVerilog OoO R10K core that supports 2 concurrent threads",
      details: [
        "Designed an OoO R10K core for RISC-V. Core had many advanced features including dual thread support, speculative load store queues, tournament branch prediction, and non-blocking caches.",
      ],
    },
    {
      year: "2025",
      title: "Tamagotchi Battler",
      summary: "Pocket sized Pokemon-like friend!",
      details: [
        "Created a pocket-sized console that allows the user to play with their own Tamagotchi-style friend. Creature can grow as user walks, responds to external temperature, and can battle other consoles over bluetooth! Due to extremely small flash on the MCU we streamed in all visual/audio assets using DMA over SPI.",
      ],
    },
  ],
};
