# Electrical Academy curriculum map

Structured draft for Phase 0. No lessons are published by this pull request. Ids below are reserved. Publishing a level means writing every part of every lesson in that level, not mounting this outline as pages.

This academy teaches original academic material. It does not award a certification, a license, or a job title. Internal ranks in section 6 are academy labels. They are not professional titles.

## How to read an id

| Piece | Pattern | Example |
|---|---|---|
| Academy token | `EL` | |
| Level | `EL-L01` … `EL-L14` | `EL-L07` |
| Module | `EL-L07-M03` | |
| Lesson | `EL-L07-M03-L02` | |
| Objective | `EL-L07-M03-O01` | one or more per module, shared by that module's lessons |
| Lab | `EL-LAB-…` | section 5 |

Prerequisite rule used in every table:

- Inside a module, each lesson requires the previous lesson in that module.
- The first lesson of a module lists its real prerequisites.
- A level capstone requires the last lesson of every module in that level.
- Edges point at lesson ids only. There are no prerequisite cycles.

Every published lesson uses the 20-part structure in `architecture.md`. This map does not repeat those 20 parts.

Difficulty on the landing card, once the published range is real: **no prior study through senior-level theory**. Early levels are introductory. Levels 12–14 assume the earlier levels' math and are the advanced range. The card shows the range of published levels, not the range of this whole draft, until those levels exist.

## What kind of learning each credential is

Checked against public outlines on 2026-11-30. Re-download the PDFs before authoring prep items. Exam bodies revise specifications without notice.

| Program | What it is | What it is not | Where this academy treats it |
|---|---|---|---|
| ETA International CETa (Associate Certified Electronics Technician) | A voluntary technician **certification**. ETA describes it as basic electronics theory for technicians with less than about two years of experience, and as a foundation for later CET levels. | Not a state electrical license, not an engineering license, not a degree. | **Certification prep**, mapped onto academic lessons plus a prep center for the CETa topics that are outside the power spine (soldering, cabling, RF, telecommunications, shop procedures). |
| NABCEP PV Associate (PVA) | A voluntary **knowledge credential** for entry-level PV work. The 2026 job-task analysis says it identifies people who have learned fundamental principles of application, design, installation, and operation. | Not NABCEP PV Installation Professional. Not a license to install. Not a permit. | **Certification prep.** |
| NABCEP Energy Storage Installation Professional (ESIP) | A voluntary **professional certification** aimed at people who perform responsible work on battery energy storage systems. The JTA is a task list for development, design, installation, commissioning, and operations. | Not a state electrician license and not permission from an authority having jurisdiction. Holding a prep score here does not authorize installation. | **Certification prep** for a practical credential. The academic lessons teach the science. The prep center teaches the task outline. The product copy must keep those apart. |
| NCEES FE Electrical and Computer | The **Fundamentals of Engineering** exam. Passing is a step many US boards use toward engineer-intern status. | Not a PE license and not the right to sign engineering work. The Electrical and Computer specification is broader than power. | **Licensure-exam prep.** Academic levels cover the science. A prep center holds original FE-style items. The academy cannot confer EIT/EI status. |
| NCEES PE Electrical and Computer: Power | The **Principles and Practice** exam, power depth. Passing is one input a state board uses, together with education and experience, when it decides whether to license a Professional Engineer. | Not a PE license by itself. Not a substitute for the board, the experience requirement, or the codes as adopted by a jurisdiction. The October 2025 specification is closed-book with an electronic handbook and named standards. | **Licensure-exam prep.** Heaviest alignment is levels 4, 6, 7, 8, 9, 10, 12, and 14. |

Academic education is the default for every level. A lesson can be academic and also support a prep objective. Prep-center items are tagged `prep-item` and are not required to unlock the next academic level.

## Sources

- CETa competencies (20 categories, 1.0 through 20.0): https://www.etai.org/comps/CETa_comps.pdf
- ETA electronics certifications page, CETa description: https://www.etai.org/electronics.html
- CETa "Comprehensive Basics" (EM5), which category 2.5.1 points at for motors and generators: https://www.etai.org/comps/EM5_comps.pdf
- NABCEP PV Associate job-task analysis, file name `PVA-JTA-V.2026.2-FINAL.pdf`: https://www.nabcep.org/wp-content/uploads/2026/04/PVA-JTA-V.2026.2-FINAL.pdf
- NABCEP Associate program page (notes the PVA content-domain change as of 7 April 2026): https://www.nabcep.org/certifications/nabcep-associate-program/
- NABCEP PV Associate JTA resource page: https://www.nabcep.org/resource/pv-associate-jta/
- NABCEP ESIP job-task analysis, header "V. 11.23", file dated 30 November 2023 in the path: https://www.nabcep.org/wp-content/uploads/2023/11/NABCEP-ESIP-JTA-11-30-23_FINAL.pdf
- NABCEP ESIP certification page: https://www.nabcep.org/certifications/energy-storage-installation-professional-esip/
- NCEES FE Electrical and Computer CBT specifications, effective with the July 2020 examinations: https://ncees.org/wp-content/uploads/FE-Electrical-and-Computer-CBT-specs.pdf
- NCEES FE exam page: https://ncees.org/exams/fe-exam/
- NCEES white paper "Using the Fundamentals of Engineering (FE) Examination" (March 2026 file path), which still prints the July 2020 Electrical and Computer topic list: https://ncees.org/wp-content/uploads/2026/03/FEOAT-white-paper-2026.pdf
- NCEES PE Electrical and Computer—Power CBT specifications, effective beginning with the October 2025 examination: https://ncees.org/wp-content/uploads/2025/04/PE-Electrical_Power_Oct_2025.pdf
- NCEES PE Electrical and Computer exam page: https://ncees.org/exams/pe-exam/electrical-and-computer/

Public outlines summarized below are the specifications those URLs were publishing on the audit date. They are not reproduced as question stems.

### CETa categories

The competency PDF ends with "End of Basic Electronics Competencies Listing (with 20 major Categories)."

