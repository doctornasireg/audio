/* Chapter 2 - Hemodynamic determinants of tissue oxygenation, built from the pages 19 to 21, PDF numbering.
   Definitions are the chapter's own sentences, word for word, with the page they come from. */

window.CH2S_DEFS = [
  { term: "Oxygen delivery", page: "p20",
    text: "Oxygen delivery (DO2)=Cardiac output (CO) X arterial oxygen content (CaO2)" },
  { term: "Arterial oxygen content", page: "p20",
    text: "CaO2=(SaO2XHemoglobinX1.38)" },
  { term: "Venous oxygen content", page: "p20",
    text: "Venous oxygen content (CvO2)=(SvO2 X Hb X 1.38)" },
  { term: "Oxygen consumption", page: "p20",
    text: "Oxygen consumption (VO2)=COX(CaO2-CvO2)=COXHBX1.38X(SaO2-SvO2)" },
  { term: "Mixed venous oxygen saturation", page: "p20",
    text: "SvO2 is represent hemoglobin saturation in the pulmonary artery" },
  { term: "Central venous oxygen saturation", page: "p20",
    text: "Central venous oxygen saturation ScvO2 represents Hb saturation from central venous line and can be used as a surrogate to SVO2" },
  { term: "The CO2 gap", page: "p20",
    text: "PCO2 gap is the difference between venous and arterial partial pressures of CO2" },
  { term: "Lactate", page: "p20",
    text: "When critical oxygen delivery is met cellular metabolism becomes anaerobic with the subsequent production of lactate. Lactate is considered to be marker of anaerobic metabolism" }
];

