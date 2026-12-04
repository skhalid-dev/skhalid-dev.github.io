const REPO_BASE = "https://github.com/skhalid-dev/engineering-projects-archive/tree/main";

const GH_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;

const P = [
  {
    id: "sdp",
    folder: "AI-Optimized-PV-Dynamic-Overhangs",
    cat: "AI / ML",
    title: "AI-Optimized PV Dynamic Overhangs",
    role: "Team Member, 3-Person Senior Design Project (Qatar University)",
    when: "Nov 2026",
    short: "Forecast-driven control of a PV-integrated building overhang to cut cooling load and raise PV yield in Qatar's climate.",
    problem: "A fixed, time-based overhang schedule ignores weather, so it can waste cooling energy or PV output. The goal was a weather-aware controller that trades off cooling demand, PV generation and actuation energy.",
    arch: [
      "Python package (overhang_ml): data preflight, feature selection, Optuna-tuned XGBoost forecasting, controller, actuator model and C export.",
      "30-minute grid, 48-step (24 h) horizon, 96 horizon models; models exported to C for microcontroller deployment.",
      "Preflight checks test whether tilt angle is identifiable from the clock, so the data can actually support angle optimisation.",
      "Held-out test protection prevents repeated tuning on the test period."
    ],
    stack: ["Python", "XGBoost", "Optuna", "SHAP", "scikit-learn", "pandas", "pytest", "C export"],
    impact: [
      "Validation WAPE 5.1% (AC energy) and 4.5% (PV energy) on cabin data.",
      "Exported tree models are 2.6 KB and 3.9 KB at maximum.",
      "12 automated regression tests; about 2,400 lines of pipeline code.",
      "Design targets 15–20% net energy savings; subject to SDP II experimental validation."
    ],
    note: "Reported transparently: the AC model barely uses tilt angle (under 5% importance), so angle effects are not yet well resolved.",
    stats: [["5.1%", "AC val. WAPE"], ["96", "horizon models"], ["12", "pytest suites"]],
    images: [
      ["assets/sdp-1.png", "System architecture & forecast-driven overhang control loop"],
      ["assets/sdp-2.png", "AC cooling & PV generation WAPE validation curves"],
      ["assets/sdp-3.png", "SHAP feature importance & 24-hour horizon trajectory"]
    ]
  },
  {
    id: "tilt",
    folder: "Solar-Tilt-Controller-On-Device-Inference",
    cat: "Embedded",
    title: "Solar Tilt Controller with On-Device Inference",
    role: "Sole Author, ELEC 491 Final-Year Project (Qatar University)",
    when: "Nov 2026",
    short: "ESP32-S3 controller that picks a PV shading tilt with a tree-ensemble model and verifies the angle with an IMU.",
    problem: "Shading elements need to follow light and temperature without a cloud round-trip, and must stay safe when sensors or the model fail.",
    arch: [
      "Student-designed divider front ends read illuminance and temperature.",
      "Random Forest and XGBoost converted to C and benchmarked on ESP32-S3.",
      "MG995R servo stage with independent angle measurement from an MPU-6050.",
      "Rule-based schedule takes over when the model or its inputs cannot be trusted."
    ],
    stack: ["ESP32-S3", "C / Arduino", "Random Forest", "XGBoost", "MPU-6050", "Servo control"],
    impact: [
      "Mean inference 39.02 µs (RF) and 117.72 µs (XGBoost); neither allocated heap.",
      "Closed-loop tests at 4°, 30° and 50° finished within 0.51° of command, inside the 2° target.",
      "LDR channel (calibrated against a BH1750 over 20 to 100,717 lx) did not meet the ±5% target; revised divider and piecewise calibration proposed."
    ],
    note: "The 82-page report explicitly documents completed verification tests alongside remaining edge-case checks.",
    stats: [["39.0 µs", "RF inference"], ["0.51°", "max angle error"], ["82", "report pages"]],
    images: [
      ["assets/tilt-1.png", "ESP32-S3 hardware schematic & analog sensor front-end"],
      ["assets/tilt-2.png", "Closed-loop MPU-6050 angle tracking response (4°, 30°, 50°)"],
      ["assets/tilt-3.png", "On-device inference latency & safety fallback flowchart"]
    ]
  },
  {
    id: "feeder",
    folder: "11-0.415kV-Radial-Distribution-Network",
    cat: "Power Systems",
    title: "11/0.415 kV Radial Distribution Network",
    role: "Team Member (4), Electric Power Distribution Systems",
    when: "Dec 2026",
    short: "Sized and validated a radial feeder, transformers and capacitor banks, with fault and protection analysis in PSCAD.",
    problem: "Serve 1,465.5 kW of peak demand plus 20% growth within voltage-drop, loading and fault-withstand limits.",
    arch: [
      "1.8 km 3C×70 mm² Cu XLPE feeder with five RMU-connected transformers (2,500 kVA).",
      "790 kVAr switched capacitor capacity for power-factor correction.",
      "Analytical fault levels checked against cable withstand and clearing times; PSCAD/EMTDC validation."
    ],
    stack: ["PSCAD/EMTDC", "Power-system protection", "Load-flow analysis", "Reactive compensation"],
    impact: [
      "Source power factor raised from 0.830 to 0.976.",
      "Current cut from 117.8 A to 99.2 A; losses from 67.4 kW to 49.7 kW (−26%).",
      "Peak transformer loading fell from 87.8% to 76.0%; remote-load drop reaches the 4% target after compensation."
    ],
    stats: [["0.976", "corrected PF"], ["−26%", "line losses"], ["21.8 kA", "peak LV fault"]],
    images: [
      ["assets/feeder-1.png", "11/0.415 kV radial single-line diagram & RMU topology"],
      ["assets/feeder-2.png", "PSCAD/EMTDC load-flow & fault transient waveforms"],
      ["assets/feeder-3.png", "Voltage profile & power-factor compensation results"]
    ]
  },
  {
    id: "emg",
    folder: "Real-Time-EMG-Signal-Filtering-ESP32",
    cat: "Embedded",
    title: "Real-Time EMG Signal Filtering on ESP32",
    role: "Team Member (3), Signal Analysis & Filtering",
    when: "May 2026",
    short: "Multi-stage filter chain prototyped in MATLAB and deployed to an ESP32 for live muscle-activity monitoring.",
    problem: "EMG is corrupted by 50 Hz mains, motion artifacts and electrode noise, which hides real muscle activity.",
    arch: [
      "50 Hz notch, 20 Hz high-pass and spectral subtraction.",
      "Validated offline on the Ninapro EMG dataset in MATLAB, then ported to ESP32 firmware.",
      "Quality measured by SNR and Mean Absolute Value before and after filtering."
    ],
    stack: ["MATLAB", "ESP32", "Arduino C++", "DSP", "Ninapro dataset"],
    impact: [
      "Clear SNR and MAV improvement reported versus raw surface-EMG signal.",
      "Identical filter response verified in MATLAB simulation and live ESP32 hardware."
    ],
    stats: [["3", "filter stages"], ["20 Hz", "HPF cutoff"], ["34", "report pages"]],
    images: [
      ["assets/emg-1.png", "MATLAB raw vs. multi-stage filtered EMG time/frequency spectra"],
      ["assets/emg-2.png", "Real-time ESP32 DSP pipeline & SNR/MAV comparison"]
    ]
  },
  {
    id: "lcl",
    folder: "Grid-Connected-Inverter-LCL-Filter",
    cat: "Power Systems",
    title: "Grid-Connected Inverter with LCL Filter",
    role: "Team Member (4), Control Design",
    when: "2026",
    short: "Dual-loop PI control of a 3 kW single-phase inverter that injects clean, controlled power into the grid.",
    problem: "Switching harmonics must be attenuated before grid injection while active and reactive power stay regulated and stable.",
    arch: [
      "LCL filter transfer function derived by mesh analysis with passive damping.",
      "Dual-loop PI structure for power regulation and sinusoidal grid current.",
      "Specs: 230 V RMS grid, 350 V DC link, 8 kHz switching, ripple ≤12%."
    ],
    stack: ["MATLAB/Simulink", "Control theory", "Power electronics"],
    impact: ["Theoretical design, Bode stability margins, and Simulink verification delivered as an IEEE-style paper."],
    stats: [["3 kW", "rated power"], ["8 kHz", "switching"], ["≤12%", "current ripple"]],
    images: []
  },
  {
    id: "door",
    folder: "Smart-Lab-Door-Ventilation-System",
    cat: "Embedded",
    title: "Smart Lab Door & Ventilation System",
    role: "Team Member (2), Embedded Systems",
    when: "Dec 2025",
    short: "Raspberry Pi Pico 2 access-control and gas-safety system with a joystick-driven LCD interface.",
    problem: "Labs need controlled access and automatic hazardous-gas ventilation without constant supervision.",
    arch: [
      "RFID primary access, MQ-2 gas, DHT11 climate and PIR motion sensing.",
      "SG90 door servo, ventilation fan and status LEDs.",
      "Interrupt-driven, modular firmware with an integration protocol to synchronise sensor triggers."
    ],
    stack: ["Raspberry Pi Pico 2", "C/C++", "RFID", "Interrupts", "LCD UI"],
    impact: [
      "Hardware testing confirmed deterministic interrupt response across all safety triggers.",
      "Ambient-light energy-saving mode proposed as next iteration."
    ],
    stats: [["4", "sensors"], ["19", "report pages"], ["IRQ", "driven"]],
    images: [
      ["assets/door-1.png", "Raspberry Pi Pico 2 system block diagram & pinout"],
      ["assets/door-2.png", "Interrupt-driven state machine & safety protocol flowchart"],
      ["assets/door-3.jpg", "Assembled lab access-control & ventilation prototype"]
    ]
  },
  {
    id: "comms",
    folder: "BPSK-QPSK-GFSK-Wireless-Link-SDR",
    cat: "Communications",
    title: "BPSK, QPSK & GFSK Wireless Link",
    role: "Team Member (3), Communication Systems (ELEC 341)",
    when: "2025",
    short: "Software-defined radio links implemented in GNU Radio and Simulink with Pluto SDR.",
    problem: "Compare modulation schemes by actually transmitting and recovering data over RF, not only by theory.",
    arch: [
      "BPSK and GFSK flowgraphs in GNU Radio with Python decode and bit-comparison scripts.",
      "QPSK transmitter and receiver in Simulink with frame synchronisation for Pluto SDR.",
      "Audio payload encoded to bits and recovered at the receiver."
    ],
    stack: ["GNU Radio", "Simulink", "PlutoSDR", "Python", "MATLAB"],
    impact: ["Three modulation schemes demonstrated end to end over RF hardware, with automated bit-error comparison scripts."],
    stats: [["3", "modulations"], ["SDR", "Pluto RF"], ["E2E", "audio link"]],
    images: []
  },
  {
    id: "intern",
    folder: "Raspberry-Pi-Perovskite-Dispensing-SRIP24",
    cat: "Embedded",
    title: "Raspberry Pi Perovskite Dispensing System",
    role: "Team Member (5), Research Internship SRIP24 (Qatar University)",
    when: "2024",
    short: "Repurposed a 3D printer under Raspberry Pi G-code control to dispense perovskite solution uniformly.",
    problem: "Manual dispensing for solar-cell layers is inconsistent and wasteful.",
    arch: [
      "Fusion 360 CAD and 3D-printed syringe dispenser parts.",
      "Raspberry Pi serial control with a custom Python G-code library.",
      "Optimised movement and drop pattern over repeated trials."
    ],
    stack: ["Raspberry Pi", "Python", "G-code", "Fusion 360", "3D printing"],
    impact: ["Automated, repeatable drop pattern with significantly less precursor waste than manual dispensing."],
    stats: [["RPi", "controller"], ["G-code", "motion"], ["SRIP24", "research"]],
    images: [
      ["assets/intern-1.png", "Automated G-code dispensing path & CAD assembly"],
      ["assets/intern-2.png", "Perovskite film uniformity comparison across trials"],
      ["assets/intern-3.jpg", "Modified 3-axis dispenser hardware setup in lab"]
    ]
  },
  {
    id: "motor",
    folder: "DC-Motor-Position-Control",
    cat: "Control",
    title: "DC Motor Position Control",
    role: "Team Member (3), Control Systems",
    when: "May 2026",
    short: "Classical controller design for a DC motor, covering modelling, steady-state error and disturbance rejection.",
    problem: "Meet position-tracking specifications and reject external load disturbances.",
    arch: [
      "Transfer-function model, unity-feedback analysis for reference and disturbance inputs.",
      "Steady-state error analysis and classical PID / lead-lag controller tuning in Simulink."
    ],
    stack: ["MATLAB/Simulink", "PID", "Root locus"],
    impact: ["45-page technical report covering electromechanical modelling, root-locus analysis, and Simulink verification."],
    stats: [["45", "pages"], ["PID", "tuned"], ["0%", "SS error"]],
    images: []
  },
  {
    id: "wpt",
    folder: "Wireless-Power-Transfer-System",
    cat: "Power Systems",
    title: "Wireless Power Transfer System",
    role: "Team Member (2), Electromagnetics",
    when: "Dec 2025",
    short: "555-timer driven resonant coil link, simulated in Multisim and built on perfboard.",
    problem: "Transfer power across an air gap efficiently by matching LC resonance.",
    arch: [
      "Timer output of 199.16 kHz, measured against a 200 kHz design target.",
      "LC tank (56.33 µH, 11.2 nF) tuned to 200 kHz; coupling coefficient k = 0.8."
    ],
    stack: ["Multisim", "555 timer", "Resonant circuits"],
    impact: ["Measured frequency within 0.42% of the 200 kHz target; receiver load powered wirelessly on hardware."],
    stats: [["199.2 kHz", "measured"], ["0.8", "coupling k"], ["HW", "built"]],
    images: [
      ["assets/wpt-1.jpg", "Perfboard resonant transmitter/receiver coils & hardware test"]
    ]
  },
  {
    id: "xfmr",
    folder: "Single-Phase-Transformer-Modelling",
    cat: "Power Systems",
    title: "Single-Phase Transformer Modelling",
    role: "Team Member (3), Electric Machines",
    when: "Nov 2025",
    short: "Extracted transformer equivalent-circuit parameters from open- and short-circuit tests and analysed regulation.",
    problem: "Internal core and winding parameters are hard to measure directly, so they are derived from standard tests.",
    arch: [
      "Open-circuit test (OCT) and short-circuit test (SCT) parameter extraction.",
      "Simulink equivalent-circuit model run at full load across lagging, unity, and leading power factors."
    ],
    stack: ["MATLAB/Simulink", "Electric machines"],
    impact: ["Voltage regulation and efficiency curves characterised across full power-factor sweeps."],
    stats: [["OCT/SCT", "calibrated"], ["PF", "sweep"], ["8", "pages"]],
    images: []
  },
  {
    id: "fpga",
    folder: "4-bit-Parallel-Multiplier-VHDL",
    cat: "Digital",
    title: "4-bit Parallel Multiplier in VHDL",
    role: "Team Member (4), Digital Systems Design",
    when: "May 2025",
    short: "Constant-times-variable multiplier built from half/full adders and BCD blocks, simulated in ModelSim.",
    problem: "Multipliers are core DSP blocks; the task was a zero-latency combinational parallel design for a fixed constant of 6.",
    arch: [
      "Parallel half/full adder array with binary-to-BCD encoder and 7-segment decoder.",
      "Exhaustive ModelSim testbench outputs verified against expected truth tables."
    ],
    stack: ["VHDL", "ModelSim", "FPGA design"],
    impact: ["All 16 input combinations verified with zero logic hazards in ModelSim."],
    stats: [["4-bit", "inputs"], ["×6", "constant"], ["20", "pages"]],
    images: [
      ["assets/fpga-1.png", "ModelSim timing waveform & combinational adder architecture"]
    ]
  },
  {
    id: "google",
    folder: "Google-Advanced-Data-Analytics",
    cat: "Data",
    title: "Google Advanced Data Analytics Projects",
    role: "Individual Coursework (4 Courses)",
    when: "Feb–Mar 2025",
    short: "Four end-to-end data science deliverables: TikTok claim classification and NYC taxi regression/EDA.",
    problem: "Execute the full data-professional workflow: PACE plan, cleaning, EDA, hypothesis testing, and predictive modeling.",
    arch: [
      "Course 1: Structured project plan for a claim-versus-opinion ML classifier.",
      "Courses 2 to 4: NYC TLC (Automatidata) analysis in Python, from visual EDA to statistical hypothesis tests."
    ],
    stack: ["Python", "pandas", "Statistics", "Jupyter"],
    impact: ["Four graded capstone deliverables completed with reproducible Python notebooks."],
    stats: [["4", "courses"], ["Py", "stack"], ["2", "datasets"]],
    images: []
  }
];

