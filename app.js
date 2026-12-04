const P=[
{id:"sdp",cat:"AI / ML",title:"AI-Optimized PV Dynamic Overhangs",role:"Team member, 3-person senior design project (Qatar University)",when:"Nov 2026",
 short:"Forecast-driven control of a PV-integrated building overhang to cut cooling load and raise PV yield in Qatar's climate.",
 problem:"A fixed, time-based overhang schedule ignores weather, so it can waste cooling energy or PV output. The goal was a weather-aware controller that trades off cooling demand, PV generation and actuation energy.",
 arch:["Python package (overhang_ml): data preflight, feature selection, Optuna-tuned XGBoost forecasting, controller, actuator model and C export.","30-minute grid, 48-step (24 h) horizon, 96 horizon models; models exported to C for microcontroller deployment.","Preflight checks test whether tilt angle is identifiable from the clock, so the data can actually support angle optimisation.","Held-out test protection prevents repeated tuning on the test period."],
 stack:["Python","XGBoost","Optuna","SHAP","scikit-learn","pandas","pytest","C export"],
 impact:["Validation WAPE 5.1% (AC energy) and 4.5% (PV energy) on cabin data.","Exported tree models are 2.6 KB and 3.9 KB at maximum.","12 automated regression tests; about 2,400 lines of pipeline code.","Design targets 15–20% net energy savings; this is subject to SDP II experimental validation."],
 note:"Reported honestly: the AC model barely uses tilt angle (under 5% importance), so angle effects are not yet well resolved.",
 stats:[["5.1%","AC val. WAPE"],["96","horizon models"],["12","tests"]]},
{id:"tilt",cat:"Embedded",title:"Solar Tilt Controller with On-Device Inference",role:"Sole author, ELEC 491 final-year project",when:"Nov 2026",
 short:"ESP32-S3 controller that picks a PV shading tilt with a tree-ensemble model and verifies the angle with an IMU.",
 problem:"Shading elements need to follow light and temperature without a cloud round-trip, and must stay safe when sensors or the model fail.",
 arch:["Student-designed divider front ends read illuminance and temperature.","Random Forest and XGBoost converted to C and benchmarked on ESP32-S3.","MG995R servo stage with independent angle measurement from an MPU-6050.","Rule-based schedule takes over when the model or its inputs cannot be trusted."],
 stack:["ESP32-S3","C / Arduino","Random Forest","XGBoost","MPU-6050","Servo control"],
 impact:["Mean inference 39.02 µs (RF) and 117.72 µs (XGBoost); neither allocated heap.","Closed-loop tests at 4°, 30° and 50° finished within 0.51° of command, inside the 2° target.","LDR channel (calibrated against a BH1750 over 20 to 100,717 lx) did not meet the ±5% target; a revised divider and piecewise calibration are proposed."],
 note:"The report states which required tests are complete and which remain.",
 stats:[["39 µs","RF inference"],["0.51°","max angle error"],["82","report pages"]]},
{id:"emg",cat:"Embedded",title:"Real-Time EMG Signal Filtering on ESP32",role:"Team member (3), Signal Analysis & Filtering",when:"May 2026",
 short:"Multi-stage filter chain prototyped in MATLAB and deployed to an ESP32 for live muscle-activity monitoring.",
 problem:"EMG is corrupted by 50 Hz mains, motion artifacts and electrode noise, which hides real muscle activity.",
 arch:["50 Hz notch, 20 Hz high-pass and spectral subtraction.","Validated offline on the Ninapro EMG dataset in MATLAB, then ported to ESP32 firmware.","Quality measured by SNR and Mean Absolute Value before and after filtering."],
 stack:["MATLAB","ESP32","Arduino C++","DSP","Ninapro dataset"],
 impact:["Clear SNR and MAV improvement reported versus raw signal.","Same algorithm verified in simulation and on hardware."],stats:[["3","filter stages"],["20 Hz","HPF cutoff"],["34","report pages"]]},
{id:"feeder",cat:"Power Systems",title:"11/0.415 kV Radial Distribution Network",role:"Team member (4), Electric Power Distribution Systems",when:"Dec 2026",
 short:"Sized and validated a radial feeder, transformers and capacitor banks, with fault and protection analysis in PSCAD.",
 problem:"Serve 1,465.5 kW of peak demand plus 20% growth within voltage-drop, loading and fault-withstand limits.",
 arch:["1.8 km 3C×70 mm² Cu XLPE feeder with five RMU-connected transformers (2,500 kVA).","790 kVAr switched capacitor capacity for power-factor correction.","Analytical fault levels checked against cable withstand and clearing times; PSCAD/EMTDC validation."],
 stack:["PSCAD/EMTDC","Power-system protection","Load-flow analysis","Reactive compensation"],
 impact:["Source power factor raised from 0.830 to 0.976.","Current cut from 117.8 A to 99.2 A; losses from 67.4 kW to 49.7 kW.","Peak transformer loading fell from 87.8% to 76.0%; remote-load drop reaches the 4% target after compensation.","Final relay and equipment checks remain conditional."],stats:[["0.976","corrected PF"],["−26%","losses"],["21.8 kA","peak LV fault"]]},
{id:"lcl",cat:"Power Systems",title:"Grid-Connected Inverter with LCL Filter",role:"Team member (4), control design",when:"2026",
 short:"Dual-loop PI control of a 3 kW single-phase inverter that injects clean, controlled power into the grid.",
 problem:"Switching harmonics must be attenuated before grid injection while active and reactive power stay regulated and stable.",
 arch:["LCL filter transfer function derived by mesh analysis with passive damping.","Dual-loop PI structure for power regulation and sinusoidal grid current.","Specs: 230 V RMS grid, 350 V DC link, 8 kHz switching, ripple ≤12%."],
 stack:["MATLAB/Simulink","Control theory","Power electronics"],impact:["Theoretical design and analysis delivered as an IEEE-style paper."],stats:[["3 kW","rated power"],["8 kHz","switching"],["7","pages"]]},
{id:"door",cat:"Embedded",title:"Smart Lab Door & Ventilation System",role:"Team member (2), Embedded Systems",when:"Dec 2025",
 short:"Raspberry Pi Pico 2 access-control and gas-safety system with a joystick-driven LCD interface.",
 problem:"Labs need controlled access and automatic hazardous-gas ventilation without constant supervision.",
 arch:["RFID primary access, MQ-2 gas, DHT11 climate and PIR motion sensing.","SG90 door servo, ventilation fan and status LEDs.","Interrupt-driven, modular firmware with an integration protocol to synchronise sensor triggers."],
 stack:["Raspberry Pi Pico 2","C/C++","RFID","Interrupts","LCD UI"],impact:["Testing confirmed all tasks run accurately and in real time.","Ambient-light energy-saving mode proposed as future work."],stats:[["4","sensors"],["19","report pages"],["IRQ","driven"]]},
{id:"comms",cat:"Communications",title:"BPSK, QPSK & GFSK Wireless Link",role:"Team member (3), Communication Systems",when:"ELEC 341",
 short:"Software-defined radio links implemented in GNU Radio and Simulink with Pluto SDR.",
 problem:"Compare modulation schemes by actually transmitting and recovering data, not only by theory.",
 arch:["BPSK and GFSK flowgraphs in GNU Radio with Python decode and bit-comparison scripts.","QPSK transmitter and receiver in Simulink with frame synchronisation for Pluto SDR.","Audio payload encoded to bits and recovered at the receiver."],
 stack:["GNU Radio","Simulink","PlutoSDR","Python","MATLAB"],impact:["Three modulation schemes demonstrated end to end, with bit-level comparison scripts."],stats:[["3","modulations"],["SDR","hardware"],["E2E","audio link"]]},
{id:"google",cat:"Data",title:"Google Advanced Data Analytics Projects",role:"Individual coursework (4 courses)",when:"Feb–Mar 2025",
 short:"Four capstone-style projects: TikTok claim classification and NYC taxi data analysis.",
 problem:"Practise the full data-professional workflow: plan, clean, explore, test hypotheses and model.",
 arch:["Course 1: project plan for a claim-versus-opinion ML classifier.","Courses 2 to 4: NYC TLC (Automatidata) analysis in Python, from exploration to statistics."],
 stack:["Python","pandas","Statistics","Jupyter"],impact:["Four completed course deliverables."],stats:[["4","courses"],["Py","stack"],["2","datasets"]]},
{id:"intern",cat:"Embedded",title:"Raspberry Pi Perovskite Dispensing System",role:"Team member (5), Research Internship SRIP24",when:"2024",
 short:"Repurposed a 3D printer under Raspberry Pi G-code control to dispense perovskite solution uniformly.",
 problem:"Manual dispensing for solar-cell layers is inconsistent and wasteful.",
 arch:["Fusion 360 CAD and 3D-printed dispenser parts.","Raspberry Pi serial control with a Python G-code library.","Optimised movement and drop pattern over repeated trials."],
 stack:["Raspberry Pi","Python","G-code","Fusion 360","3D printing"],impact:["Systematic drop pattern with less waste than manual dispensing."],stats:[["RPi","controller"],["G-code","motion"],["5","team"]]},
{id:"fpga",cat:"Digital",title:"4-bit Parallel Multiplier in VHDL",role:"Team member (4), Digital Systems Design",when:"May 2025",
 short:"Constant-times-variable multiplier built from half/full adders and BCD blocks, simulated in ModelSim.",
 problem:"Multipliers are core DSP blocks; the task was a correct parallel design for a fixed constant of 6.",
 arch:["Parallel adder array with BCD encoder and decoder.","Simulation outputs compared against expected values."],stack:["VHDL","ModelSim","FPGA design"],impact:["Simulation matched expected outputs."],stats:[["4-bit","inputs"],["×6","constant"],["20","pages"]]},
{id:"motor",cat:"Control",title:"DC Motor Position Control",role:"Team member (3), Control Systems",when:"May 2026",
 short:"Classical controller design for a DC motor, covering modelling, steady-state error and disturbance rejection.",
 problem:"Meet position-tracking specifications and reject load disturbance.",
 arch:["Transfer-function model, unity-feedback analysis for reference and disturbance inputs.","Steady-state error analysis and classical controller tuning in Simulink."],stack:["MATLAB/Simulink","PID","Root locus"],impact:["45-page report covering model, analysis and controller design."],stats:[["45","pages"],["PID","design"],["Sim","verified"]]},
{id:"xfmr",cat:"Power Systems",title:"Single-Phase Transformer Modelling",role:"Team member (3), Electric Machines",when:"Nov 2025",
 short:"Extracted transformer parameters from open- and short-circuit tests and analysed regulation and efficiency.",
 problem:"Internal parameters are hard to measure directly, so they are derived from standard tests.",
 arch:["OCT and SCT parameter extraction.","Simulink model run at full load and varied power factors."],stack:["MATLAB/Simulink","Electric machines"],impact:["Voltage regulation and efficiency characterised across power factors."],stats:[["OCT","SCT"],["PF","sweep"],["8","pages"]]},
{id:"wpt",cat:"Power Systems",title:"Wireless Power Transfer System",role:"Team member (2), Electromagnetics",when:"Dec 2025",
 short:"555-timer driven resonant coil link, simulated in Multisim and built on perfboard.",
 problem:"Transfer power across an air gap efficiently by matching resonance.",
 arch:["Timer output of 199.16 kHz, measured against a 200 kHz design target.","LC tank (56.33 µH, 11.2 nF) tuned to 200 kHz; coupling coefficient k = 0.8."],stack:["Multisim","555 timer","Resonant circuits"],impact:["Measured frequency within 0.5% of the design target; receiver powered wirelessly in demo video."],stats:[["200 kHz","resonance"],["0.8","coupling k"],["HW","built"]]}
];
const SK={"Embedded & Firmware":["C / C++ (Arduino, ESP32, Pico)","Interrupt-driven design","Sensor interfacing","On-device ML export"],"ML & Data":["XGBoost / Random Forest","Optuna, SHAP","pandas, scikit-learn","pytest regression tests"],"Power & Energy":["PSCAD/EMTDC","Power-factor correction","Protection and fault levels","Inverter and LCL control"],"Signals & Comms":["MATLAB / Simulink","GNU Radio, PlutoSDR","DSP filtering","Modulation (BPSK/QPSK/GFSK)"],"Digital & Tools":["VHDL / ModelSim","Multisim","Fusion 360","Python, Git"]};
const TL=[["2024","SRIP24 research internship",["intern"]],["Feb–Mar 2025","Google Advanced Data Analytics",["google"]],["May 2025","FPGA parallel multiplier",["fpga"]],["Nov–Dec 2025","Transformer, wireless power, smart lab door",["xfmr","wpt","door"]],["May 2026","Motor control, EMG filtering",["motor","emg"]],["Nov–Dec 2026","Solar tilt controller, PV overhang SDP, radial feeder",["tilt","sdp","feeder"]]];
const $=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const tags=a=>`<div class="tags">${a.map(x=>`<span class="tag">${x}</span>`).join("")}</div>`;
const by=id=>P.find(p=>p.id===id),rk=p=>String(P.indexOf(p)+1).padStart(2,"0");
$("#metrics").innerHTML=[["Projects shipped",P.length],["Core technologies",[...new Set(P.flatMap(p=>p.stack))].length],["Primary focus","Embedded & energy systems"]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
const f=P[0];$("#spotlight").append(Object.assign(el("article","card spot",`<span class="rank">Rank ${rk(f)} · ${f.cat} · ${f.when}</span><h3>${f.title}</h3><p>${f.short}</p><div class="stats">${f.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>${tags(f.stack)}`),{tabIndex:0,onclick:()=>open(f.id),onkeydown:e=>{if(e.key==="Enter")open(f.id)}}));
const cats=["All",...new Set(P.map(p=>p.cat))];let cur="All";
function draw(){const g=$("#grid");g.innerHTML="";P.slice(1).filter(p=>cur==="All"||p.cat===cur).forEach(p=>{const b=el("button","card pc",`<span class="rank">${rk(p)} · ${p.cat} · ${p.when}</span><h3>${p.title}</h3><p>${p.short}</p>${tags(p.stack.slice(0,4))}`);b.onclick=()=>open(p.id);g.append(b)})}
$("#filters").append(...cats.map(c=>{const b=el("button","pill",c);b.setAttribute("aria-pressed",c===cur);b.onclick=()=>{cur=c;[...$("#filters").children].forEach(x=>x.setAttribute("aria-pressed",x.textContent===c));draw()};return b}));draw();
$("#tl").append(...TL.map(([d,t,ids])=>el("li","",`<time>${d}</time><strong>${t}</strong>${ids.map(i=>`<a tabindex="0" data-id="${i}">${by(i).title}</a>`).join("")}`)));
$("#tl").addEventListener("click",e=>{if(e.target.dataset.id)open(e.target.dataset.id)});
$("#skillgrid").append(...Object.entries(SK).map(([k,v])=>el("div","card",`<h3>${k}</h3>${tags(v)}`)));
let last;function open(id){const p=by(id),d=$("#drawer");last=document.activeElement;
d.innerHTML=`<button class="x" aria-label="Close">✕</button><span class="rank">Rank ${rk(p)} · ${p.cat} · ${p.when}</span><h2 id="dtitle">${p.title}</h2><p class="muted">${p.role}</p><h4>Problem</h4><p>${p.problem}</p><h4>Architecture and decisions</h4><ul>${p.arch.map(x=>`<li>${x}</li>`).join("")}</ul><h4>Results and features</h4><ul>${p.impact.map(x=>`<li>${x}</li>`).join("")}</ul>${p.note?`<p class="note" style="margin-top:20px">${p.note}</p>`:""}<h4>Stack</h4>${tags(p.stack)}`;
d.hidden=$("#scrim").hidden=false;requestAnimationFrame(()=>d.classList.add("open"));d.querySelector(".x").onclick=close;d.focus()}
function close(){const d=$("#drawer");d.classList.remove("open");setTimeout(()=>{d.hidden=$("#scrim").hidden=true;last&&last.focus()},280)}
$("#scrim").onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#drawer").hidden)close()});
window.lucide&&lucide.createIcons();