window.CH2S_RECALL = [
  { q: "What are the two determinants of tissue oxygenation, and how is oxygen delivery written?",
    a: "Tissue oxygenation has oxygen delivery on one side and oxygen consumption on the other. Oxygen delivery is DO2 equals cardiac output multiplied by arterial oxygen content, CaO2, and cardiac output is stroke volume multiplied by heart rate." },
  { q: "What is stroke volume, and what is its normal value?",
    a: "Stroke volume is the volume of the blood pumped by the heart each beat, and it is 60 to 80 mL." },
  { q: "How is arterial oxygen content calculated, and what does the 1.38 stand for?",
    a: "CaO2 equals SaO2 multiplied by hemoglobin multiplied by 1.38. SaO2 is the arterial hemoglobin saturation, and 1.38 represents the millilitres of oxygen bound to 1 gram of hemoglobin. The normal arterial oxygen content is 20 mL/dL." },
  { q: "What is a normal oxygen delivery figure?",
    a: "DO2 equals cardiac output multiplied by SaO2 multiplied by hemoglobin multiplied by 1.38, and it comes to 1000 mL/min." },
  { q: "How is venous oxygen content calculated, and what is normal?",
    a: "CvO2 equals SvO2 multiplied by hemoglobin multiplied by 1.38, where SvO2 is the mixed venous oxygen saturation. A normal SvO2 is 75% and a normal CvO2 is 15 mL/dL." },
  { q: "How is oxygen consumption calculated, and what is a normal figure?",
    a: "VO2 equals cardiac output multiplied by the difference between CaO2 and CvO2, which is the same as cardiac output multiplied by hemoglobin multiplied by 1.38 multiplied by the difference between SaO2 and SvO2. A normal VO2 is 250 mL/min, and oxygen extraction is SaO2 minus SvO2, which is 25% to 30%." },
  { q: "What does SvO2 represent, and how does the body respond when oxygen delivery falls?",
    a: "SvO2 represents hemoglobin saturation in the pulmonary artery, and its values represent the balance between oxygen delivery and oxygen consumption. As the DO2 decreases, the body responds by extracting more oxygen, and hence VO2 remains constant while SvO2 decreases. It can also be written as SaO2 minus VO2 over cardiac output times 1.38 times hemoglobin." },
  { q: "What raises SvO2 and what lowers it?",
    a: "A high SvO2 is caused by a high DO2 and or a low VO2, while a low SvO2 implies a low cardiac output, a low hemoglobin, or a high VO2." },
  { q: "What is ScvO2, how does it relate to SvO2, and how is it obtained?",
    a: "Central venous oxygen saturation, ScvO2, represents hemoglobin saturation from a central venous line, and it can be used as a surrogate for SvO2. It is generally 2% to 7% lower than SvO2. The blood is drawn from a central catheter placed in the internal jugular or subclavian veins, whereas SvO2 is the saturation in the pulmonary artery." },
  { q: "Walk through the four bands of the table.",
    a: "An SvO2 above 80% means low oxygen extraction and low cell metabolism. From 65% to 80% means normal oxygen delivery. From 30% to 50% means critical oxygen delivery. Below 25% means cell death." },
  { q: "What is the PCO2 gap, what is normal, and what does it mark?",
    a: "The PCO2 gap is the difference between the venous and arterial partial pressures of CO2. A normal PCO2 gap is less than 6 mm Hg, and it is a marker of the adequacy of venous return and cardiac output. A normal PCO2 gap cannot be used to detect hypoxia and anaerobic metabolism, and the gap did not change with anemia and hypoxemia." },
  { q: "When does lactate rise, and which rises are not from hypoxia?",
    a: "When critical oxygen delivery is met, cellular metabolism becomes anaerobic, with the subsequent production of lactate, and lactate is considered to be a marker of anaerobic metabolism. Non-hypoxic production of lactate, aerobic hyperlactatemia, occurs with excessive production, as in septic shock due to excessive beta-adrenergic stimulation, convulsion and agitation, and with decreased clearance, as in liver disease." },
  { q: "What does the driving pressure figure say about CVP, pulse pressure and diastolic pressure?",
    a: "CVP reflects cardiac preload and the function of the right ventricle. Pulse pressure, systolic minus diastolic, at 40 mm Hg or more indicates an adequate stroke volume, and a pulse pressure below 25% of the systolic pressure indicates a low stroke volume. Diastolic pressure is a marker of arterial tone, and a diastolic pressure below 50 mm Hg indicates vasodilatation." },
  { q: "What is the perfusion pressure, and how is the organ perfusion pressure written for each organ?",
    a: "The perfusion pressure is mean arterial pressure minus CVP or intra-abdominal pressure, and it is the main determinant of organ perfusion. For the brain it is MAP minus CVP or ICP; for the heart it is diastolic arterial pressure minus CVP; for the kidney it is MAP minus CVP or intra-abdominal pressure; and for the gut it is MAP minus CVP or intra-abdominal pressure, whichever pressure is higher." }
];