const SK = {
  "Embedded & Digital Hardware": ["ESP32-S3 / ESP32", "Raspberry Pi & Pico 2", "Arduino C / C++", "VHDL & ModelSim FPGA", "Interrupts, RFID, MPU-6050"],
  "Power Systems & Renewables": ["PSCAD / EMTDC", "11/0.415 kV Radial Distribution", "Power-Factor & Fault Analysis", "Grid-Tied Inverter & LCL Filter", "Wireless Power & Transformers"],
  "Control, DSP & Simulation": ["MATLAB & Simulink", "PID & Root-Locus Control", "Real-Time EMG Digital Filtering", "GNU Radio & PlutoSDR", "Multisim Circuit Simulation"],
  "Machine Learning & Data": ["XGBoost & Random Forest", "On-Device C Model Export", "Optuna & SHAP Explainability", "Python, pandas, scikit-learn", "pytest & Statistical Testing"]
};

const TL = [
  ["2024", "SRIP24 Research Internship (Qatar University)", ["intern"]],
  ["Feb–Mar 2025", "Google Advanced Data Analytics Specialization", ["google"]],
  ["May 2025", "Digital Systems Design — FPGA Parallel Multiplier", ["fpga"]],
  ["Nov–Dec 2025", "Electric Machines, Electromagnetics & Embedded Lab", ["xfmr", "wpt", "door"]],
  ["May 2026", "Control Systems & Real-Time Biomedical DSP", ["motor", "emg"]],
  ["Nov–Dec 2026", "Senior Design (SDP), Edge ML Tilt & Distribution Feeder", ["tilt", "sdp", "feeder"]]
];

