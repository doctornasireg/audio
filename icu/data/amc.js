/* AMC exam practice. Questions live here as data so the page stays separate from the chapter chapters.
   Each question: q (stem), o (five options, first one is the correct one before shuffling),
   why (one line shown after he answers). The app shuffles options with a seed from the stem. */
window.AMC_SETS = [
  {
    id: "sample",
    title: "Sample set",
    note: "Placeholder questions to show the flow. The real bank replaces this set.",
    questions: [
      {
        q: "A 68-year-old man with septic shock remains hypotensive after 30 ml/kg of crystalloid. What is the most appropriate next step?",
        o: [
          "Start a norepinephrine infusion and reassess perfusion",
          "Give another 30 ml/kg of crystalloid",
          "Start dobutamine at 5 micrograms/kg/min",
          "Insert a pulmonary artery catheter",
          "Give hydrocortisone 200 mg daily alone"
        ],
        a: 0,
        why: "After adequate fluid, norepinephrine is the first-line vasopressor in septic shock and the mean arterial pressure target is 65 mmHg or more."
      },
      {
        q: "Which finding best indicates that a patient with acute respiratory distress syndrome will benefit from prone positioning?",
        o: [
          "PaO2/FiO2 ratio below 150 on PEEP of 5 cmH2O or more",
          "PaO2/FiO2 ratio below 300 with normal chest radiograph",
          "A raised pulmonary artery occlusion pressure",
          "Hypercapnia with a pH above 7.35",
          "Unilateral lobar consolidation"
        ],
        a: 0,
        why: "Prone positioning improves survival in moderate to severe ARDS, defined as a PaO2/FiO2 ratio below 150 on PEEP of at least 5 cmH2O."
      },
      {
        q: "A patient with severe hyponatraemia (serum sodium 112 mmol/L) has a seizure. What is the correct initial management?",
        o: [
          "Hypertonic 3 per cent saline bolus, aiming to raise sodium by 4 to 6 mmol/L",
          "Free water restriction alone",
          "Rapid correction to a normal sodium within 6 hours",
          "Isotonic saline 0.9 per cent at 500 ml/hour",
          "Demeclocycline"
        ],
        a: 0,
        why: "Severe symptomatic hyponatraemia is treated with hypertonic saline to raise sodium by 4 to 6 mmol/L, then correction is limited to 8 to 10 mmol/L in 24 hours."
      }
    ]
  }
];