1. Safety Precautions
2. Electrical Theory
3. Electronic Components
4. Electronic Circuits: Series and Parallel
5. Soldering and Desoldering Tools
6. Block Diagrams, Schematics, Wiring Diagrams
7. Cabling
8. Test Equipment and Measurements
9. Mathematics and Formulas
10. Power Supplies
11. Amplifiers
12. Interfacing of Electronics Products
13. Digital Concepts and Circuitry
14. Computer Electronics
15. Computer Applications and Software
16. Audio and Video Systems
17. Optical Electronics
18. Radio (RF) Communications Technology
19. Telecommunications Basics
20. Technician Work Procedures

### NABCEP PVA domains (JTA V.2026.2)

The JTA's own note says the listed percentiles do not sum to 100 because of rounding.

| Domain | Exam share in that JTA |
|---|---|
| I. Safety | 20% |
| II. Core Knowledge | 20% |
| III. Sales and Economics | 10% |
| IV. Design | 18.3% |
| V. Installation | 18.3% |
| VI. Operations and Maintenance | 13.3% |

Domain II includes system types (PV-direct, stand-alone, grid-tied, multimode), components, and electrical concepts (photovoltaic effect, Ohm's law, power and energy). Domain I includes electrical hazards, shock, and arc flash. Those are the parts this academic spine can honestly support. Installation tasks, sales, and site safety plans belong in the prep center and are labeled as such.

### NABCEP ESIP domains (JTA V. 11.23)

| Domain | Exam share |
|---|---|
| 1. Development | 15% |
| 2. Design | 25% |
| 3. Installation | 30% |
| 4. Commissioning | 17% |
| 5. Operations, Maintenance, and Decommissioning | 13% |

Development includes chemistries, C-rate, power versus energy, temperature, backup, peak shaving, time-of-use arbitrage, off-grid, frequency regulation, and black start. Installation cites NFPA 70, NFPA 70E, and NFPA 855. Those citations tell the prep center which standards to teach the learner to *look up*. The academy does not ship the standards and does not claim a code year is the one a jurisdiction has adopted.

### NCEES FE Electrical and Computer (July 2020 specification, still the list in the 2026 white paper)

110 questions, 6 hours, SI and US customary. Question ranges:

| Area | Questions |
|---|---|
| 1. Mathematics | 11–17 |
| 2. Probability and Statistics | 4–6 |
| 3. Ethics and Professional Practice | 4–6 |
| 4. Engineering Economics | 5–8 |
| 5. Properties of Electrical Materials | 4–6 |
| 6. Circuit Analysis (DC and AC steady state) | 11–17 |
| 7. Linear Systems | 5–8 |
| 8. Signal Processing | 5–8 |
| 9. Electronics | 7–11 |
| 10. Power Systems | 8–12 |
| 11. Electromagnetics | 4–6 |
| 12. Control Systems | 6–9 |
| 13. Communications | 5–8 |
| 14. Computer Networks | 4–6 |
| 15. Digital Systems | 8–12 |
| 16. Computer Systems | 5–8 |
| 17. Software Engineering | 4–6 |

Areas 8, 11, 12, 13, 14, 15, 16, and 17 are not implied by a power-only reading of the 14 level titles. They are Level 13, plus the computer-network overlap already taught in A+ Academy, which this academy does not re-teach as an A+ course. Software engineering is a short Level 13 module aimed at reading an algorithm, not at producing software.

### NCEES PE Power (October 2025 specification)

80 questions, 9-hour appointment, SI and US customary. All questions are worked.

| Area | Questions |
|---|---|
| 1. Measurement and Instrumentation | 6–9 |
| 2. General Applications (lightning, surge, illumination, energy management, grounding) | 8–12 |
| 3. Electrical Safety (wiring methods, hazardous locations, special occupancies, shock and burns) | 10–15 |
| 4. Circuit Analysis (three-phase, symmetrical components, per-unit, phasors, single-phase, DC) | 10–15 |
| 5. Power Electronic Circuits and Control Devices | 5–8 |
| 6. Rotating Machines | 5–8 |
| 7. Electric Power Devices (transformers, capacitors, storage, PV and wind, testing) | 8–12 |
| 8. Transmission and Distribution Analysis | 8–12 |
| 9. Protection | 10–15 |

Codes and standards named on the specification's last page, as text-extracted from the three-page PDF on 2026-11-30, in addition to the NCEES PE Electrical and Computer: Power Reference Handbook:

- NFPA 30B-2023, Code for the Manufacture and Storage of Aerosol Products
- NFPA 70-2020, National Electrical Code
- NFPA 70E-2021, Standard for Electrical Safety in the Workplace
- NFPA 497-2021, classification of flammable liquids, gases, or vapors
- NFPA 499-2021, classification of combustible dusts
- ANSI C2-2017, National Electrical Safety Code

The handbook is available from the examinee's MyNCEES account. This academy teaches learners how those documents are organized and how to compute quantities the questions ask for. It does not copy the standards, and it does not keep a private "answer key" to retired NCEES items.

## Level 1. Electricity basics

`EL-L01`. Academic education. Entry level: no prerequisite lesson. Supports CETa 1 (safety, awareness only), CETa 2 (theory), and the electrical-concepts task inside PVA Domain II. Difficulty: intro.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L01-M01` Charge and current | none | `L01` Charge and the coulomb. `L02` Current as charge in motion. `L03` Voltage as energy per charge. `L04` Conductors, insulators, and what a semiconductor is not yet. |
| `EL-L01-M02` Resistance, Ohm's law, power | `EL-L01-M01-L03` | `L01` Resistance and resistivity. `L02` Ohm's law. `L03` Power and energy, watt versus watt-hour. |
| `EL-L01-M03` Series and parallel | `EL-L01-M02-L02` | `L01` Ideal sources and what "ideal" leaves out. `L02` Series circuits. `L03` Parallel circuits. `L04` Series-parallel networks. |
| `EL-L01-M04` Safety floor | `EL-L01-M01-L02` | `L01` Current through the body. `L02` Stored energy, short circuits, and why a battery is not "low voltage so it is harmless." `L03` What this course will not qualify you to do: lockout, arc flash, and permits, named as later study rather than as a skill you now have. |
| `EL-L01-M05` Capstone | last lesson of M01–M04 | `L01` Specify and solve a small DC network, including the power each element takes, and state the hazard you are not qualified to work on. |

Module objectives (stable ids the lessons cite): `EL-L01-M01-O01` charge, current, voltage; `EL-L01-M02-O01` Ohm's law and power; `EL-L01-M03-O01` series-parallel reduction; `EL-L01-M04-O01` body-current hazard and the limit of the course.

## Level 2. Circuits

`EL-L02`. Academic education. Supports CETa 4, FE area 6, and the circuit half of PE area 4 (DC, single-phase, phasors). Difficulty: intro moving into core.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L02-M01` Kirchhoff | `EL-L01-M05-L01` | `L01` KCL. `L02` KVL. `L03` A two-loop circuit solved both ways. |
| `EL-L02-M02` Equivalents | `EL-L02-M01-L03` | `L01` Dividers. `L02` Source transformation. `L03` Thévenin. `L04` Norton and when the equivalent hides a current limit. |
| `EL-L02-M03` Storage elements | `EL-L02-M01-L02` | `L01` Capacitance and charge. `L02` RC transient. `L03` Inductance. `L04` RL transient. |
| `EL-L02-M04` AC steady state | `EL-L02-M03-L04` and `EL-L03-M03-L02` | `L01` Sine, RMS, frequency, phase. `L02` Impedance. `L03` Phasors. `L04` AC power: real, reactive, apparent, power factor. |
| `EL-L02-M05` Resonance and first filters | `EL-L02-M04-L03` | `L01` Series resonance. `L02` Parallel resonance and Q. `L03` First-order filters as a circuit, not as a signal-processing course. |
| `EL-L02-M06` Capstone | last lesson of M01–M05 | `L01` Reduce, solve, and check a mixed DC-or-AC network, and say which model you refused to use. |

`EL-L02-M04` waits on complex numbers from Level 3. Levels 2 and 3 are allowed to interleave: a learner may finish `EL-L02-M03` before Level 3, and may not start `EL-L02-M04` until `EL-L03-M03-L02`. The knowledge tree has to show that edge. It is the one place the level number is not a total order.

## Level 3. Math and physics

`EL-L03`. Academic education. Supports CETa 9 and FE areas 1, 2, and the calculus behind area 7. The algebra module is an on-ramp, not a gate in front of Level 1.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L03-M01` Algebra used in this academy | `EL-L01-M02-L01` | `L01` Solving for one variable without dropping units. `L02` Ratios, prefixes, and scientific notation. `L03` Linear graphs and slope as a circuit quantity. |
| `EL-L03-M02` Trigonometry and vectors | `EL-L03-M01-L03` | `L01` Sine and cosine as projections. `L02` Vectors in the plane. `L03` Dot product as the origin of real power. |
| `EL-L03-M03` Complex numbers | `EL-L03-M02-L02` | `L01` Rectangular and polar form. `L02` Multiplying and dividing phasors. `L03` Euler's identity, stated and used, not worshipped. |
| `EL-L03-M04` Change | `EL-L02-M03-L02` and `EL-L03-M01-L01` | `L01` Derivative as a rate. `L02` Integral as accumulation. `L03` The first-order differential equation of an RC circuit. `L04` Checking a solution by differentiating it. |
| `EL-L03-M05` Fields, first pass | `EL-L01-M01-L04` and `EL-L03-M02-L02` | `L01` Coulomb's law and the electric field. `L02` Magnetic field around a current, qualitatively, with the directions named. |
| `EL-L03-M06` Probability used later | `EL-L03-M01-L02` | `L01` Mean, spread, and why a meter reading is a sample. `L02` A normal model and what it does not say about a single failure. |
| `EL-L03-M07` Capstone | last lesson of M01–M06 | `L01` Take a circuit result from Level 2 and re-derive one step with the math from this level, units intact. |

## Level 4. Measurement

`EL-L04`. Academic education. Supports CETa 8, FE electronics-instrumentation subtopic, PE area 1, and the measurement tasks inside PVA operations and ESIP commissioning. This level teaches how instruments load a circuit. It does not certify the learner to open equipment.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L04-M01` DC meters | `EL-L02-M02-L01` and `EL-L03-M06-L01` | `L01` Ammeter, voltmeter, and where each one goes. `L02` Burden and meter loading. `L03` Range, burden, and the reading you must refuse. |
| `EL-L04-M02` Waveforms | `EL-L02-M04-L01` | `L01` What an oscilloscope shows. `L02` Average, RMS, and true-RMS. `L03` Frequency and period from a trace. |
| `EL-L04-M03` Error | `EL-L04-M01-L03` and `EL-L03-M06-L02` | `L01` Accuracy, precision, and resolution. `L02` Combining uncertainties in a computed power. |
| `EL-L04-M04` Instrument transformers | `EL-L04-M01-L01` and `EL-L06-M01-L02` | `L01` Why a current transformer exists. `L02` Burden, polarity, and the open-CT hazard as knowledge, not as a lab you perform on a live CT. This module is not part of the Level 4 capstone. It ships with Level 6, because it needs the transformer lesson. |
| `EL-L04-M05` Capstone | last lesson of M01–M03 | `L01` Given a circuit and a meter model, predict the reading and the error. |

`EL-L04-M04` depends on the ideal-transformer lesson in Level 6 and is not required for the Level 4 capstone or for Rank 4. Instrument transformers are not a hidden prerequisite of Level 5.

## Level 5. Generation

`EL-L05`. Academic education. Supports CETa 2.5 (motors and generators, with EM5 as ETA's own pointer), FE area 10, PE area 7's generation examples, and PVA's "PV as a source" idea. Wind and water are included here because a power education that starts at the PV module and skips the synchronous machine is not a generation education.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L05-M01` Conversion | `EL-L03-M05-L02` and `EL-L02-M04-L04` | `L01` Mechanical power, torque, and speed. `L02` Faraday and a single loop. `L03` Why generation and motoring are the same machine looked at two ways. |
| `EL-L05-M02` Synchronous generators | `EL-L05-M01-L03` | `L01` Construction and the rotating field. `L02` Frequency, poles, and speed. `L03` Real power and torque. `L04` Reactive power and field current. |
| `EL-L05-M03` Other sources | `EL-L05-M01-L01` and `EL-L01-M02-L03` | `L01` The photovoltaic cell as a current source with a voltage limit. `L02` Wind and water as prime movers, power versus speed, no site-design claim. `L03` A source behind a Thevenin impedance, and what "the grid" is at this stage of the course. |
| `EL-L05-M04` Holding frequency and voltage | `EL-L05-M02-L04` | `L01` Droop, described as a sharing rule. `L02` Inertia and what a small grid feels like when a load steps. `L03` The quantities an operator watches, named, without a dispatch license. |
| `EL-L05-M05` Capstone | last lesson of M01–M04 | `L01` Given a load step on a single generator, say what frequency does, what field current is for, and which effects this model leaves out. |

## Level 6. Transformers and machines

`EL-L06`. Academic education. Supports CETa 3.4, FE area 10, PE areas 6 and 7. Difficulty: core.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L06-M01` Transformers | `EL-L05-M01-L02` and `EL-L02-M04-L02` | `L01` Ideal transformer and turns ratio. `L02` Referred impedance. `L03` The non-ideal model: resistance, leakage, magnetizing branch. `L04` Polarity and three-phase connections (wye, delta) as wiring, not as a protection study. |
| `EL-L06-M02` Induction machines | `EL-L06-M01-L01` and `EL-L05-M01-L03` | `L01` Rotating field and slip. `L02` Torque-speed curve. `L03` The per-phase equivalent circuit. `L04` Starting current versus running current. |
| `EL-L06-M03` Synchronous motors | `EL-L05-M02-L04` | `L01` Motor versus generator, same machine. `L02` Power factor correction with a synchronous motor, and the limits. |
| `EL-L06-M04` DC machines | `EL-L05-M01-L03` | `L01` Commutator, back-emf, torque. `L02` Where DC machines still appear, and where a drive replaced them. |
| `EL-L06-M05` Starting | `EL-L06-M02-L04` | `L01` Why inrush collapses a voltage. `L02` Reduced-voltage starting as a principle. The lab does not connect a motor. |
| `EL-L06-M06` Capstone | last lesson of M01–M05 | `L01` Choose a machine model for a stated job and reject the other models with a reason. |

## Level 7. Transmission, distribution, and utilities

`EL-L07`. Academic education, plus **code awareness** of the NESC (ANSI C2) as a document an engineer looks up. Not a lineworker qualification and not a utility operator qualification. Supports FE area 10 and PE area 8.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L07-M01` Line models | `EL-L06-M01-L02` and `EL-L02-M04-L04` | `L01` Resistance, inductance, and capacitance of a line. `L02` The short-line model and voltage drop. `L03` When the short-line model is the wrong model. |
| `EL-L07-M02` Per-unit | `EL-L07-M01-L02` and `EL-L06-M01-L02` | `L01` Bases. `L02` Changing bases across a transformer. `L03` A small one-line in per-unit. |
| `EL-L07-M03` Voltage and reactive power | `EL-L07-M01-L02` | `L01` Voltage drop along a feeder. `L02` Regulation. `L03` Capacitors and power-factor correction on a feeder. |
| `EL-L07-M04` How a utility is arranged | `EL-L07-M02-L03` | `L01` Generation, transmission, substation, distribution, service. `L02` Radial versus networked distribution, as topology. `L03` What NESC is for, and why this course is not a NESC credential. |
| `EL-L07-M05` Power quality, first pass | `EL-L07-M03-L01` and `EL-L04-M02-L02` | `L01` Sag, swell, interruption, harmonic. `L02` Which of those a meter can show and which need a better instrument. |
| `EL-L07-M06` Capstone | last lesson of M01–M05 | `L01` Size the voltage drop of a short feeder in physical units and in per-unit, and state the model limit. |

## Level 8. Batteries and storage

`EL-L08`. Academic education. Supports CETa 10.3, PE area 7 item C, ESIP Domain 1's science (chemistry, C-rate, temperature, power versus energy), and the storage component inside PVA Domain II. Installation, commissioning, and NFPA 855 compliance are prep-center material, not this level's mastery gate.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L08-M01` The cell | `EL-L01-M02-L03` and `EL-L03-M04-L02` | `L01` Electrochemical potential, at the level of a cell voltage. `L02` Capacity, C-rate, and why the two are not the same number. `L03` Temperature and the failure modes you calculate versus the ones you only respect. |
| `EL-L08-M02` Circuit model | `EL-L08-M01-L02` and `EL-L02-M02-L03` | `L01` Open-circuit voltage and series resistance. `L02` Coulomb counting as a state-of-charge estimate. `L03` What the estimate drifts, and why a voltage lookup is not a full state of health. |
| `EL-L08-M03` Chemistries | `EL-L08-M01-L03` | `L01` Lead-acid. `L02` Lithium-ion families, differences that change voltage and energy. `L03` A comparison that refuses a single "best battery." |
| `EL-L08-M04` Uses | `EL-L08-M02-L02` and `EL-L05-M04-L02` | `L01` Backup and ride-through. `L02` Peak shaving and time-of-use shift, as energy arithmetic. `L03` Frequency response and black start, as jobs a battery can be asked to do, with the control left to Level 12. |
| `EL-L08-M05` Limits | `EL-L08-M03-L02` and `EL-L01-M04-L02` | `L01` Thermal runaway as a mechanism. `L02` What a BMS measures. No pack is opened in this course. |
| `EL-L08-M06` Capstone | last lesson of M01–M05 | `L01` Size a battery for a stated energy and a stated power, and list the limits the arithmetic ignored. |

## Level 9. Power electronics

`EL-L09`. Academic education. Supports CETa 3 (diodes, transistors at the device level needed here), CETa 10 (rectifiers and switch-mode supplies), FE area 9 item E, PE area 5, PVA's inverter and DC-DC language, and ESIP's "power electronics performance."

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L09-M01` Diodes and rectifiers | `EL-L02-M04-L01` and `EL-L08-M02-L01` | `L01` The diode as a one-way element with a drop. `L02` Single-phase rectifier and ripple. `L03` Three-phase rectifier, average and harmonics. |
| `EL-L09-M02` DC-DC | `EL-L09-M01-L01` and `EL-L02-M03-L04` | `L01` The buck converter, volt-second balance. `L02` The boost converter. `L03` What the ideal converter model hides: resistance, discontinuous mode, and control. |
| `EL-L09-M03` Inverters | `EL-L09-M02-L01` and `EL-L02-M04-L03` | `L01` Half-bridge and full-bridge. `L02` PWM and the average model. `L03` Real and reactive power from an inverter. |
| `EL-L09-M04` Drives | `EL-L09-M03-L02` and `EL-L06-M02-L02` | `L01` V/Hz as a teaching model. `L02` What a vector drive claims, and which claims this course does not derive. |
| `EL-L09-M05` PV electronics | `EL-L09-M02-L02` and `EL-L05-M03-L01` | `L01` The I-V and P-V curves. `L02` Maximum-power tracking as a search, not as a brand. `L03` String, micro, and central inverters as topologies. Rapid shutdown is named as a code topic for the prep center. |
| `EL-L09-M06` Capstone | last lesson of M01–M05 | `L01` Compute a buck or boost operating point and the rectifier average, and say which loss you left out. |

## Level 10. Building electrical

`EL-L10`. Academic education and **code literacy**. Supports PE areas 2 and 3, CETa 1.3 and 6.7 (diagrams and house wiring as familiarity), PVA design and installation *concepts*, and the building-distribution task inside ESIP site assessment. Reading NEC article structure is not a license to design or install under NFPA 70 as adopted locally. The PE specification currently names NFPA 70-2020; jurisdictions adopt other editions. Lessons say that out loud.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L10-M01` The service | `EL-L07-M04-L01` and `EL-L01-M04-L03` | `L01` Service, feeder, branch circuit. `L02` Panelboard and overcurrent device as a tree. `L03` Single-phase versus three-phase services. |
| `EL-L10-M02` Grounding and bonding | `EL-L10-M01-L01` | `L01` Ground, grounded conductor, equipment grounding conductor. `L02` Bonding and why a bootleg ground fails the test you think it passes. `L03` Electrodes, named, without a field installation. |
| `EL-L10-M03` Overcurrent and conductors | `EL-L10-M01-L02` and `EL-L01-M02-L01` | `L01` Ampacity as a heat problem. `L02` Breaker and fuse curves, qualitatively. `L03` Voltage drop on a branch circuit. |
| `EL-L10-M04` Loads and light | `EL-L10-M03-L03` and `EL-L02-M04-L04` | `L01` Demand versus connected load. `L02` Illumination quantities: lumen, lux, efficacy. `L03` Lightning and surge as energy that has to go somewhere. PE area 2. |
| `EL-L10-M05` Using a code book | `EL-L10-M02-L01` and `EL-L10-M03-L01` | `L01` How the NEC is arranged, and how an adopted edition differs from the edition on a syllabus. `L02` NFPA 70E as a work-practice standard: shock and arc-flash boundaries as definitions. `L03` Hazardous locations as a classification problem (the existence of NFPA 497 and 499), not as a classifier's credential. |
| `EL-L10-M06` Capstone | last lesson of M01–M05 | `L01` Given a small building load, compute feeder current and voltage drop, choose the grounding conductor's *role*, and list the code sections you would open rather than recite. |

## Level 11. Electric vehicles

`EL-L11`. Academic education. Supports the "electric vehicle integration" item in ESIP Domain 1 and the power-electronics and machine lessons already taken. It is not an automotive-technician certification and not a charger-installation credential.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L11-M01` Power flow | `EL-L06-M06-L01` and `EL-L08-M06-L01` | `L01` Tractive force, speed, and power at the wheel. `L02` Where the energy goes: aero, rolling, acceleration, auxiliary. `L03` Regenerative braking as negative torque and a battery current limit. |
| `EL-L11-M02` The traction drive | `EL-L11-M01-L01` and `EL-L09-M04-L01` | `L01` Inverter plus machine as one actuator. `L02` Why the DC link voltage sets a speed limit in the simple model. |
| `EL-L11-M03` Charging | `EL-L11-M01-L03` and `EL-L09-M01-L02` | `L01` AC charging levels as power and current. `L02` DC charging as a current the vehicle accepts. `L03` Onboard charger topology at block-diagram depth. |
| `EL-L11-M04` The grid side | `EL-L11-M03-L01` and `EL-L07-M03-L01` | `L01` A feeder that gains many chargers. `L02` Vehicle-to-grid as an inverter already covered in Level 9, plus the reasons a utility might refuse it. |
| `EL-L11-M05` Capstone | last lesson of M01–M04 | `L01` Given a trip and a charger, compute energy, time, and the feeder current, and name the constraint that binds. |

## Level 12. Advanced power systems

`EL-L12`. Academic education. This is the level that holds the disciplines the title list did not name separately: symmetrical components, faults, protection and coordination, power-flow, stability, and a second pass at power quality. Supports PE areas 4, 8, and 9, and the protection-related parts of FE area 10. Difficulty: advanced.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L12-M01` Symmetrical components | `EL-L07-M06-L01` and `EL-L03-M03-L02` | `L01` Unbalance and why a single phasor is not enough. `L02` Positive, negative, and zero sequence. `L03` Sequence networks for a simple fault. |
| `EL-L12-M02` Faults | `EL-L12-M01-L03` and `EL-L07-M02-L03` | `L01` Three-phase fault current. `L02` Single-line-to-ground, using the sequence network. `L03` What the infinite bus and the bolted fault each assume. |
| `EL-L12-M03` Flow and stability | `EL-L05-M04-L02` and `EL-L07-M01-L03` | `L01` The power-angle equation. `L02` A DC power-flow idea: angles and real power. `L03` Equal-area as a picture of transient stability, with the picture's limits. |
| `EL-L12-M04` Protection | `EL-L12-M02-L01` and `EL-L10-M03-L02` | `L01` Overcurrent coordination on a radial feeder. `L02` Differential protection. `L03` Distance protection. `L04` Fuses, breakers, reclosers: what each one is allowed to do. |
| `EL-L12-M05` Power quality, second pass | `EL-L07-M05-L01` and `EL-L09-M03-L02` | `L01` Harmonics from converters. `L02` Voltage flicker and unbalance as quantities. |
| `EL-L12-M06` Capstone | last lesson of M01–M05 | `L01` For a small radial system, compute a bolted fault, pick the coordinating device in principle, and write down the assumption that would most change the answer. |

## Level 13. Advanced electrical engineering

`EL-L13`. Academic education. This is the missing generalist breadth. A senior electrical engineer is not only a power engineer, and the FE Electrical and Computer exam is explicit about that. Supports FE areas 5, 7, 8, 9 (devices and amplifiers), 11, 12, 13, 15, 16, and 17, plus CETa 11–15 and 17–19 at the depth of an engineer reading the topic rather than a bench technician repeating the ETA task list. Computer networks are not re-taught; A+ Academy already covers them, and the prep center may point at that academy.

Difficulty: advanced. Prerequisite for the level is the Level 3 capstone and the Level 2 capstone. Modules may be taken in parallel after that, except where a row says otherwise.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L13-M01` Signals and linear systems | `EL-L03-M07-L01` and `EL-L02-M06-L01` | `L01` Impulse, step, and convolution as an idea. `L02` Laplace transforms and transfer functions. `L03` Frequency response and resonance already seen in Level 2, now as a system. |
| `EL-L13-M02` Signal processing | `EL-L13-M01-L03` | `L01` Sampling and the Nyquist rate. `L02` Alias. `L03` A first digital filter as a difference equation. |
| `EL-L13-M03` Electromagnetics | `EL-L03-M05-L02` and `EL-L03-M02-L02` | `L01` Electrostatics and capacitance revisited with fields. `L02` Magnetostatics and inductance. `L03` A wave on a line, and how this differs from the power-line model in Level 7. |
| `EL-L13-M04` Analog electronics | `EL-L09-M01-L01` and `EL-L02-M02-L03` | `L01` Diode and transistor biasing. `L02` A single-stage amplifier and its gain. `L03` The ideal op-amp and two circuits it actually is. |
| `EL-L13-M05` Digital systems | `EL-L03-M01-L01` | `L01` Number systems and Boolean algebra. `L02` Gates, K-maps, flip-flops. `L03` A state machine. |
| `EL-L13-M06` Control | `EL-L13-M01-L02` | `L01` Feedback and block diagrams. `L02` Stability in words and in a root or a Bode plot. `L03` Steady-state error, settling, overshoot. |
| `EL-L13-M07` Communications | `EL-L13-M02-L01` and `EL-L13-M03-L03` | `L01` AM and FM as modulation, not as a license. `L02` Multiplexing and a digital link at the level of bandwidth and noise. |
| `EL-L13-M08` Materials, computers, and software | `EL-L13-M04-L01` and `EL-L13-M05-L01` | `L01` Conductivity, permittivity, permeability, and a semiconductor band diagram you can use. `L02` Processor, memory, and an algorithm's cost. Enough software engineering to read a complexity claim. |
| `EL-L13-M09` Capstone | last lesson of M01–M08 | `L01` Take one physical system from Level 9 or 12 and name the Level 13 model that would replace the simple one, and the data you would need. |

CETa categories 5 (soldering), 7 (cabling), 16 (audio and video), 18 (RF, beyond M07), 19 (telecommunications plant), and 20 (shop procedures) are **not** given fake academic modules here. They are prep-center outlines for learners who want CETa, because stretching the senior-engineering spine into solder-wick technique would pretend those topics are the same kind of study.

## Level 14. Senior engineering judgment

`EL-L14`. Academic education plus **licensure-exam prep** for the ethics and economics items, and the judgment the PE exam describes as design, analysis, and application. Supports FE areas 3 and 4 and the "which model, which standard" habit across PE Power. The capstone uses the city sandbox (`EL-LAB-CITY`). Completing it is Rank 10 inside this academy. It is not a PE, not a senior title at an employer, and not a stamp.

| Module | First-lesson prerequisites | Lessons, in order |
|---|---|---|
| `EL-L14-M01` Ethics and practice | `EL-L01-M04-L03` | `L01` What a code of ethics asks when the calculation and the client disagree. `L02` Intellectual property, safety, and the difference between this academy and a board. |
| `EL-L14-M02` Economics | `EL-L03-M01-L01` and `EL-L08-M04-L02` | `L01` Present worth and annual worth. `L02` Comparing two designs when the cheaper one fails sooner. |
| `EL-L14-M03` Model limits | `EL-L12-M06-L01` | `L01` A review checklist: assumptions, units, data, and the result that would change your mind. `L02` Writing the uncertainty next to the number. |
| `EL-L14-M04` Choosing a standard | `EL-L10-M05-L01` and `EL-L07-M04-L03` | `L01` NEC versus NESC versus 70E: different jobs. `L02` IEEE and UL documents as the thing you cite only after you have opened them. |
| `EL-L14-M05` Capstone | `EL-L14-M01-L02`, `EL-L14-M02-L02`, `EL-L14-M03-L02`, `EL-L14-M04-L02`, `EL-L12-M06-L01`, `EL-L11-M05-L01` | `L01` Build a first-cut supply plan for a city of 200,000 in the sandbox. `L02` Defend it: what you would measure, which standard you would open, and which recommendation you will not make because you are not the engineer of record. |

## Counts

| Level | Modules | Lessons |
|---|---|---|
| 1 Basics | 5 | 15 |
| 2 Circuits | 6 | 19 |
| 3 Math and physics | 7 | 18 |
| 4 Measurement | 5 | 11 |
| 5 Generation | 5 | 14 |
| 6 Transformers and machines | 6 | 15 |
| 7 Transmission and distribution | 6 | 15 |
| 8 Batteries and storage | 6 | 15 |
| 9 Power electronics | 6 | 15 |
| 10 Building electrical | 6 | 16 |
| 11 Electric vehicles | 5 | 11 |
| 12 Advanced power systems | 6 | 16 |
| 13 Advanced EE | 9 | 23 |
| 14 Judgment | 5 | 10 |
| **Total** | **83** | **213** |

213 is the reserved map, not a Phase 2 commitment. Phase 2 publishes the 15 lessons of Level 1 only. The count is the lesson rows in the tables above.

## 5. Labs

Twenty-two simulations. Twenty-one are focused models. One is the sandbox. Each engine is a function of named inputs and returns numbers a test can assert. The picture is a view of that function. No lab tells the learner to energize real equipment.

| Id | Level it serves | Model the test locks |
|---|---|---|
| `EL-LAB-COULOMB` | 3, also previewed from 1 | Coulomb's law for point charges, F = k q_1 q_2 / r^2, and the field of a point charge. |
| `EL-LAB-OHM` | 1 | V = IR, P = VI = I^2 R, with SI prefixes. |
| `EL-LAB-SERIES-PARALLEL` | 1 | Series and parallel reduction and a loaded voltage divider. |
| `EL-LAB-KCL` | 2 | A two-loop resistive network, KCL and KVL, one numeric solution. |
| `EL-LAB-THEVENIN` | 2 | V_th and R_th seen by a load, checked against the load line. |
| `EL-LAB-TRANSIENT` | 2 | First-order RC and RL: v(t) = V(1-e^-t/τ) or the dual, with τ shown. |
| `EL-LAB-PHASOR` | 2 | Impedance of R, L, and C at one frequency; current magnitude and angle. |
| `EL-LAB-RLC` | 2 | Series resonance ω0 = 1/sqrt(LC) and the current at two off-tune frequencies. |
| `EL-LAB-METER` | 4 | Voltmeter loading: the reading is the divider formed by the source resistance and the meter resistance. |
| `EL-LAB-SCOPE` | 4 | RMS of a sine and of a square wave from samples, compared with the closed form. |
| `EL-LAB-GENERATOR` | 5 | f = n·p/120 with speed in rpm, and P = τ·ω. A power-angle curve P = Pmax·sin(δ) as a plot, not as a transient simulator. |
| `EL-LAB-TRANSFORMER` | 6 | Ideal V_1/V_2 = N_1/N_2 and referred Z' = a^2 Z. A non-ideal voltage drop at one load current. |
| `EL-LAB-MOTOR` | 6 | Induction-machine torque-speed from a stated per-phase equivalent circuit at several slips. The test checks slip frequency and one torque point. |
| `EL-LAB-LINE` | 7 | Short-line voltage drop, magnitude, for a series impedance and a lagging load. |
| `EL-LAB-FAULT` | 12 | Bolted three-phase fault in per-unit, I = V / Z_th, converted back to amperes. |
| `EL-LAB-BATTERY` | 8 | Series-resistance cell plus coulomb counting. State of charge after a stated current and time, clamped to the model's limits. |
| `EL-LAB-BUCK` | 9 | Ideal buck, Vout = D·Vin, and inductor current ripple Δi = (Vin − Vout)·D·T/L. |
| `EL-LAB-INVERTER` | 9 | Single-phase average model: fundamental voltage versus modulation index. The test uses the formula the lesson derives, not a device datasheet. |
| `EL-LAB-PV` | 9 | Single-diode I-V curve at two irradiances. Maximum power is the maximum of the computed VI samples, checked against a known parameter set. |
| `EL-LAB-FEEDER` | 10 | Branch-circuit voltage drop, I = P / V for a resistive load, then V_drop = I R for a stated conductor resistance. |
| `EL-LAB-EV` | 11 | Trip energy from a constant tractive power and a time, charge time at a stated charger power, feeder current I = P / (V · pf). |
| `EL-LAB-CITY` | 14 | Sandbox. See below. |

Phase 2 builds `EL-LAB-OHM`, `EL-LAB-SERIES-PARALLEL`, and `EL-LAB-KCL` only. The other nineteen stay unbuilt. They are not linked from a lab index until their lesson exists.

### City sandbox

`EL-LAB-CITY` is a teaching model of a city of 200,000 people, not a planning study.

Editable inputs, with teaching defaults written next to them so the default is visible:

- population N = 200 000
- specific energy e in kWh per person per day
- load factor L (average load over peak load)
- power factor
- a single distribution voltage for the feeder arithmetic

The engine computes, and the tests lock, at least:

- daily energy E = N e
- average power P_avg = E / 24 h
- peak power P_peak = P_avg / L
- current at the chosen voltage and power factor
- a coarse I^2 R loss for one equivalent feeder whose resistance is an input

The capstone lesson asks the learner to change one input, say what moved, and name the effects the model cannot see (diversity beyond the load factor, contingency, protection, siting, the adopted code). The sandbox does not output a "recommended substation."

## 6. Mastery, ranks, and capstones

Mastery reuses the existing scheduler: concept ids, the interval ladder, assisted attempts not counted as unassisted success. A lesson is complete only when part 17 is passed unassisted. A level capstone is complete only when its graded check is passed and the level's published labs, if any, are solved.

Ten internal achievement ranks. Zae set the names. Several of them use words that also appear in job titles and licenses. The UI sentence next to every rank is: "Internal achievement rank. Not a job title, license, or certification."

| Rank | Name | Evidence, not a timer |
|---|---|---|
| 1 | Electrical Novice | Level 1 capstone. |
| 2 | Electrical Fundamentals Student | Level 2 capstone. |
| 3 | Electronics Technician | Level 3 capstone. |
| 4 | Electrical Systems Technician | Level 4 capstone. |
| 5 | Power Systems Specialist | Level 5 capstone. |
| 6 | Electrical Engineering Student | Level 6 capstone. |
| 7 | Advanced Engineering Learner | Level 7 capstone. |
| 8 | Power Systems Engineering Specialist | Level 8 capstone and the Level 9 capstone. |
| 9 | Senior Engineering Knowledge | Level 12 capstone. Levels 10, 11, and 13 must be complete as well. |
| 10 | Electrical Systems Mastery | Level 14 capstone, including the sandbox defense. Certification prep does not gate this rank. |

Rank 8 waiting on both storage and power electronics is deliberate: a battery chapter without a converter is not that rank. Rank 9 waiting on buildings, vehicles, and the generalist Level 13 is deliberate: the learner has left the single-discipline path. The evidence gates stay tied to capstones rather than to pages viewed.

Spaced retrieval is part 20 of each lesson plus the existing review queue. There is no separate "cram rank."

## 7. Knowledge tree, encyclopedia, formula library, tools

These are views over the same ids. They are not a second curriculum.

- **Knowledge tree.** Nodes are lessons. Edges are the prerequisites in this document. The Level 2 to Level 3 cross edge and the Level 4 to Level 6 cross edge must be visible, because the level numbers lie about those two.
- **Encyclopedia.** One entry per concept id, written when the lesson that defines it is published. Entries are original. They cite the lesson, not a copied handbook page.
- **Formula library.** The relations the labs test, each with symbols, units, and the lesson id that derives them. A formula page is published with the lesson, not before.
- **Unit tools.** Prefix conversion, RMS, power and energy, per-unit base change. Each tool calls the same function as a lab or a lesson check.
- **Flashcards.** The retrieval seed (part 20) and the concept definitions. They feed the existing mastery queue.
- **Bookmarks and notes.** The existing stores, with `academyId: "electrical"`.
- **Light and dark.** The platform theme. Electrical adds accent tokens only.

## 8. Certification-prep center

One center, four programs, published only with original items. Each item stores `program` and `programObjective` as in `architecture.md`. Nothing in the center is required for Rank 10. A learner who wants a credential still registers with ETA, NABCEP, or NCEES and meets that body's rules.

| Center section | Academic support already in the spine | Extra topics the spine does not pretend to cover |
|---|---|---|
| CETa | Categories 1–4, 6, 8–15, 17 at the depths named above | 5 soldering, 7 cabling, 16 audio/video, deeper 18 RF, 19 telecom plant, 20 work procedures |
| PVA | Domain II electrical concepts; Domain I shock physics from Level 1 and 10; inverters and I-V curves from Level 9 | Site work, fall protection, sales and economics detail, installation sequence, commissioning paperwork |
| ESIP | Chemistries, C-rate, power versus energy, converters, interconnection arithmetic | Development process, permitting, NFPA 855 installation practice, commissioning procedures, decommissioning |
| FE Electrical and Computer | Areas 1–13 and 15–17 via levels 2, 3, 4, 6, 7, 9, 13, 14 | Area 14 computer networks: link to A+ Academy rather than a second networking course. Exam timing and the NCEES handbook are described, not reproduced |
| PE Power | All nine areas have a home in levels 4, 6, 7, 8, 9, 10, 12, and 14 | Working the named standards under exam conditions. The center teaches lookup strategy and original calculations. It does not include NCEES items |

Prep items are drafted from the public outline, solved by the course's own math, and stored with `sourceBasis` pointing at the specification URL and the academic lesson. They are not "similar to item 14 on the 2024 exam."

## 9. Disciplines added beyond the fourteen titles

These were not separate bullets in the original fourteen, and the map gives them a home:

| Discipline | Why it is here | Where |
|---|---|---|
| Shock physics and the limit of the course | A learner who starts from zero will otherwise meet a live-circuit story with no boundary | `EL-L01-M04`, deepened in `EL-L10-M05` |
| Grounding and bonding | PE area 2 and every building and utility lesson depend on the words being distinct | `EL-L10-M02` |
| Protection and coordination | PE area 9 is a large share of that exam and is not "advanced power" in the vague sense | `EL-L12-M04` |
| Symmetrical components and per-unit faults | The usual language of that protection work | `EL-L12-M01`, `EL-L12-M02`, `EL-LAB-FAULT` |
| Power quality | PE area 8, and converters make it worse | `EL-L07-M05`, `EL-L12-M05` |
| Illumination, lightning, surge | PE area 2 | `EL-L10-M04` |
| Hazardous locations | PE area 3, as literacy | `EL-L10-M05-L03` |
| Signals, electromagnetics, analog and digital electronics, control, communications | FE Electrical and Computer, and the claim of senior-level theoretical breadth | Level 13 |
| Probability | FE area 2 and honest measurement | `EL-L03-M06` |
| Materials | FE area 5 | `EL-L13-M08` |
| Ethics and engineering economics | FE areas 3 and 4, and the judgment level | Level 14 |
| Code systems (NEC, NESC, 70E, NFPA 855 named) | Prep and PE both assume the learner can open them | `EL-L10-M05`, `EL-L14-M04`, prep center |
| Wind and water as generation | A power spine that is only PV is a solar course | `EL-L05-M03` |

Explicitly not a level, and not a rank:

- Journeyman or master electrician, or any state electrical license
- NABCEP PV Installation Professional, PV Design Specialist, or other NABCEP credentials besides PVA and ESIP
- Utility operator, relay technician, or lineworker qualification
- Amateur or commercial radio license
- A university degree or a transcript

A+ Academy remains the place for computer hardware, operating systems, and the networking depth already written there. Electrical Level 13 points at it instead of cloning it.