window.CH2S_MCQS = [
  { q: "What is the normal stroke volume?",
    o: ["20 to 40 mL", "40 to 60 mL", "60 to 80 mL", "100 to 120 mL"], a: 2,
    why: "Stroke volume is the volume of blood pumped by the heart each beat, and it is 60 to 80 mL." },
  { q: "What does the 1.38 in the arterial oxygen content equation represent?",
    o: ["The millilitres of oxygen bound to 1 gram of hemoglobin", "The solubility of oxygen in plasma", "The normal hemoglobin concentration", "The oxygen extraction ratio"], a: 0,
    why: "1.38 represents the millilitres of oxygen bound to 1 gram of hemoglobin." },
  { q: "What is a normal arterial oxygen content, CaO2?",
    o: ["5 mL/dL", "10 mL/dL", "20 mL/dL", "40 mL/dL"], a: 2,
    why: "CaO2 is 20 mL/dL, and venous oxygen content, CvO2, is 15 mL/dL." },
  { q: "What is a normal oxygen delivery, DO2?",
    o: ["250 mL/min", "500 mL/min", "1000 mL/min", "2000 mL/min"], a: 2,
    why: "DO2 comes to 1000 mL/min, while normal oxygen consumption, VO2, is 250 mL/min." },
  { q: "What is the normal oxygen extraction?",
    o: ["10% to 15%", "25% to 30%", "40% to 50%", "60% to 70%"], a: 1,
    why: "Oxygen extraction, SaO2 minus SvO2, is 25% to 30%." },
  { q: "What is a normal SvO2?",
    o: ["50%", "60%", "70%", "90%"], a: 2,
    why: "The normal SvO2 is 70%, and a normal mixed venous oxygen saturation used in the content equation is 75%." },
  { q: "An SvO2 above 80% means what?",
    o: ["Low oxygen extraction and low cell metabolism", "Critical oxygen delivery", "Normal oxygen delivery", "Cell death"], a: 0,
    why: "Above 80% means low oxygen extraction and low cell metabolism; 65% to 80% is normal oxygen delivery." },
  { q: "Which SvO2 range means critical oxygen delivery?",
    o: ["65% to 80%", "50% to 65%", "30% to 50%", "Below 25%"], a: 2,
    why: "From 30% to 50% means critical oxygen delivery, and below 25% means cell death." },
  { q: "How much lower than SvO2 is ScvO2 generally?",
    o: ["1% to 2%", "2% to 7%", "10% to 15%", "It is always higher"], a: 1,
    why: "ScvO2 is generally 2% to 7% lower than SvO2, and it can be used as a surrogate for it." },
  { q: "What is a normal PCO2 gap?",
    o: ["Less than 2 mm Hg", "Less than 6 mm Hg", "6 to 10 mm Hg", "More than 10 mm Hg"], a: 1,
    why: "A normal PCO2 gap is less than 6 mm Hg, and it marks the adequacy of venous return and cardiac output." },
  { q: "What can a normal PCO2 gap not do?",
    o: ["Detect hypoxia and anaerobic metabolism", "Reflect venous return", "Reflect cardiac output", "Be measured from a central line"], a: 0,
    why: "A normal PCO2 gap cannot be used to detect hypoxia and anaerobic metabolism, and the gap did not change with anemia and hypoxemia." },
  { q: "Which is a non-hypoxic cause of a raised lactate?",
    o: ["Septic shock with excessive beta-adrenergic stimulation", "Cardiogenic shock with low cardiac output", "Severe anemia", "Hypoxemia from a shunt"], a: 0,
    why: "Aerobic hyperlactatemia comes from excessive production, as in septic shock due to excessive beta-adrenergic stimulation, convulsion and agitation, or from decreased clearance, as in liver disease." },
  { q: "What pulse pressure indicates an adequate stroke volume?",
    o: ["20 mm Hg or more", "30 mm Hg or more", "40 mm Hg or more", "60 mm Hg or more"], a: 2,
    why: "A pulse pressure of 40 mm Hg or more indicates an adequate stroke volume, and a pulse pressure below 25% of the systolic pressure indicates a low stroke volume." },
  { q: "What does a diastolic pressure below 50 mm Hg indicate?",
    o: ["Vasodilatation", "Vasoconstriction", "An adequate stroke volume", "A high cardiac output"], a: 0,
    why: "Diastolic pressure is a marker of arterial tone, and a diastolic pressure below 50 mm Hg indicates vasodilatation." },
  { q: "How is the perfusion pressure written?",
    o: ["MAP minus CVP or intra-abdominal pressure", "Systolic minus diastolic", "MAP plus CVP", "CVP minus MAP"], a: 0,
    why: "The perfusion pressure is MAP minus CVP or intra-abdominal pressure, and it is the main determinant of organ perfusion." },
  { q: "What is the perfusion pressure of the heart?",
    o: ["MAP minus CVP", "Diastolic arterial pressure minus CVP", "MAP minus ICP", "Systolic pressure minus ICP"], a: 1,
    why: "For the heart the perfusion pressure is diastolic arterial pressure minus CVP; the brain is MAP minus CVP or ICP, and the kidney and gut are MAP minus CVP or intra-abdominal pressure." }
];