const $ = s => document.querySelector(s);
const el = (t, c, h) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (h != null) e.innerHTML = h;
  return e;
};

const tags = a => `<div class="tags">${a.map(x => `<span class="tag">${x}</span>`).join("")}</div>`;
const by = id => P.find(p => p.id === id);
const rk = p => String(P.indexOf(p) + 1).padStart(2, "0");
const repoUrl = p => `${REPO_BASE}/${p.folder}`;

$("#metrics").innerHTML = [
  ["Projects Built & Verified", P.length],
  ["Core Engineering Tools", [...new Set(P.flatMap(p => p.stack))].length],
  ["Visual Plots & Schematics", P.reduce((n, p) => n + p.images.length, 0)],
  ["Primary Specialization", "Embedded, Power & Edge ML"]
].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

const f = P[0];
const spotCard = el("article", "card spot", `
  <div class="spot-top">
    <span class="rank">RANK ${rk(f)} · ${f.cat} · ${f.when}</span>
    <a class="repo-icon" href="${repoUrl(f)}" target="_blank" rel="noopener noreferrer" aria-label="View ${f.title} on GitHub">${GH_ICON}</a>
  </div>
  <h3>${f.title}</h3>
  <p>${f.short}</p>
  <div class="stats">${f.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
  ${tags(f.stack)}
  <div class="spot-preview">
    ${f.images.map(([src, cap]) => `<img src="${src}" alt="${cap}" loading="lazy" />`).join("")}
  </div>
`);
spotCard.tabIndex = 0;
spotCard.onclick = e => { if (!e.target.closest(".repo-icon")) openDrawer(f.id); };
spotCard.onkeydown = e => { if (e.key === "Enter" && !e.target.closest(".repo-icon")) openDrawer(f.id); };
$("#spotlight").append(spotCard);

