/* Chapter 7 - Cardiogenic shock, built from the book pages 76 to 80 (printed page numbers).
   The definition and the volume-status lines are on page 76; VTI is on page 78; Figures 7-1 and 7-2 on 77 and 79.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH7S_DEFS = [
  { term: "Cardiogenic shock", page: "p76",
    text: "Cardiogenic shock can be defined as SBP < 90 mm Hg for >= 30 min OR Support to maintain SBP >= 90 mmHg PLUS End-organ hypoperfusion: altered mental status, cold/clammy skin extremities, urine output < 30 mL/h or lactate > 2.0 mmol/L" },
  { term: "Classic cardiogenic shock", page: "p76",
    text: "Patient is congested (wet) with cold extremities" },
  { term: "Euvolemic cardiogenic shock", page: "p76",
    text: "Patient is not congested with cold extremities" },
  { term: "Vasodilatory cardiogenic or mixed shock", page: "p76",
    text: "Patient is congested with warm extremities" },
  { term: "Low cardiac output on echocardiography", page: "p78",
    text: "VTI < 15 cm denotes low cardiac output" }
];

window.CH7S_RECALL = [
  { q: "What are the clinical criteria for cardiogenic shock?",
    a: "Systolic blood pressure below 90 mmHg for 30 minutes or more, or support to maintain systolic pressure at 90 mmHg or more, together with end-organ hypoperfusion: altered mental status, cold clammy skin extremities, urine output under 30 mL/h, or lactate 2 mmol/L or more." },
  { q: "How do the four boxes of Figure 28 differ in volume status and peripheral circulation?",
    a: "Wet and cold is classic cardiogenic shock: cardiac index down, SVR up, PCWP up. Dry and cold is euvolemic cardiogenic shock: cardiac index down, SVR up, PCWP unchanged. Wet and warm is vasodilatory cardiogenic or mixed shock: cardiac index down, SVR down or unchanged, PCWP up. Dry and warm is vasodilatory shock, not cardiogenic: cardiac index up, SVR down, PCWP down." },
  { q: "What is assessed on echocardiography and lung ultrasound in cardiogenic shock?",
    a: "Left ventricular function, right ventricular function, cardiac output by measuring the velocity time integral where VTI under 15 cm denotes low cardiac output, and lung congestion using lung ultrasound or chest x-ray, where diffuse B lines denote lung congestion." },
  { q: "Which five things assess tissue perfusion?",
    a: "Mental status, urine output, capillary refill time, serum lactate, and central venous oxygen saturation, ScvO2." },
  { q: "What is the mean arterial pressure target, and what is given first when there is excess lung water?",
    a: "Mean arterial pressure is kept between 60 and 65 mmHg. In a patient with excess lung water, noradrenaline is titrated to achieve the target pressure; in a patient with no excess lung water, fluid responsiveness is assessed first with dynamic measures or a fluid challenge, and if the target pressure is not achieved, noradrenaline is infused." },
  { q: "What is done after the target mean arterial pressure is achieved?",
    a: "Tissue perfusion is assessed, and if the patient has signs of hypoperfusion, dobutamine or levosimendan can be added. V-A ECMO may be used in case of persistent hypoperfusion despite inotropic therapy." },
  { q: "What comes first in the management of cardiogenic shock complicating myocardial infarction?",
    a: "Reperfusion therapy, followed by hemodynamic assessment and hemodynamic management." },
  { q: "What lines are inserted for hemodynamic assessment?",
    a: "An arterial line to monitor invasive blood pressure, and a central line, followed by echocardiography and lung ultrasound." },
  { q: "Walk the Figure 29 pathway from shock to treatment.",
    a: "Cardiogenic shock, then arterial and central lines, then echocardiography, then assessment of cardiac output by VTI and of lung water by lung ultrasound. If VTI is under 15 cm with no sign of excess lung water, that is euvolemic cardiogenic shock, and preload responsiveness is assessed. If the patient is spontaneously breathing, has cardiac arrhythmia or a low tidal volume under 8 mL/kg, a mini fluid challenge or passive leg raising is used; otherwise pulse pressure variation, stroke volume variation or respiratory variation of IVC or SVC. A positive test leads to a fluid bolus of 300 to 500 mL over 15 to 30 minutes, a negative test to noradrenaline. Both lead to a target mean arterial pressure of 60 to 65 mmHg. Low cardiac output with signs of excess lung water is classic cardiogenic shock and goes straight to noradrenaline and the same pressure target." },
  { q: "What is assessed after the pressure target is reached, and what follows each result?",
    a: "The adequacy of tissue perfusion: urine output, capillary refill time, skin mottling score, lactate and ScvO2. Good perfusion means observe. Poor perfusion means add inotropic support, dobutamine or levosimendan, and persistent hypoperfusion means mechanical support with V-A ECMO." },
  { q: "Which patients cannot use the dynamic indices, and what is used instead?",
    a: "Patients who are spontaneously breathing, have cardiac arrhythmia, or have a low tidal volume under 8 mL/kg. In them a mini fluid challenge or passive leg raising is used instead of pulse pressure variation, stroke volume variation or respiratory variation of IVC or SVC." },
  { q: "What volume is given in the fluid bolus, and over how long?",
    a: "300 to 500 mL over 15 to 30 minutes." }
];

window.CH7S_MCQS = [
  { q: "Which blood pressure defines cardiogenic shock clinically?",
    o: ["Systolic under 90 mmHg for 30 minutes or more, or support to keep it at 90 or more", "Systolic under 100 mmHg for 10 minutes", "Mean pressure under 65 mmHg", "A fall of 30 mmHg from baseline only"], a: 0,
    why: "The criteria are systolic pressure below 90 mmHg for 30 minutes or more, or support needed to maintain systolic pressure at 90 mmHg or more, with end-organ hypoperfusion." },
  { q: "Which of these is listed as end-organ hypoperfusion?",
    o: ["Urine output under 30 mL/h", "Urine output under 100 mL/h", "Lactate above 1 mmol/L", "Capillary refill of 2 seconds"], a: 0,
    why: "The list is altered mental status, cold clammy skin extremities, urine output under 30 mL/h, and lactate 2 mmol/L or more." },
  { q: "A patient is congested with warm extremities. Which box is that?",
    o: ["Classic cardiogenic shock", "Euvolemic cardiogenic shock", "Vasodilatory cardiogenic or mixed shock", "Vasodilatory shock, not cardiogenic"], a: 2,
    why: "Wet and warm is vasodilatory cardiogenic or mixed shock, with cardiac index down, SVR down or unchanged, and PCWP up." },
  { q: "What are the haemodynamics of euvolemic cardiogenic shock?",
    o: ["Cardiac index down, SVR up, PCWP up", "Cardiac index down, SVR up, PCWP unchanged", "Cardiac index down, SVR down, PCWP up", "Cardiac index up, SVR down, PCWP down"], a: 1,
    why: "Euvolemic cardiogenic shock is dry and cold: cardiac index down, SVR up, PCWP unchanged." },
  { q: "Which VTI on echocardiography denotes low cardiac output?",
    o: ["Under 10 cm", "Under 15 cm", "Under 20 cm", "Under 25 cm"], a: 1,
    why: "VTI under 15 cm denotes low cardiac output." },
  { q: "What does lung ultrasound show in lung congestion?",
    o: ["Diffuse B lines", "Loss of lung sliding", "Shred sign", "Air bronchogram"], a: 0,
    why: "Diffuse B lines denote lung congestion on lung ultrasound." },
  { q: "What is the mean arterial pressure target in cardiogenic shock?",
    o: ["50 to 55 mmHg", "60 to 65 mmHg", "70 to 75 mmHg", "80 to 85 mmHg"], a: 1,
    why: "MAP should be kept between 60 and 65 mmHg." },
  { q: "A patient has no excess lung water and the pressure is below target. What comes first?",
    o: ["Noradrenaline immediately", "Assessment of fluid responsiveness, by dynamic measures or a fluid challenge", "Dobutamine", "V-A ECMO"], a: 1,
    why: "With no excess lung water, fluid responsiveness is assessed first, and noradrenaline is infused if the target pressure is not achieved." },
  { q: "Which drug is added for hypoperfusion after the pressure target is reached?",
    o: ["Noradrenaline at a higher dose", "Dobutamine or levosimendan", "Adrenaline", "Vasopressin"], a: 1,
    why: "If the patient has signs of hypoperfusion, dobutamine or levosimendan can be added." },
  { q: "When is V-A ECMO used?",
    o: ["As the first step in every case", "In persistent hypoperfusion despite inotropic therapy", "Instead of reperfusion therapy", "Only when the pressure is above target"], a: 1,
    why: "V-A ECMO may be used in case of persistent hypoperfusion despite inotropic therapy." },
  { q: "Which patients are tested with a mini fluid challenge or passive leg raising?",
    o: ["All patients with cardiogenic shock", "Patients who are spontaneously breathing, have arrhythmia, or have tidal volume under 8 mL/kg", "Only ventilated patients with a tidal volume above 8 mL/kg", "Patients with excess lung water"], a: 1,
    why: "Spontaneous breathing, cardiac arrhythmia and a low tidal volume under 8 mL/kg rule out the dynamic indices, and a mini fluid challenge or passive leg raising is used instead." },
  { q: "What follows a positive preload responsiveness test in the pathway?",
    o: ["A fluid bolus of 300 to 500 mL over 15 to 30 minutes", "Immediate V-A ECMO", "Dobutamine", "No fluid at all"], a: 0,
    why: "A positive test leads to a fluid bolus of 300 to 500 mL over 15 to 30 minutes, and then the pressure target." }
];

window.CH7S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 64-year-old man with chest pain for three hours is in shock: systolic pressure 82 mmHg, cold clammy extremities, lactate 3.8 mmol/L, urine output 20 mL/h.",
    "The electrocardiogram shows an anterior ST elevation myocardial infarction.",
    "He is intubated with a tidal volume of 6 mL/kg, and echocardiography shows a hypodynamic left ventricle with a VTI of 11 cm, and lung ultrasound shows no B lines."
  ],
  steps: [
    { q: "Step 1. What is the first management decision?",
      o: [
        {"t": "Reperfusion therapy, because this is cardiogenic shock complicating myocardial infarction", "ok": true, "why": "Correct. The chapter puts reperfusion therapy first in the management of cardiogenic shock complicating myocardial infarction, before hemodynamic assessment and management."},
        {"t": "A fluid bolus of 500 mL immediately", "why": "Wrong. Reperfusion comes first, and fluid depends on the preload assessment that follows."},
        {"t": "V-A ECMO as the first step", "why": "Wrong. ECMO is for persistent hypoperfusion despite inotropic therapy."},
        {"t": "Dobutamine before any reperfusion", "why": "Wrong. Reperfusion therapy comes first in this chapter's management."}
      ]},
    { q: "Step 2. Which box of Figure 28 does he fill?",
      o: [
        {"t": "Dry and cold: euvolemic cardiogenic shock, cardiac index down, SVR up, PCWP unchanged", "ok": true, "why": "Correct. No B lines means no congestion, and cold extremities with a hypodynamic left ventricle is euvolemic cardiogenic shock."},
        {"t": "Wet and cold: classic cardiogenic shock", "why": "Wrong. Classic cardiogenic shock is congested, and he has no B lines."},
        {"t": "Wet and warm: vasodilatory cardiogenic or mixed shock", "why": "Wrong. His extremities are cold and there is no congestion."},
        {"t": "Dry and warm: vasodilatory shock, not cardiogenic", "why": "Wrong. That pattern has cardiac index up and SVR down, and his left ventricle is hypodynamic."}
      ]},
    { q: "Step 3. What does his VTI of 11 cm mean, and what is the next assessment?",
      o: [
        {"t": "Low cardiac output, so preload responsiveness is assessed", "ok": true, "why": "Correct. VTI under 15 cm denotes low cardiac output, and with no excess lung water the pathway assesses preload responsiveness."},
        {"t": "Normal cardiac output, so noradrenaline is started at once", "why": "Wrong. 11 cm is under the 15 cm cut-off."},
        {"t": "Excess lung water, so noradrenaline is started", "why": "Wrong. Excess lung water is judged on lung ultrasound, and he has no B lines."},
        {"t": "High cardiac output, so inotropes are stopped", "why": "Wrong. A low VTI means low output."}
      ]},
    { q: "Step 4. He is intubated with a tidal volume of 6 mL/kg. Which test can be used?",
      o: [
        {"t": "Pulse pressure variation, stroke volume variation, or respiratory variation of IVC or SVC", "why": "Wrong. A tidal volume under 8 mL/kg rules out the dynamic indices."},
        {"t": "A mini fluid challenge or passive leg raising", "ok": true, "why": "Correct. With a tidal volume under 8 mL/kg, the dynamic indices cannot be used, and a mini fluid challenge or passive leg raising is used instead."},
        {"t": "Central venous pressure alone", "why": "Wrong. CVP is not the preload responsiveness test in this pathway."},
        {"t": "No test at all, because he is ventilated", "why": "Wrong. Ventilation with a low tidal volume still allows a mini fluid challenge or passive leg raising."}
      ]},
    { q: "Step 5. The test is positive. What do you give, and what do you target?",
      o: [
        {"t": "A fluid bolus of 300 to 500 mL over 15 to 30 minutes, then a mean arterial pressure of 60 to 65 mmHg", "ok": true, "why": "Correct. That is exactly the positive branch of the pathway: the bolus, then the pressure target of 60 to 65 mmHg."},
        {"t": "One litre of fluid over 5 minutes, then a mean pressure of 80 mmHg", "why": "Wrong. The bolus is 300 to 500 mL over 15 to 30 minutes, and the target is 60 to 65 mmHg."},
        {"t": "No fluid, only noradrenaline", "why": "Wrong. Noradrenaline follows a negative test or a pressure still below target."},
        {"t": "Dobutamine, then reassess", "why": "Wrong. Inotropes come after the pressure target and the perfusion assessment."}
      ]},
    { q: "Step 6. At a mean pressure of 62 mmHg the lactate is still 4.5 and capillary refill is 5 seconds. What is next?",
      o: [
        {"t": "Add inotropic support, dobutamine or levosimendan", "ok": true, "why": "Correct. Poor perfusion after the pressure target means inotropic support with dobutamine or levosimendan."},
        {"t": "Observe", "why": "Wrong. Observe is for good perfusion."},
        {"t": "Give another 500 mL bolus", "why": "Wrong. Fluid was already given on the positive test; the next step is inotropic support."},
        {"t": "Stop treatment", "why": "Wrong. Persistent hypoperfusion leads to mechanical support, not stopping."}
      ]},
    { q: "Step 7. Perfusion is still poor after inotropes. What is the last step in the pathway?",
      o: [
        {"t": "Mechanical support with V-A ECMO", "ok": true, "why": "Correct. Persistent hypoperfusion despite inotropic therapy is the branch for V-A ECMO."},
        {"t": "A higher mean arterial pressure of 70 to 75 mmHg", "why": "Wrong. That belongs to the shock chapter's general pathway, not this one, where the target stays 60 to 65."},
        {"t": "More fluid", "why": "Wrong. The pathway moves to mechanical support at this point."},
        {"t": "Extubate and observe", "why": "Wrong. Nothing in the pathway leads to extubation here."}
      ]}
  ]
};

/* Additions read from printed page 74: the five categories of cardiogenic shock. */
window.CH7S_RECALL.push(
  { q: "How does the chapter categorise cardiogenic shock?",
    a: "Into five categories. A, at risk: the patient has no signs or symptoms of cardiogenic shock but is at risk of developing it. B, beginning: hypotension or tachycardia but no hypoperfusion. C, classic: hypoperfusion that requires intervention. D, deteriorating: the patient fails to respond to initial resuscitation, similar to category C but getting worse. E, extremis: cardiac arrest with ongoing CPR or ECMO." }
);
window.CH7S_MCQS.push(
  { q: "A patient with cardiogenic shock is in cardiac arrest with ongoing CPR on ECMO. Which category is that?",
    o: ["Extremis", "Deteriorating", "Classic", "Beginning"],
    a: 0,
    why: "Category E, extremis, is the patient experiencing cardiac arrest with ongoing CPR or ECMO." },
  { q: "Which category has hypotension or tachycardia but no hypoperfusion?",
    o: ["Beginning", "Classic", "At risk", "Deteriorating"],
    a: 0,
    why: "Category B, beginning, is hypotension or tachycardia without hypoperfusion." }
);