window.CH2S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 61-year-old man in the intensive care unit has a central line in the internal jugular vein and an arterial line. He is sedated and ventilated after surgery.",
    "His hemoglobin is 9.5 g/dL, his SaO2 is 96%, his heart rate is 112 per minute, and his stroke volume measured by the monitor is 55 mL.",
    "The ScvO2 from the central line reads 58%."
  ],
  steps: [
    { q: "Step 1. What is his oxygen delivery, using the chapter's arithmetic?",
      o: [
        {"t": "Cardiac output multiplied by SaO2 multiplied by hemoglobin multiplied by 1.38, which is the same as DO2 equals CO times CaO2", "ok": true, "why": "Correct. DO2 equals cardiac output multiplied by arterial oxygen content, and CaO2 equals SaO2 times hemoglobin times 1.38."},
        {"t": "SaO2 minus SvO2", "why": "Wrong. That is oxygen extraction, 25% to 30%."},
        {"t": "Cardiac output multiplied by hemoglobin only", "why": "Wrong. The saturation and the 1.38 constant belong in it too."},
        {"t": "Stroke volume multiplied by 1.38", "why": "Wrong. Stroke volume is one part of cardiac output, not the whole equation."}
      ]},
    { q: "Step 2. What is his cardiac output, and what does the stroke volume say?",
      o: [
        {"t": "Stroke volume times heart rate, so about 6.2 litres per minute, and a stroke volume of 55 mL is below the normal 60 to 80 mL", "ok": true, "why": "Correct. Cardiac output is stroke volume multiplied by heart rate, and normal stroke volume is 60 to 80 mL."},
        {"t": "Heart rate divided by stroke volume, and 55 mL is normal", "why": "Wrong. Cardiac output is the product, not the quotient, and normal stroke volume starts at 60 mL."},
        {"t": "Stroke volume alone, and 55 mL is high", "why": "Wrong. Cardiac output needs the heart rate, and 55 mL is at the low end."},
        {"t": "It cannot be calculated without a pulmonary artery catheter", "why": "Wrong. Stroke volume and heart rate are enough for the arithmetic."}
      ]},
    { q: "Step 3. The ScvO2 is 58%. How do you read it, and what does it point to?",
      o: [
        {"t": "It is low, and a low SvO2 implies a low cardiac output, a low hemoglobin, or a high VO2", "ok": true, "why": "Correct. ScvO2 is a surrogate for SvO2, generally 2% to 7% lower, and a low value implies low cardiac output, low hemoglobin, or high oxygen consumption."},
        {"t": "It is high, which means low extraction", "why": "Wrong. A high SvO2 is above 80%, where extraction and cell metabolism are low."},
        {"t": "It is normal, because anything above 50% is normal", "why": "Wrong. Normal is 65% to 80% in the table and 70% as a single figure."},
        {"t": "It cannot be interpreted from a central line", "why": "Wrong. ScvO2 from a central line is used as a surrogate for SvO2."}
      ]},
    { q: "Step 4. Why can ScvO2 be used here at all?",
      o: [
        {"t": "Because it represents hemoglobin saturation from a central venous line and is a surrogate for SvO2, generally 2% to 7% lower", "ok": true, "why": "Correct. The blood is drawn from a central catheter in the internal jugular or subclavian vein, and ScvO2 is generally 2% to 7% lower than SvO2."},
        {"t": "Because it is exactly the same as SvO2", "why": "Wrong. It is generally 2% to 7% lower."},
        {"t": "Because it is measured in the pulmonary artery", "why": "Wrong. The pulmonary artery is where SvO2 is measured."},
        {"t": "Because it measures oxygen consumption directly", "why": "Wrong. It is a saturation, not a consumption measurement."}
      ]},
    { q: "Step 5. His lactate is 4.2 mmol/L but his ScvO2 is 72% after fluid. What does that combination mean?",
      o: [
        {"t": "A high lactate with a normal SvO2 and a normal PCO2 gap points to an aerobic cause of hyperlactatemia", "ok": true, "why": "Correct. The figure states that a high lactate with a normal SvO2 and PCO2 gap indicates aerobic causes of hyperlactatemia, such as excessive beta-adrenergic stimulation or reduced clearance in liver disease."},
        {"t": "It proves anaerobic metabolism from low oxygen delivery", "why": "Wrong. Anaerobic production is when critical oxygen delivery is met, and his ScvO2 is now normal."},
        {"t": "It means the lactate is a laboratory error", "why": "Wrong. Aerobic hyperlactatemia is a recognised cause."},
        {"t": "It means he needs more fluid until the lactate is normal", "why": "Wrong. The combination points away from low delivery as the cause."}
      ]},
    { q: "Step 6. What is his perfusion pressure if the mean arterial pressure is 70 mm Hg and the CVP is 12 mm Hg?",
      o: [
        {"t": "58 mm Hg, because perfusion pressure is MAP minus CVP", "ok": true, "why": "Correct. The perfusion pressure is MAP minus CVP or intra-abdominal pressure, and it is the main determinant of organ perfusion."},
        {"t": "82 mm Hg, because the CVP is added", "why": "Wrong. The CVP is subtracted, not added."},
        {"t": "70 mm Hg, because the CVP does not count", "why": "Wrong. The CVP is part of the perfusion pressure."},
        {"t": "12 mm Hg, because the CVP is the perfusion pressure", "why": "Wrong. The CVP reflects preload and right ventricular function, not the perfusion pressure."}
      ]},
    { q: "Step 7. The monitor shows a pulse pressure of 22 mm Hg on a systolic of 92 mm Hg. What does the chapter say that means?",
      o: [
        {"t": "A low stroke volume, because the pulse pressure is below 25% of the systolic pressure", "ok": true, "why": "Correct. A pulse pressure of 40 mm Hg or more indicates an adequate stroke volume, and a pulse pressure below 25% of the systolic pressure indicates a low stroke volume; 22 is below 23, which is 25% of 92."},
        {"t": "An adequate stroke volume, because 22 mm Hg is close to 40", "why": "Wrong. It is well below 40 mm Hg and below 25% of the systolic pressure."},
        {"t": "Vasodilatation, because the pulse pressure is narrow", "why": "Wrong. Vasodilatation is read from the diastolic pressure, below 50 mm Hg."},
        {"t": "A high cardiac output", "why": "Wrong. A narrow pulse pressure points to a low stroke volume, not a high output."}
      ]}
  ]
};