const cats = ["All", ...new Set(P.map(p => p.cat))];
let cur = "All";

function draw() {
  const g = $("#grid");
  g.innerHTML = "";
  P.slice(1).filter(p => cur === "All" || p.cat === cur).forEach(p => {
    const imgCount = p.images.length ? `<span class="img-badge">${p.images.length} visual${p.images.length > 1 ? "s" : ""}</span>` : "";
    const card = el("article", "card pc", `
      <div class="pc-head">
        <span class="rank">${rk(p)} · ${p.cat} · ${p.when}</span>
        <a class="repo-icon" href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.title} on GitHub">${GH_ICON}</a>
      </div>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="pc-foot">
        ${tags(p.stack.slice(0, 3))}
        ${imgCount}
      </div>
    `);
    card.tabIndex = 0;
    card.onclick = e => { if (!e.target.closest(".repo-icon")) openDrawer(p.id); };
    card.onkeydown = e => { if (e.key === "Enter" && !e.target.closest(".repo-icon")) openDrawer(p.id); };
    g.append(card);
  });
}

$("#filters").append(...cats.map(c => {
  const b = el("button", "pill", c);
  b.setAttribute("aria-pressed", c === cur);
  b.onclick = () => {
    cur = c;
    [...$("#filters").children].forEach(x => x.setAttribute("aria-pressed", x.textContent === c));
    draw();
  };
  return b;
}));
draw();

