/* Chapter 4 - Fluid resuscitation, the fluid responsiveness part, built from the PDF pages 35 to 50. Two definitions carry no page number because the sentence could not be found on the pages the PDF has: page 36 is missing from the scan.
   Definitions are the chapter's own sentences, word for word, with the page they come from. */

window.CH4S_DEFS = [
  { term: "Fluid responsiveness", page: "",
    text: "Fluid responsiveness (FR) is defined as the ability of the left ventricle to increase its stroke volume (SV) in response to fluid administration" },
  { term: "Fluid-responsive patients", page: "p36",
    text: "Fluid-responsive patients will increase stroke volume >10-15% after receiving a fluid bolus" },
  { term: "Dynamic resuscitation markers", page: "p36",
    text: "Dynamic resuscitation markers induce a change in cardiac preload and observe the resulting effect on stroke volume or cardiac output." },
  { term: "Pulse pressure variation", page: "p36",
    text: "Pulse pressure variation (PPV) refers to the difference between the maximum (PPmax) and minimum (PPmin) pulse pressure divided by their means over a single mechanical breath." },
  { term: "Stroke volume variation", page: "p36",
    text: "Stroke volume variation (SVV) refers to the difference between the maximum (SVmax) and minimum (SVmin) stroke volume divided by their means volume over a single mechanical breath." },
  { term: "Fluid challenge tests", page: "p39",
    text: "Fluid challenge tests are procedures that allow the clinician to test whether the patient has a preload reserve that can be used to increase the SV with further fluids." },
  { term: "Central venous pressure as a safety limit", page: "",
    text: "CVP can be used during fluid challenge as a safety limit not to predict fluid responsiveness" }
];

window.CH4S_RECALL = [
  { q: "What is fluid responsiveness, and how is it assessed?",
    a: "Fluid responsiveness is the ability of the left ventricle to increase its stroke volume in response to fluid administration. It can be assessed using dynamic resuscitation markers, which induce a change in cardiac preload and observe the resulting effect on stroke volume or cardiac output." },
  { q: "What are the two ways to change cardiac preload?",
    a: "By positive pressure ventilation, or by a fluid challenge." },
  { q: "Which dynamic indices use positive pressure ventilation, and what are their cut-offs?",
    a: "Pulse pressure variation, where 13% or more is a specific and sensitive indicator of preload responsiveness. Stroke volume variation, where 14% or more. Inferior vena cava distensibility index, where more than 18% with the difference over the minimum diameter, or more than 12% with the difference over the mean diameter, indicates fluid responsiveness. And aortic velocity variation, where more than 12% indicates fluid responsiveness." },
  { q: "How is pulse pressure variation calculated and what does the cut-off mean?",
    a: "It is the difference between the maximum and minimum pulse pressure divided by their means over a single mechanical breath, and a pulse pressure variation of 13% or more is a specific and sensitive indicator of preload responsiveness." },
  { q: "What does LIMITS stand for, and what does it mean?",
    a: "The conditions that preclude the use of dynamic indices: low heart rate to respiratory rate ratio, as in extreme bradycardia or high frequency oscillation, where PPV becomes negligible when the ratio falls below 3.6; irregular heart rate, where only the IVC distensibility index can be used; mechanical ventilation with a tidal volume under 8 mL/kg; increased abdominal pressure; thorax open; and spontaneous breathing." },
  { q: "How is passive leg raising done, and what counts as positive?",
    a: "The patient is tilted from a 45 degree semi-recumbent head up position to a 45 degree leg up position. Stroke volume is measured before and 1 minute after, and an increment of 10% suggests fluid responsiveness. Cardiac output must be measured not only before and during the manoeuvre but also after the patient is moved back to the semi-recumbent position, and pain, cough, discomfort and awakening can provoke adrenergic stimulation and cause a mistaken interpretation." },
  { q: "What is the mini-fluid challenge?",
    a: "The infusion of 100 to 150 mL over 1 minute, with stroke volume measured before and 1 minute after, and an increment of 10% suggests fluid responsiveness." },
  { q: "How is a fluid challenge assessed?",
    a: "By direct measurement of stroke volume using a continuous cardiac output monitor, or by measurement of the velocity time integral using echocardiography pulsed Doppler over the subaortic area." },
  { q: "What does a pulse pressure response show, and when does it fail?",
    a: "An increase in the difference between systolic and diastolic pressure by 10% could indicate that the patient is fluid responsive. Pulse pressure may give a false negative result, that is pulse pressure does not increase, and a low pulse pressure under 40 mmHg, especially in the elderly, indicates low stroke volume." },
  { q: "How is central venous pressure used in a fluid challenge?",
    a: "As a safety limit, not to predict fluid responsiveness. An increase in CVP of more than 5 mmHg after the fluid challenge, or a CVP reaching 15 mmHg, may limit the use of a second fluid bolus." },
  { q: "When do we need to use fluid responsiveness?",
    a: "If there is a sign of acute circulatory failure, or a sign of hypoperfusion with no obvious sign of hypovolemia or bleeding." },
  { q: "Which tests can be used, and what does the choice depend on?",
    a: "It depends on the type of monitor available, such as whether there is continuous cardiac output or not; on the presence of any contraindication to the dynamic tests that use positive pressure ventilation; and on the experience of using echocardiography or ultrasound." }
];

