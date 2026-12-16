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
      title: "How faint a planet can TESS find?",
      where: "Independent project", date: "2026", status: "In progress",
      summary: "An injection-recovery study on real NASA Transiting Exoplanet Survey Satellite light curves: I inject synthetic transits of known depth and period, run a transit search and check whether they are recovered. On my validation star, detection cut off sharply between 650 and 700 parts per million at a 3.5-day period, and every failed recovery returned the same spurious 6.269-day period.",
      tools: "Python, lightkurve, pandas, Jupyter",
      link: "", linkText: "", pics: [], pdf: ""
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
      summary: "Pipeline for measuring transit-detection sensitivity on TESS light curves.",
      tools: "",
      link: "https://github.com/aadiray/exoplanet-injection-recovery", linkText: "View on GitHub",
      pics: [], pdf: ""
    }
  ]
};