/* Additions read from printed page 19: the MAP target and the central venous pressure values. */
window.CH2S_RECALL.push(
  { q: "What mean arterial pressure does the chapter target, and when is a higher one needed?",
    a: "Most resuscitation guidelines recommend initially achieving a mean arterial pressure of 65 mmHg or more to avoid organ hypoperfusion. A higher mean arterial pressure above 65 mmHg may be required in a patient with chronic hypertension and in the case of a high central venous pressure." },
  { q: "What does the chapter say about central venous pressure?",
    a: "Central venous pressure reflects cardiac preload and the function of the right ventricle. It is unreliable as a predictor of fluid responsiveness. Normal is 0 to 7 mmHg, and a high central venous pressure above 12 mmHg is associated with impaired kidney and gut function." }
);
window.CH2S_MCQS.push(
  { q: "Which mean arterial pressure do most resuscitation guidelines recommend initially?",
    o: ["65 mmHg or more", "50 mmHg or more", "80 mmHg or more", "100 mmHg or more"],
    a: 0,
    why: "Most resuscitation guidelines recommend initially achieving a mean arterial pressure of 65 mmHg or more to avoid organ hypoperfusion." },
  { q: "A central venous pressure above 12 mmHg is associated with which of these?",
    o: ["Impaired kidney and gut function", "Improved fluid responsiveness", "A normal preload", "Low right ventricular pressure"],
    a: 0,
    why: "A high central venous pressure above 12 mmHg is associated with impaired kidney and gut function, and it is unreliable as a predictor of fluid responsiveness." }
);