window.CH4S_MCQS = [
  { q: "What is fluid responsiveness?",
    o: ["The ability of the left ventricle to increase stroke volume in response to fluid", "A rise in central venous pressure after fluid", "A rise in blood pressure after fluid", "Urine output after a bolus"], a: 0,
    why: "It is the ability of the left ventricle to increase its stroke volume in response to fluid administration." },
  { q: "Which pulse pressure variation indicates preload responsiveness?",
    o: ["13% or more", "10% or more", "18% or more", "12% or more"], a: 0,
    why: "A PPV of 13% or more has been shown to be a specific and sensitive indicator of preload responsiveness." },
  { q: "Which stroke volume variation indicates preload responsiveness?",
    o: ["13%", "14%", "18%", "12%"], a: 1,
    why: "A stroke volume variation of 14% or more is a specific and sensitive indicator of preload responsiveness." },
  { q: "Which IVC distensibility cut-off applies when the difference is divided by the minimum diameter?",
    o: ["More than 12%", "More than 18%", "More than 13%", "More than 14%"], a: 1,
    why: "Over the minimum diameter, more than 18% indicates fluid responsiveness; over the mean diameter, more than 12%." },
  { q: "What does the I in LIMITS stand for, and what follows from it?",
    o: ["Increased abdominal pressure, which precludes the dynamic indices", "Irregular heart rate, where only the IVC distensibility index can be used", "Inspired oxygen, which changes the cut-off", "Intubation, which is required for all indices"], a: 1,
    why: "I is irregular heart rate, and in its presence only the IVC distensibility index can be used. Increased abdominal pressure is the second I." },
  { q: "Below what heart rate to respiratory rate ratio does pulse pressure variation become negligible?",
    o: ["2.6", "3.6", "4.6", "5.6"], a: 1,
    why: "PPV becomes negligible when the ratio between heart rate and respiratory rate decreased below 3.6." },
  { q: "How is passive leg raising performed?",
    o: ["From a 45 degree semi-recumbent head up position to a 45 degree leg up position", "From flat to a 30 degree head up position", "From sitting to standing", "From supine to prone"], a: 0,
    why: "The patient is tilted from a 45 degree semi-recumbent head up position to a 45 degree leg up position, and stroke volume is measured before and 1 minute after." },
  { q: "What increment in stroke volume after passive leg raising suggests fluid responsiveness?",
    o: ["5%", "10%", "13%", "20%"], a: 1,
    why: "An increment of 10% suggests fluid responsiveness, and the same threshold applies to the mini-fluid challenge." },
  { q: "What is the mini-fluid challenge?",
    o: ["100 to 150 mL over 1 minute", "4 mL/kg over 5 minutes", "10 mL/kg over 5 minutes", "500 mL over 15 minutes"], a: 0,
    why: "It is the infusion of 100 to 150 mL over 1 minute, with stroke volume measured before and 1 minute after." },
  { q: "How is the velocity time integral measured for a fluid challenge?",
    o: ["Echocardiography pulsed Doppler over the subaortic area", "Pulmonary artery catheter thermodilution", "Arterial line waveform only", "Central venous pressure trend"], a: 0,
    why: "Measurement of the velocity time integral uses echocardiography pulsed Doppler over the subaortic area, or a continuous cardiac output monitor for direct stroke volume." },
  { q: "A CVP reaches which value after a fluid challenge that may limit a second bolus?",
    o: ["10 mmHg", "12 mmHg", "15 mmHg", "20 mmHg"], a: 2,
    why: "An increase in CVP of more than 5 mmHg after the challenge, or a CVP reaching 15 mmHg, may limit the use of a second fluid bolus." },
  { q: "A positive fluid responsiveness test is found in a severely hypoxic patient with ARDS. What does the chapter say?",
    o: ["Give fluid because the test is positive", "Do not give fluid, because the risk of fluid loading exceeds its benefit", "Give fluid only if the CVP is below 15", "Repeat the test after 10 minutes"], a: 1,
    why: "The answer to whether a positive test should automatically lead to fluid is no: with severe hypoxemia such as ARDS or cardiogenic pulmonary edema, the risk of fluid loading exceeds its benefit, and with no sign of tissue hypoperfusion fluid is not given." }
];