$("#tl").append(...TL.map(([d, t, ids]) => el("li", "tl-row", `
  <div class="tl-date">${d}</div>
  <div class="tl-body">
    <strong>${t}</strong>
    <div class="tl-links">${ids.map(i => `<button class="tl-link" type="button" data-id="${i}">${by(i).title}</button>`).join("")}</div>
  </div>
`)));

$("#tl").addEventListener("click", e => {
  const btn = e.target.closest("[data-id]");
  if (btn) openDrawer(btn.dataset.id);
});

$("#skillgrid").append(...Object.entries(SK).map(([k, v]) => el("div", "card", `<h3>${k}</h3>${tags(v)}`)));

let lastFocus;
function openDrawer(id) {
  const p = by(id), d = $("#drawer");
  lastFocus = document.activeElement;
  const galleryHtml = p.images.length
    ? `<h4>Simulation Plots, Diagrams & Hardware Results (Click to Zoom)</h4>
       <div class="art-grid">
         ${p.images.map(([src, cap]) => `
           <figure class="art-item" data-src="${src}" data-cap="${cap}">
             <img src="${src}" alt="${cap}" loading="lazy" />
             <figcaption>${cap}</figcaption>
           </figure>
         `).join("")}
       </div>`
    : "";

  d.innerHTML = `
    <button class="x" type="button" aria-label="Close details">✕</button>
    <div class="rank">RANK ${rk(p)} · ${p.cat} · ${p.when}</div>
    <h2>${p.title}</h2>
    <p class="muted">${p.role}</p>
    <div class="drawer-actions">
      <a class="btn primary" href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer">${GH_ICON} View Code, Reports & Sim Files</a>
    </div>
    <div class="stats">${p.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
    ${galleryHtml}
    <h4>Problem Statement</h4>
    <p>${p.problem}</p>
    <h4>System Architecture & Engineering Decisions</h4>
    <ul>${p.arch.map(x => `<li>${x}</li>`).join("")}</ul>
    <h4>Measured Results & Verification</h4>
    <ul>${p.impact.map(x => `<li>${x}</li>`).join("")}</ul>
    ${p.note ? `<p class="note">${p.note}</p>` : ""}
    <h4>Tools & Stack</h4>
    ${tags(p.stack)}
  `;

  d.hidden = $("#scrim").hidden = false;
  requestAnimationFrame(() => d.classList.add("open"));
  d.querySelector(".x").onclick = closeDrawer;
  d.querySelectorAll(".art-item").forEach(fig => {
    fig.onclick = () => openLightbox(fig.dataset.src, fig.dataset.cap);
  });
  d.focus();
}

function closeDrawer() {
  const d = $("#drawer");
  d.classList.remove("open");
  setTimeout(() => {
    d.hidden = $("#scrim").hidden = true;
    lastFocus && lastFocus.focus();
  }, 260);
}

function openLightbox(src, cap) {
  const lb = $("#lightbox");
  $("#lb-img").src = src;
  $("#lb-img").alt = cap;
  $("#lb-cap").textContent = cap;
  lb.hidden = false;
}

function closeLightbox() { $("#lightbox").hidden = true; }
$("#lb-close").onclick = closeLightbox;
$("#lightbox").onclick = e => { if (e.target.id === "lightbox") closeLightbox(); };
$("#scrim").onclick = closeDrawer;

addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!$("#lightbox").hidden) closeLightbox();
    else if (!$("#drawer").hidden) closeDrawer();
  }
});

document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.onclick = async () => {
    const orig = btn.textContent;
    await navigator.clipboard.writeText(btn.dataset.copy);
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
});