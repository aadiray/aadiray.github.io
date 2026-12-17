// ============================================================
//  YOUR SITE CONTENT: edit this file to update the website.
//
//  - Each entry goes between { and }, with a comma after the }.
//  - kind is one of: "project", "research", "course", "repo"
//  - Photos/videos: put the file in the images/ folder, then list it,
//      e.g. pics: ["images/transit-sim-1.jpg", "images/transit-sim-2.jpg"]
//  - PDFs: put the file in the files/ folder, e.g. pdf: "files/exoplanet-paper.pdf"
//  - Links must start with https://
//  - Use file names without spaces or brackets.
// ============================================================

window.SITE = {
  profile: {
    name: "Aadi Ray",
    tagline: "Future electrical engineer. I model things in code, then build them with my hands.",
    about: "International Baccalaureate Diploma student taking Higher Level Physics, Chemistry and Mathematics: Analysis and Approaches. I work on research in astronomy and solar power, and I'm building small electronics projects.",
    github: "aadiray",
    email: "",          // e.g. "you@example.com"
    linkedin: "",       // e.g. "https://www.linkedin.com/in/..."
    cv: ""              // e.g. "files/resume.pdf"
  },

  items: [
    // ---------- HANDS-ON PROJECTS ----------
    {
      kind: "project",
      title: "CoolCap: a mushroom-mycelium roof liner",
      where: "Conrad Challenge", date: "2026–27", status: "Team captain",
      summary: "An insulating panel grown from mushroom mycelium and local crop waste that clips under metal or cement-sheet roofs to keep homes cooler. I lead the team and wrote our Innovation Brief.",
      tools: "Materials research, product design",
      link: "", linkText: "", pics: [], pdf: ""
    },
    {
      kind: "project",
      title: "Descreened news and games site",
      where: "Descreened (non-profit)", date: "2026", status: "",
      summary: "A New York Times-style website for our screen-time non-profit, with international news tabs and playable word games: Wordle, Connections, Mini, Midi and a crossword.",
      tools: "HTML, CSS, JavaScript",
      link: "", linkText: "", pics: [], pdf: ""
    },

    // ---------- RESEARCH ----------
    {
      kind: "research",
      title: "A known planet sets the detection floor: pi Mensae",
      where: "Independent project", date: "December 2026", status: "Paper written",
      summary: "An injection-recovery study of NASA TESS data for pi Mensae, home of TESS's first planet. My pipeline independently re-detects pi Mensae c, and shows that the planet sets the search's detection floor: with it left in, injected transits are only found at 250 parts per million and deeper; masking it lowers that to 70 parts per million.",
      tools: "Python, lightkurve, astropy, LaTeX",
      link: "https://github.com/aadiray/exoplanet-injection-recovery", linkText: "View code", pics: [], pdf: "files/pi-mensae-injection-recovery.pdf"
    },
    {
      kind: "research",
      title: "Solar array layouts under partial shading",
      where: "For the Journal of Student Research", date: "2026", status: "Writing up",
      summary: "A simulation study of how series-parallel, total-cross-tied and bridge-linked photovoltaic array layouts affect power loss when part of the array is shaded.",
      tools: "Simulation, Python",
      link: "", linkText: "", pics: [], pdf: ""
    },
    {
      kind: "research",
      title: "Sparse sensor research paper",
      where: "Institute of Electrical and Electronics Engineers-connected", date: "2026", status: "Presented",
      summary: "Research paper on sparse sensing, which I presented.",
      tools: "",
      link: "", linkText: "", pics: [], pdf: ""
    },

    // ---------- COURSES ----------
    {
      kind: "course",
      title: "CS50: Introduction to Computer Science",
      where: "Harvard (online)", date: "2026", status: "Completed",
      summary: "", tools: "C, Python, SQL",
      link: "", linkText: "", pics: [], pdf: ""
    },

    // ---------- GITHUB REPOSITORIES ----------
    {
      kind: "repo",
      title: "exoplanet-injection-recovery",
      where: "Python", date: "", status: "",
      summary: "Injection-recovery pipeline for TESS light curves, applied to pi Mensae.",
      tools: "",
      link: "https://github.com/aadiray/exoplanet-injection-recovery", linkText: "View on GitHub",
      pics: [], pdf: ""
    }
  ]
};