window.CH4S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 55-year-old man in the intensive care unit after laparotomy is hypotensive, with a mean arterial pressure of 58 mmHg, a lactate of 3.2 mmol/L and capillary refill of 4 seconds.",
    "He is ventilated with a tidal volume of 6 mL/kg, has no arrhythmia, and his abdomen is tense.",
    "There is no obvious bleeding."
  ],
  steps: [
    { q: "Step 1. Does he need an assessment of fluid responsiveness at all?",
      o: [
        {"t": "Yes, there is a sign of hypoperfusion with no obvious sign of hypovolemia or bleeding", "ok": true, "why": "Correct. The chapter says fluid responsiveness is used with a sign of acute circulatory failure or hypoperfusion and no obvious sign of hypovolemia or bleeding."},
        {"t": "No, because his abdomen is tense", "why": "Wrong. A tense abdomen affects which test is used, not whether one is needed."},
        {"t": "No, because he is ventilated", "why": "Wrong. Ventilation is what allows the positive pressure tests."},
        {"t": "Yes, but only after a central line is placed", "why": "Wrong. The choice of test depends on the monitor available, not on a mandatory line first."}
      ]},
    { q: "Step 2. Which of these rules out the dynamic indices in his case?",
      o: [
        {"t": "The increased abdominal pressure and the tidal volume of 6 mL/kg", "ok": true, "why": "Correct. LIMITS includes increased abdominal pressure and mechanical ventilation with a tidal volume under 8 mL/kg, and he has both."},
        {"t": "The absence of arrhythmia", "why": "Wrong. Irregular heart rate is the limitation, and he has a regular rhythm."},
        {"t": "The lactate of 3.2", "why": "Wrong. Lactate is a perfusion measure, not a limitation of the indices."},
        {"t": "The mean arterial pressure of 58", "why": "Wrong. The pressure is the problem being assessed, not a limitation."}
      ]},
    { q: "Step 3. What do you use instead?",
      o: [
        {"t": "Passive leg raising or a mini-fluid challenge", "ok": true, "why": "Correct. When the dynamic indices are precluded, the fluid challenge tests are used: passive leg raising, the internal fluid challenge, or a mini-fluid challenge of 4 mL/kg over 5 minutes."},
        {"t": "Pulse pressure variation", "why": "Wrong. A tidal volume under 8 mL/kg and increased abdominal pressure preclude PPV."},
        {"t": "Central venous pressure as the predictor", "why": "Wrong. CVP is a safety limit, not a predictor of fluid responsiveness."},
        {"t": "Aortic velocity variation", "why": "Wrong. That is one of the dynamic indices that the limitations rule out here."}
      ]},
    { q: "Step 4. You choose passive leg raising. What is the correct method?",
      o: [
        {"t": "Tilt from 45 degrees head up to 45 degrees leg up, measure stroke volume before and 1 minute after", "ok": true, "why": "Correct. That is the described method, with the 10% increment suggesting fluid responsiveness."},
        {"t": "Raise the legs from flat and measure blood pressure after 5 minutes", "why": "Wrong. The manoeuvre starts from a 45 degree semi-recumbent head up position and stroke volume is measured before and 1 minute after."},
        {"t": "Measure cardiac output only during the manoeuvre", "why": "Wrong. Cardiac output must be measured before and during the manoeuvre and also after the patient is moved back to the semi-recumbent position."},
        {"t": "Give 500 mL and see what the pressure does", "why": "Wrong. That is a fluid challenge without the stroke volume measurement the chapter describes."}
      ]},
    { q: "Step 5. During the manoeuvre he coughs and becomes uncomfortable. What does that do?",
      o: [
        {"t": "It can provoke adrenergic stimulation and cause a mistaken interpretation of the cardiac output change", "ok": true, "why": "Correct. Pain, cough, discomfort and awakening could provoke adrenergic stimulation, resulting in mistaken interpretation of cardiac output changes."},
        {"t": "It makes the test more reliable", "why": "Wrong. It is a source of error, not of reliability."},
        {"t": "It has no effect at all", "why": "Wrong. The chapter lists it as a cause of mistaken interpretation."},
        {"t": "It converts the test into a mini-fluid challenge", "why": "Wrong. The mini-fluid challenge is a separate test with 100 to 150 mL over 1 minute."}
      ]},
    { q: "Step 6. Repeated properly, stroke volume rises by 14%. What does that mean, and what do you do?",
      o: [
        {"t": "He is fluid responsive, so fluid is given, watching CVP as a safety limit", "ok": true, "why": "Correct. An increment of 10% or more suggests fluid responsiveness, and CVP is used during the challenge as a safety limit, not to predict responsiveness."},
        {"t": "He is not fluid responsive, so no fluid is given", "why": "Wrong. 14% is above the 10% threshold."},
        {"t": "He needs a second mini-fluid challenge first", "why": "Wrong. The test is already positive."},
        {"t": "He needs inotropes instead of fluid", "why": "Wrong. A positive preload test points to fluid, with CVP as the safety limit."}
      ]},
    { q: "Step 7. After the fluid, CVP has risen by 7 mmHg and now reads 16 mmHg. What does that mean?",
      o: [
        {"t": "A second fluid bolus may be limited, because CVP rose by more than 5 mmHg and reached 15 mmHg", "ok": true, "why": "Correct. An increase in CVP of more than 5 mmHg after the challenge, or a CVP reaching 15 mmHg, may limit the use of a second fluid bolus."},
        {"t": "CVP proves he is still fluid responsive, so give more", "why": "Wrong. CVP is a safety limit, not a predictor of fluid responsiveness."},
        {"t": "CVP above 15 means the fluid must be stopped and diuretics given", "why": "Wrong. The chapter limits the second bolus; it does not order diuretics."},
        {"t": "CVP changes mean nothing here", "why": "Wrong. The chapter gives it a specific safety role during the challenge."}
      ]}
  ]
};

