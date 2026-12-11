/* Chapter 8 - Resuscitation protocol in traumatic hemorrhagic shock, built from the book pages 81 to 85 (printed page numbers).
   Identification and coagulation lines are on page 81, the haemodynamic management on 82, and Figure 8-1 on 83.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH8S_DEFS = [
  { term: "Shock index", page: "p81",
    text: "Shock index (HR/SBP) >1.0 or delta SI > 0.1" },
  { term: "Tranexamic acid", page: "p81",
    text: "routine administration of tranexamic acid (loading dose of 1 g over 10 min, then infusion of 1g over 8 hr) in patients with hemorrhagic shock was associated with a decreased mortality rate. Tranexamic acid should be administered to the bleeding trauma patient within 3 h after injury" },
  { term: "Fresh frozen plasma", page: "p81",
    text: "in all patients FFP should be considered when PT or PTT ≥ 1.5 times normal value" },
  { term: "Fibrinogen target", page: "p81",
    text: "In all patients, fibrinogen level should be maintained ≥ 150-200mg/dL" },
  { term: "Ionized calcium target", page: "p82",
    text: "Ionized calcium level should be maintained between 1.1-1.3mmol/L" },
  { term: "First-line resuscitation fluid", page: "p82",
    text: "Lactated Ringer's solution is recommended as first-line resuscitation fluid in trauma patients" }
];

window.CH8S_RECALL = [
  { q: "What do the general principles say about hemorrhage in trauma?",
    a: "Traumatic death is the main cause of life years lost worldwide, and hemorrhage is responsible for almost 50% of deaths in the first 24 hours after trauma. The optimal resuscitative strategy is controversial: the choice of fluid for resuscitation, the target of hemodynamic goals for hemorrhage control, and the optimal prevention of traumatic coagulopathy are questions that remain." },
  { q: "When is definitive airway management needed in the trauma patient?",
    a: "For critical hypoxemia despite high flow oxygen, and for a dynamic airway: blunt, penetrating, or burn injuries to the head, neck, or oropharynx that may compromise oxygenation, ventilation, or airway management." },
  { q: "How is shock and occult shock identified in the trauma patient?",
    a: "Isolated or persistent systolic blood pressure below 110 mmHg; a shock index, heart rate divided by systolic pressure, above 1.0 or a delta SI above 0.1; ultrasound eFAST including evaluation of thoracic structures for pneumothorax and hemothorax; lactate 4 mmol/L or more, or base deficit of -6 or more; loss of central pulses; and poorly perfused extremities." },
  { q: "What is the tranexamic acid dose and timing?",
    a: "A loading dose of 1 g over 10 minutes, then an infusion of 1 g over 8 hours, given to the bleeding trauma patient within 3 hours after injury." },
  { q: "What are the coagulation targets in Table 17, without and with traumatic brain injury?",
    a: "Hemoglobin 7 to 9 g/dL without traumatic brain injury and 10 g/dL or more with it. PT and PTT under 1.5 times normal values in both. Platelets above 50000 without, and above 100000 with. Fibrinogen 1.5 to 2.0 g/L in both. Ionized calcium 1.1 to 1.3 mmol/l in both." },
  { q: "When is fresh frozen plasma given, at what dose, and what does it do to fibrinogen?",
    a: "In all patients when PT or PTT is 1.5 times normal or more, at an initial dose of 10 to 15 mL/kg. Resuscitation with 10 to 15 mL/kg of FFP only increased the fibrinogen plasma level to 40 mg/dL, and more than 30 mL/kg of FFP should be necessary to increase the fibrinogen plasma level to 100 mg/dL." },
  { q: "How is fibrinogen supplemented?",
    a: "The fibrinogen level should be maintained at 150 to 200 mg/dL or more. Ten single bags of cryoprecipitate derived from whole blood are needed to raise the plasma fibrinogen level by 100 mg/dL, and the initial fibrinogen supplementation is 3 to 4 g, which is equivalent to 15 to 20 single donor units of cryoprecipitate or 3 to 4 g." },
  { q: "What is said about Factor VIIa, calcium, and patients on oral anticoagulants?",
    a: "Factor VIIa off-label use of rFVIIa is considered only if major bleeding and traumatic coagulopathy persist despite all other attempts to control bleeding and best-practice use of conventional hemostatic measures. Ionized calcium is maintained between 1.1 and 1.3 mmol/L. In patients on oral anticoagulants, early use of prothrombin complex concentrate is used for emergency reversal of vitamin K-dependent oral anticoagulants." },
  { q: "What is done for life-threatening bleeding on dabigatran, and if idarucizumab is unavailable?",
    a: "Treatment with idarucizumab 5 g intravenously is recommended, and if unavailable, high-dose 25 to 50 U/kg PCC or aPCC could be given, in some cases combined with tranexamic acid 15 mg/kg or 1 g intravenously." },
  { q: "What are the systolic pressure goals, and how is lactate used?",
    a: "Patients without traumatic brain injury keep systolic pressure between 80 and 90 mmHg, and patients with traumatic brain injury keep it between 100 and 110 mmHg. Lactate is decreased by 20% or more per 2 hours for the initial 8 hours of resuscitation." },
  { q: "What fluids are given, and what is avoided?",
    a: "Crystalloids 1000 mL for adults and 20 mL/kg for pediatrics weighing less than 40 kg. Lactated Ringer's solution is the first-line resuscitation fluid in trauma patients. Albumin should be avoided in patients with traumatic brain injury, and in those patients isotonic saline should be preferred over hypotonic fluids because it can reduce the risk of cerebral edema. A base deficit of -6 or more and a lactate above 4 mmol/L indicate the patient needs a large volume of fluid." },
  { q: "What is said about vasopressors and about treating the cause?",
    a: "Early use of norepinephrine could limit fluid resuscitation and hemodilution, and the dose is titrated until the target systolic blood pressure is reached. Targeted intervention by shock etiology: chest decompression in tension pneumothorax, pericardiocentesis in tamponade, and a pelvic binder in pelvic fracture." }
];

window.CH8S_MCQS = [
  { q: "What share of deaths in the first 24 hours after trauma does hemorrhage cause?",
    o: ["Almost 20%", "Almost 30%", "Almost 50%", "Almost 80%"], a: 2,
    why: "Hemorrhage is responsible for almost 50% of deaths in the first 24 hours after trauma." },
  { q: "What systolic pressure identifies shock or occult shock in trauma?",
    o: ["Below 90 mmHg", "Below 100 mmHg", "Below 110 mmHg", "Below 120 mmHg"], a: 2,
    why: "The list includes isolated or persistent systolic blood pressure below 110 mmHg." },
  { q: "Which shock index value is abnormal?",
    o: ["Above 0.5", "Above 0.8", "Above 1.0", "Above 1.5"], a: 2,
    why: "Shock index, heart rate divided by systolic pressure, above 1.0, or a delta SI above 0.1." },
  { q: "Which lactate or base deficit indicates the need for a large volume of fluid?",
    o: ["Lactate above 2 and base deficit -2", "Lactate above 4 and base deficit -6 or more", "Lactate above 6 and base deficit -10", "Lactate above 1 and base deficit 0"], a: 1,
    why: "A base deficit of -6 or more and a lactate above 4 mmol/L indicate that the patient needs a large volume of fluid." },
  { q: "What is the tranexamic acid regimen?",
    o: ["1 g over 10 minutes, then 1 g over 8 hours, within 3 hours of injury", "1 g over 1 hour, then 1 g over 24 hours", "2 g bolus within 6 hours", "500 mg over 10 minutes, then 500 mg over 4 hours"], a: 0,
    why: "Loading dose 1 g over 10 minutes, then infusion of 1 g over 8 hours, and it should be given within 3 hours after injury." },
  { q: "When is fresh frozen plasma considered?",
    o: ["In every trauma patient at once", "When PT or PTT is 1.5 times normal or more", "When fibrinogen is above 200 mg/dL", "When platelets are above 100000"], a: 1,
    why: "In all patients FFP should be considered when PT or PTT is 1.5 times normal value or more, at 10 to 15 mL/kg." },
  { q: "What fibrinogen level is maintained?",
    o: ["Above 50 mg/dL", "Above 100 mg/dL", "150 to 200 mg/dL or more", "Above 400 mg/dL"], a: 2,
    why: "In all patients the fibrinogen level should be maintained at 150 to 200 mg/dL or more." },
  { q: "How much does 10 single bags of cryoprecipitate raise plasma fibrinogen?",
    o: ["By 50 mg/dL", "By 100 mg/dL", "By 200 mg/dL", "By 300 mg/dL"], a: 1,
    why: "Ten single bags of cryoprecipitate derived from whole blood are needed to raise the plasma fibrinogen level by 100 mg/dL." },
  { q: "Which systolic pressure target applies to a patient with traumatic brain injury?",
    o: ["80 to 90 mmHg", "90 to 100 mmHg", "100 to 110 mmHg", "120 to 130 mmHg"], a: 2,
    why: "Without traumatic brain injury the target is 80 to 90 mmHg, and with it 100 to 110 mmHg." },
  { q: "Which fluid is first line in trauma resuscitation, and what is avoided in traumatic brain injury?",
    o: ["Lactated Ringer's, and albumin is avoided", "Normal saline, and lactate is avoided", "Colloid, and crystalloid is avoided", "Dextrose, and saline is avoided"], a: 0,
    why: "Lactated Ringer's solution is the first-line resuscitation fluid, and albumin should be avoided in patients with traumatic brain injury, where isotonic saline is preferred over hypotonic fluids." },
  { q: "What is the pediatric crystalloid bolus?",
    o: ["10 mL/kg", "20 mL/kg for those under 40 kg", "30 mL/kg", "1000 mL flat"], a: 1,
    why: "Crystalloids 1000 mL for adults and 20 mL/kg for pediatrics weighing less than 40 kg." },
  { q: "What is recommended for life-threatening bleeding on dabigatran?",
    o: ["Vitamin K alone", "Idarucizumab 5 g intravenously", "Protamine", "Platelet transfusion alone"], a: 1,
    why: "Idarucizumab 5 g intravenously is recommended, and if unavailable high-dose 25 to 50 U/kg PCC or aPCC, sometimes with tranexamic acid 15 mg/kg or 1 g." }
];

window.CH8S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 28-year-old man arrives after a road traffic crash. He is pale, with a systolic pressure of 88 mmHg, a heart rate of 128, poorly perfused extremities and no central pulses at the wrist.",
    "He has an open fracture of the pelvis and a chest wall injury, and the eFAST shows free fluid in the abdomen.",
    "He is awake, obeying commands, and has no head injury."
  ],
  steps: [
    { q: "Step 1. Does he have shock by the chapter's criteria, and what else identifies it?",
      o: [
        {"t": "Yes: systolic below 110, shock index above 1.0, poorly perfused extremities and lost central pulses", "ok": true, "why": "Correct. The chapter lists systolic below 110 mmHg, shock index above 1.0 or delta SI above 0.1, loss of central pulses and poorly perfused extremities, with eFAST and lactate or base deficit."},
        {"t": "No, because his systolic pressure is above 80 mmHg", "why": "Wrong. The identification threshold is 110 mmHg, not 80."},
        {"t": "Only if the lactate is above 2", "why": "Wrong. The list uses lactate 4 mmol/L or more or base deficit -6 or more, among other signs."},
        {"t": "No, because he is awake and obeying commands", "why": "Wrong. Being awake does not exclude shock."}
      ]},
    { q: "Step 2. Which systolic target applies to him, and why?",
      o: [
        {"t": "80 to 90 mmHg, because he has no traumatic brain injury", "ok": true, "why": "Correct. Patients without traumatic brain injury keep systolic pressure between 80 and 90 mmHg; with traumatic brain injury it is 100 to 110."},
        {"t": "100 to 110 mmHg, because he has a pelvic fracture", "why": "Wrong. The higher target belongs to traumatic brain injury."},
        {"t": "120 mmHg in all trauma patients", "why": "Wrong. The chapter gives two targets, 80 to 90 and 100 to 110."},
        {"t": "Any pressure as long as he is awake", "why": "Wrong. The targets are specific numbers."}
      ]},
    { q: "Step 3. What fluid do you give, and how much?",
      o: [
        {"t": "Lactated Ringer's, 1000 mL for an adult", "ok": true, "why": "Correct. Crystalloids 1000 mL for adults, and Lactated Ringer's is the first-line resuscitation fluid in trauma."},
        {"t": "Albumin 500 mL", "why": "Wrong. Albumin is avoided in traumatic brain injury and is not the first-line fluid here."},
        {"t": "5% dextrose 1000 mL", "why": "Wrong. Dextrose is not the resuscitation fluid in the chapter."},
        {"t": "20 mL/kg crystalloid, because that is the adult dose", "why": "Wrong. 20 mL/kg is the pediatric dose for those under 40 kg."}
      ]},
    { q: "Step 4. He is within the first hour of injury. What do you give for coagulation?",
      o: [
        {"t": "Tranexamic acid 1 g over 10 minutes, then 1 g over 8 hours", "ok": true, "why": "Correct. That is the regimen, and it should be given within 3 hours after injury."},
        {"t": "Tranexamic acid 1 g over 8 hours only", "why": "Wrong. The loading dose of 1 g over 10 minutes comes first."},
        {"t": "No tranexamic acid after the first 30 minutes", "why": "Wrong. The window in the chapter is within 3 hours after injury."},
        {"t": "Factor VIIa immediately", "why": "Wrong. Factor VIIa is off-label and only if major bleeding and coagulopathy persist despite everything else."}
      ]},
    { q: "Step 5. The PT is 1.8 times normal. What do you give, and what will it do to fibrinogen?",
      o: [
        {"t": "Fresh frozen plasma 10 to 15 mL/kg, knowing that this only raises fibrinogen to about 40 mg/dL", "ok": true, "why": "Correct. FFP is considered when PT or PTT is 1.5 times normal or more at 10 to 15 mL/kg, and that volume only raises fibrinogen to 40 mg/dL, so fibrinogen needs its own replacement."},
        {"t": "Fresh frozen plasma 30 mL/kg to raise fibrinogen to 100 mg/dL", "why": "Wrong. The chapter says more than 30 mL/kg should be necessary for that, and the initial dose is 10 to 15 mL/kg."},
        {"t": "No plasma, because the PT is only mildly raised", "why": "Wrong. 1.8 times normal is above the 1.5 threshold."},
        {"t": "Platelets, because the PT is raised", "why": "Wrong. Platelets are a separate target; the PT threshold calls for plasma."}
      ]},
    { q: "Step 6. The fibrinogen is 90 mg/dL. What do you give?",
      o: [
        {"t": "3 to 4 g of fibrinogen, equal to 15 to 20 single donor units of cryoprecipitate", "ok": true, "why": "Correct. The initial fibrinogen supplementation is 3 to 4 g, equivalent to 15 to 20 single donor units of cryoprecipitate or 3 to 4 g, aiming to keep fibrinogen at 150 to 200 mg/dL or more."},
        {"t": "10 single bags of cryoprecipitate, which raises fibrinogen by 100 mg/dL", "why": "Wrong. Ten single bags raise it by 100 mg/dL, which is not the initial supplementation the chapter gives."},
        {"t": "Nothing, 90 mg/dL is acceptable", "why": "Wrong. The target is 150 to 200 mg/dL or more."},
        {"t": "Fresh frozen plasma 10 mL/kg alone", "why": "Wrong. That only reaches about 40 mg/dL, so it cannot correct this."}
      ]},
    { q: "Step 7. His pelvis is unstable on the sheet and the pressure is still 84 mmHg. What do you add?",
      o: [
        {"t": "A pelvic binder, and early norepinephrine titrated to the target pressure", "ok": true, "why": "Correct. Targeted intervention by etiology includes a pelvic binder in pelvic fracture, and early use of norepinephrine could limit fluid resuscitation and hemodilution, titrated to the target systolic pressure."},
        {"t": "Only more crystalloid", "why": "Wrong. The chapter adds a targeted intervention for the pelvic fracture and allows early norepinephrine."},
        {"t": "Pericardiocentesis", "why": "Wrong. That is for tamponade."},
        {"t": "Chest decompression", "why": "Wrong. That is for tension pneumothorax."}
      ]}
  ]
};