/* Chapter 2 - the tables and figures on the chapter's pages, written out as text.
   Table 2-1: Organ specific perfusion pressure. Table 2-2: Mixed venous oxygen saturation
   and adequacy of oxygen delivery. Figure 2-1: Hemodynamic determinants of tissue oxygenation. */
window.CH2S_TABLES = [
  { t: "Table 2-1: Organ specific perfusion pressure",
    head: ["Organ", "Perfusion pressure"],
    rows: [
      ["Brain", "MAP - (CVP or ICP)"],
      ["Heart", "DAP - CVP"],
      ["Kidney", "MAP - (CVP or IAP)"],
      ["GUT", "MAP - (CVP or IAP)"]
    ] },
  { t: "Table 2-2: Mixed venous oxygen saturation and adequacy of oxygen delivery",
    head: ["SvO2", "Meaning"],
    rows: [
      ["> 80%", "Low oxygen extraction, low cell metabolism"],
      ["65 - 80%", "Normal oxygen delivery"],
      ["30 - 50%", "Critical oxygen delivery"],
      ["< 25%", "Cell death"]
    ] },
  { t: "Figure 2-1: Hemodynamic determinants of tissue oxygenation",
    steps: [
      { h: "Tissue oxygenation",
        items: [
          "Oxygen delivery on one side, oxygen consumption on the other"
        ] },
      { h: "Macrocirculatory oxygen delivery, DO2",
        items: [
          "CaO2 multiplied by cardiac output",
          "CaO2 from HB and SaO2",
          "Cardiac output from heart rate and stroke volume",
          "Stroke volume from preload, inotropy and afterload"
        ] },
      { h: "Perfusion pressure",
        items: [
          "Inflow pressure minus outflow pressure",
          "The main determinant of organ perfusion"
        ] },
      { h: "Driving pressures in hemodynamic management",
        items: [
          "CVP reflects cardiac preload and the function of the right ventricle",
          "Pulse pressure is systolic minus diastolic; a pulse pressure of 40 mmHg or more indicates an adequate stroke volume, and a pulse pressure below 25% of the systolic pressure indicates a low stroke volume",
          "Diastolic pressure is a marker of arterial tone; a diastolic pressure below 50 mmHg indicates vasodilatation",
          "Perfusion pressure is MAP minus CVP or intra-abdominal pressure, the main determinant of organ perfusion",
          "Organ specific: brain MAP - (CVP or ICP), heart DAP - CVP, kidney and gut MAP - (CVP or IAP), whichever pressure is higher"
        ] },
      { h: "Markers of tissue oxygenation",
        items: [
          "SvO2, mixed venous oxygen saturation, is hemoglobin saturation in the pulmonary artery, represents the balance between oxygen delivery and oxygen consumption, and is normally 70 to 75%",
          "ScvO2, central venous oxygen saturation, is hemoglobin saturation in the superior vena cava, drawn from a central catheter placed in the internal jugular or subclavian veins, and is used as a surrogate for SvO2",
          "SvO2 bands: above 80% low extraction and low cell metabolism, 65 to 80% normal delivery, 30 to 50% critical delivery, below 25% cell death",
          "PCO2 gap below 6 mmHg indicates inadequate cardiac output, and the gap did not change with anemia and hypoxemia",
          "Lactate above 2 mmol/L marks anaerobic metabolism; a high lactate with a normal SvO2 and a normal PCO2 gap indicates aerobic causes of hyperlactatemia, with excessive production in sepsis and convulsion, and decreased clearance in liver failure"
        ] }
    ] }
];