/* Additions read from printed page 35: fluid tolerance alongside fluid responsiveness. */
window.CH4S_RECALL.push(
  { q: "What two concepts does the chapter say to assess before giving fluid?",
    a: "Fluid responsiveness and fluid tolerance. Different patients, and the same patient at different times during the illness, need to be assessed with both before fluid administration." }
);
window.CH4S_MCQS.push(
  { q: "Besides fluid responsiveness, what else should be assessed before giving fluid?",
    o: ["Fluid tolerance", "Serum lactate only", "The chest radiograph only", "The urine specific gravity only"],
    a: 0,
    why: "The chapter says to assess both fluid responsiveness and fluid tolerance before fluid administration." }
);


/* Chapter 4 - Tables & Charts.
   Same numbers as the book's figures and tables, but built for a phone: the numbers
   that change a decision first, then the flow as numbered steps you can follow standing up. */
window.CH4S_TABLES = [
  { t: "Figure 4-1: The dynamic indices, and the numbers that make them positive",
    keys: [
      "Pulse pressure variation 13% or more = fluid responsive",
      "Stroke volume variation 14% or more = fluid responsive",
      "Inferior vena cava distensibility above 18% of the minimum diameter, or above 12% of the mean = fluid responsive",
      "Aortic velocity variation above 12% = fluid responsive",
      "Heart rate to respiratory rate ratio below 3.6: pulse pressure variation is useless"
    ],
    steps: [
      { h: "What each index measures",
        items: [
          "Pulse pressure variation: maximum minus minimum pulse pressure, divided by their means, over one mechanical breath",
          "Stroke volume variation: maximum minus minimum stroke volume, divided by their means, over one mechanical breath",
          "Inferior vena cava distensibility: maximum minus minimum diameter, over the minimum diameter, or over the mean diameter",
          "Aortic velocity variation: maximum minus minimum aortic velocity, divided by their means"
        ] },
      { h: "Before you trust any of them, check the conditions",
        items: [
          "Heart rate to respiratory rate ratio below 3.6, as in extreme bradycardia or high frequency oscillation: the pulse pressure variation becomes negligible",
          "Irregular heart rate: only the inferior vena cava distensibility index can be used",
          "Tidal volume below 8 mL/kg: the index is not reliable",
          "Increased abdominal pressure: the index is not reliable",
          "Thorax open: the index is not reliable",
          "Spontaneous breathing: the index is not reliable"
        ] }
    ] },
  { t: "Figure 4-2: The two tests that mimic a fluid challenge",
    keys: [
      "Passive leg raising, read at 60 to 90 seconds: cardiac output 10% or more, end-tidal CO2 5% or more, perfusion index 9% or more, pulse pressure 10% or more, capillary refill time 27% or more, velocity time integral 10% or more",
      "Pulse pressure variation falling by 1% also counts as positive",
      "Mini-fluid challenge, read at 60 seconds: 100 to 150 mL of fluid, then continuous cardiac output 5% or more, or velocity time integral 10% or more"
    ],
    steps: [
      { h: "Passive leg raising: how to do it",
        items: [
          "Start from 45 degrees head up, semi-recumbent",
          "Tilt to 45 degrees legs up",
          "Read the stroke volume change within 60 to 90 seconds",
          "If raising the legs is not possible, the Trendelenburg position is the alternative: in the operating room, in the prone position, and on ECMO"
        ] },
      { h: "When passive leg raising gives a false negative",
        items: [
          "Intra-abdominal hypertension",
          "Venous compression stockings"
        ] },
      { h: "Where each test still works",
        items: [
          "Passive leg raising: low tidal volume, low lung compliance, spontaneous breathing, cardiac arrhythmia",
          "Mini-fluid challenge: the same four, and intra-abdominal hypertension too, but it needs a precise monitor"
        ] }
    ] },
  { t: "Figure 4-3: Which test to use, in one question",
    keys: [
      "Tidal volume 8 mL/kg, no spontaneous effort, sinus rhythm: all the dynamic indices are valid",
      "Any of those three missing: skip the dynamic indices and use passive leg raising, the mini-fluid challenge, the end expiratory occlusion test or the velocity time integral"
    ],
    steps: [
      { h: "The patient in front of you",
        items: ["Hypotension, hypoperfusion, low cardiac output, tachycardia"] },
      { h: "Mechanically ventilated at 8 mL/kg, no spontaneous breathing, sinus rhythm?",
        items: [
          "Yes, with a cardiac output monitor: pulse pressure variation, stroke volume variation, end expiratory occlusion test, passive leg raising, mini-fluid challenge",
          "Yes, with ultrasound: inferior vena cava distensibility, aortic velocity variation, passive leg raising with the velocity time integral",
          "Yes, at the bedside with no machine: passive leg raising with pulse pressure, passive leg raising with capillary refill time",
          "No, with a cardiac output monitor: end expiratory occlusion test, passive leg raising, mini-fluid challenge",
          "No, with ultrasound: passive leg raising with the velocity time integral",
          "No, at the bedside: passive leg raising with pulse pressure, passive leg raising with capillary refill time"
        ] }
    ] },
  { t: "Table 4-1, rebuilt: three questions, not four columns",
    keys: [
      "Responsive: cardiac output up 10% or more after the fluid challenge",
      "Overload: more than 10% of baseline body weight, or at least 5 kg",
      "Fluid tolerance is read during the challenge, not after the resuscitation"
    ],
    steps: [
      { h: "1. Will this fluid raise the cardiac output? Fluid responsiveness",
        items: [
          "Ask it during resuscitation",
          "If yes: give fluid, and the aim is to resolve tissue hypoperfusion",
          "The mistake to avoid: giving fluid to every patient who is responsive"
        ] },
      { h: "2. Can this patient take the fluid without organ dysfunction? Fluid tolerance",
        items: [
          "Ask it during resuscitation, at the fluid challenge itself",
          "If not tolerated: change the plan, avoid more fluid and use a vasopressor",
          "The mistake to avoid: assuming intolerance happens only in the unresponsive patient"
        ] },
      { h: "3. Has the fluid already accumulated? Fluid overload",
        items: [
          "Ask it after resuscitation",
          "If present: remove the excess fluid from the body",
          "The mistake to avoid: a de-resuscitation that starts late or stops early"
        ] }
    ] },
  { t: "Figure 4-4: VExUS, four organs and four grades",
    keys: [
      "Inferior vena cava below 2 cm = grade 0, stop here",
      "Hepatic vein: S smaller than D is mild, S reversed is severe",
      "Portal vein pulsatility: above 30% mild, above 50% severe",
      "Renal vein: biphasic is mild, interrupted with only the D wave is severe",
      "One severely abnormal organ = grade 2, two or more = grade 3"
    ],
    steps: [
      { h: "Step 1: the inferior vena cava",
        items: ["Below 2 cm: no congestion, grade 0", "2 cm or more: go to the other three organs"] },
      { h: "Step 2: the liver, through the hepatic vein",
        items: ["Normal: S larger than D", "Mild: S smaller than D", "Severe: S wave reversal"] },
      { h: "Step 3: the gut, through the portal vein",
        items: ["Normal: pulsatility index below 30%", "Mild: 30 to 50%", "Severe: above 50%"] },
      { h: "Step 4: the kidney, through the renal vein",
        items: ["Normal: continuous monophasic flow", "Mild: biphasic flow", "Severe: interrupted, only the D wave"] },
      { h: "The grade you report",
        items: [
          "Grade 0: no congestion",
          "Grade 1, mild: IVC 2 cm or more with normal or mildly abnormal patterns only",
          "Grade 2, moderate: IVC 2 cm or more with one severely abnormal pattern",
          "Grade 3, severe: IVC 2 cm or more with two or more severely abnormal patterns"
        ] }
    ] },
  { t: "Figure 4-5: The resuscitation sequence, step by step",
    keys: [
      "Fluid loading 20 to 30 mL/kg over 1 to 2 hours",
      "Repeated boluses 4 mL/kg every 10 minutes, total 1 to 2 liters",
      "Fluid challenge 4 mL/kg over 10 minutes",
      "A central venous pressure rise above 3 mmHg with the bolus means the fluid is not tolerated"
    ],
    steps: [
      { h: "1. Is there a clear cause of fluid or blood loss?",
        items: [
          "Trauma, vomiting or diarrhea, a burn, early sepsis or septic shock",
          "If yes: fluid loading now, and do not stop to test responsiveness at this stage",
          "If the patient is euvolemic or hypervolemic, including septic shock after initial fluid and cardiogenic or obstructive shock: test before you give"
        ] },
      { h: "2. Still hypoperfused, with or without hypotension",
        items: [
          "Test fluid responsiveness",
          "Responsive: a fluid bolus of 4 mL/kg over 10 minutes",
          "Not responsive: stop pushing fluid and move to another intervention"
        ] },
      { h: "3. After the bolus, read the cardiac output and the tolerance together",
        items: [
          "Cardiac output up, minimal change in central venous pressure, lung water and venous stasis: optimal response, continue",
          "Cardiac output unchanged, minimal change: uncertain response, you may continue",
          "Cardiac output up, central venous pressure up more than 3 mmHg or lung water or venous stasis: uncertain benefit, be cautious",
          "Cardiac output unchanged, central venous pressure up more than 3 mmHg or lung water or venous stasis: not tolerated, stop the fluid"
        ] }
    ] },
  { t: "Figure 4-6: IVC-guided resuscitation, two checks",
    keys: [
      "IVC under 1.5 cm: give fluid",
      "IVC 1.5 to 2.5 cm: the answer depends on intubation and distensibility",
      "IVC over 2.5 cm and non-varying: no fluid, unless tamponade or pulmonary hypertension",
      "Distensibility above 18% in the ventilated patient: give fluid"
    ],
    steps: [
      { h: "Check 1: will fluid help? Look at the inferior vena cava",
        items: [
          "Collapsed, under 1.5 cm: give fluid",
          "Normal, 1.5 to 2.5 cm: go on",
          "Distended and non-varying, over 2.5 cm: no fluid",
          "Tamponade and pulmonary hypertension are the exception: the patient may still be a fluid responder"
        ] },
      { h: "The 1.5 to 2.5 cm patient",
        items: [
          "Intubated: look at the passive and triggering phases, give fluid if the distensibility is above 18%",
          "Not intubated: an intermediate answer, so go to the second check"
        ] },
      { h: "Check 2: are fluids safe? Look at the lungs",
        items: [
          "A lines: likely safe, give fluid",
          "Consolidation: likely safe, give fluid",
          "Some B lines: caution, consider fluid",
          "Diffuse bilateral B lines: hold fluid"
        ] }
    ] },
  { t: "Figure 4-7: Vascular pedicle width on the chest radiograph",
    steps: [
      { h: "What the figure compares",
        items: [
          "The width of the vascular pedicle on two chest radiographs",
          "A: a patient with normal blood volume",
          "B: a patient with volume overload, where the pedicle is wider"
        ] }
    ] },
  { t: "Figure 4-8: The ROSE phases, with the clock and the balance",
    keys: [
      "Minutes: resuscitation, balance positive",
      "Hours: optimization, balance neutral",
      "Days: stabilization, balance neutral to negative",
      "Up to weeks: evacuation, balance negative",
      "Evacuation is the only phase where you remove fluid: diuretics or ultrafiltration, guided by lung ultrasound"
    ],
    head: ["", "Resuscitation", "Optimization", "Stabilization", "Evacuation"],
    rows: [
      ["Goal", "Shock reversal", "Maintain tissue perfusion", "Zero to negative fluid balance", "Fluid accumulation reversal and edema resolution"],
      ["Target", "Adequate mean arterial pressure and diastolic pressure", "Macro and microcirculatory variables: capillary refill time, central venous oxygen saturation, lactate", "Weaning of vasopressors with stable hemodynamics", "Return to chronic values of pressure and flow, and P/F ratio"],
      ["Treatment", "Fluid boluses 20 to 30 mL/kg, with or without vasopressors", "Repeated fluid challenges, with or without vasopressors and inotropes", "Maintenance fluid plus decrease of vasopressor support", "Diuretics or ultrafiltration; lung ultrasound can guide deresuscitation"],
      ["Monitoring", "Arterial pressure, capillary refill time, lactate, echocardiography", "Capillary refill time, lactate, central venous oxygen saturation, venous to arterial CO2 gap, echocardiography, fluid responsiveness", "Existing monitor, assess venous stasis", "Arterial pressure, lactate, fluid responsiveness, tissue perfusion"]
    ] }
];

/* Chapter 4 - recall items added from the book pages 42 to 49. */
window.CH4S_RECALL_2 = [
  { q: "What is fluid tolerance, and when is it assessed?",
    a: "Fluid tolerance is the degree to which a patient can tolerate administration of fluids without causation of organ dysfunction. It is assessed during the fluid challenge to avoid fluid overload." },
  { q: "How is tolerance of the left side to fluid loading assessed?",
    a: "By left atrial pressure using mitral inflow and tissue Doppler: in a patient with preserved ejection fraction, E/E' of 14 or more indicates high left atrial pressure, and in a patient with impaired contractility, E/A above 2. Also by pulmonary congestion: oxygenation status using PaO2/FiO2, and lung ultrasound with the presence of B lines." },
  { q: "How is tolerance of the right side to fluid loading assessed?",
    a: "By the dynamic change in central venous pressure during volume loading: an increase of 3 to 5 mmHg, which is 4 to 7 cmH2O, after a fluid challenge, or a central venous pressure reaching 15 mmHg, may limit the use of a second fluid bolus. Also by venous congestion using the venous excess ultrasound score, which evaluates four organs: the inferior vena cava, the liver through the hepatic vein, the gut through the portal vein, and the kidney through the renal vein." },
  { q: "What is fluid overload, and how can it be estimated?",
    a: "Fluid overload is an increase in the patient's baseline body weight of more than 10%, or at least 5 kg. It can be estimated by the change in daily body weight, the cumulative fluid balance, or bio-electrical impedance analysis with body composition." },
  { q: "What is fluid accumulation syndrome?",
    a: "The presence of any percentage of fluid overload plus evidence of organ or system function deterioration, for example a pleural effusion that is at least moderate, or an intra-abdominal pressure above 15 mmHg." },
  { q: "What is deresuscitation, and when should it start?",
    a: "Deresuscitation is active fluid removal in patients with fluid overload using drugs and/or ultrafiltration. It should be started after patient stabilization." },
  { q: "Which drugs are used for deresuscitation, and when is albumin used?",
    a: "Different classes of diuretics can be used, for example loop diuretics, thiazide and spironolactone. Albumin may be used during deresuscitation when the albumin level is below 3 g/dL." },
  { q: "What does the book say about the choice of fluid for resuscitation?",
    a: "Crystalloid fluids should be used for first line therapy, and in most patients buffered salt solutions seem to offer benefits over normal saline. Albumin administration might be beneficial in patients with sepsis, cirrhosis or infections, but albumin in a hypotonic carrier fluid is contraindicated in patients with acute traumatic brain injury. Synthetic colloids, notably hydroxyethyl starch and gelatins, should not be used in patients with sepsis and septic shock, owing to their unacceptable safety profiles and lack of proven benefits over crystalloids." }
];
window.CH4S_RECALL = window.CH4S_RECALL.concat(window.CH4S_RECALL_2);
