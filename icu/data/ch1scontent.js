/* Chapter 1 - Admission and discharge protocol, built from the pages 11 to 16, PDF numbering.
   Definitions are the chapter's own sentences, word for word, with the page they come from. */

window.CH1S_DEFS = [
  { term: "Admission to intermediate care after head injury", page: "p12",
    text: "Acute traumatic brain injury patients who have a Glasgow Coma Scale above 9 but require frequent monitoring for signs of neurologic deterioration" },
  { term: "Discharge criterion 1", page: "p15",
    text: "Patient not on any support or intervention (or unlikely to need them in the next 24 hours) that cannot be provided in the ward. This includes equipment and nurse staffing issues." },
  { term: "Discharge criterion 2", page: "p15",
    text: "Low likelihood of deterioration in the next 24 hours. For long-stay patients and those with low systemic reserve, the duration should be extended to 48 hours or more." },
  { term: "Discharge criterion 3", page: "p15",
    text: "Supplemental inspired oxygen concentration <50%" },
  { term: "Discharge criterion 4", page: "p15",
    text: "Hemodynamically stable; any fluid losses should be at a rate manageable in the ward environment" },
  { term: "Discharge criterion 6", page: "p15",
    text: "The admission etiological factor is under control or not significant any more" },
  { term: "Discharge with treatment withdrawn", page: "p15",
    text: "Patients in whom treatment has been withdrawn and only need basic nursing care and drugs for comfort" }
];

window.CH1S_RECALL = [
  { q: "Which injuries are admission criteria for intensive care in a trauma patient?",
    a: "Multisystem trauma; severe traumatic brain injuries with a Glasgow Coma Scale below 8; cervical spine cord injury; severe pulmonary contusion and flail chest; facial or neck trauma with a threatened airway; repaired major vascular injuries; pelvic fracture with retroperitoneal hematoma; blunt cardiac trauma with hypotension or dysrhythmia; severe burn of 20% total body surface area or facial burns; and isolated high grade solid organ injuries of grade III or IV." },
  { q: "Which problems, rather than injuries, bring a trauma patient into intensive care?",
    a: "Respiratory failure requiring mechanical ventilation; ongoing shock or hemodynamic instability; massive blood or fluid resuscitation; a base deficit above 5; hypothermia; seizures; and pregnancy." },
  { q: "What are the admission criteria in the perioperative setting?",
    a: "Patients who require hemodynamic or ventilatory support; patients with comorbidities who need close monitoring; and preoperative optimization of patients with hemodynamic instability and or major fluid and electrolyte disturbance." },
  { q: "Which patients go to the intermediate care unit rather than the intensive care?",
    a: "Acute traumatic brain injury patients who have a Glasgow Coma Scale above 9 but require frequent monitoring for signs of neurologic deterioration. Then the stable cervical spinal cord injured patients: the postoperative patient who, following major surgery, is hemodynamically stable but may require fluid resuscitation and transfusion due to major fluid shifts; the appropriately treated and resolving early sepsis without evidence of shock or secondary organ failure; and the hemodynamically stable patient with evidence of compromised gas exchange and underlying disease with the potential for worsening respiratory insufficiency who requires frequent observation." },
  { q: "Walk through the organ dysfunction side of the admission criteria figure, system by system.",
    a: "Brain: acute stroke with altered mental status, intracranial hemorrhage with potential for herniation, acute subarachnoid hemorrhage, meningitis, status epilepticus, severe traumatic brain injuries. Cardiac: acute myocardial infarction, cardiogenic shock, congestive heart failure, hypertensive emergencies, cardiac arrest, cardiac tamponade, complex arrhythmia, heart block. Respiratory: acute respiratory failure requiring ventilatory support, pulmonary embolism, massive hemoptysis. Gastro-intestinal: life-threatening gastro-intestinal bleeding, fulminant hepatic failure, chronic liver failure with grade III or IV encephalopathy, severe pancreatitis. Endocrine: diabetic ketoacidosis, thyroid storm or myxedema coma, severe hypercalcemia with altered mental status, hypo or hypernatremia with seizures or altered mental status, hypo or hyperkalemia with dysrhythmias or muscle weakness, hypophosphatemia with muscle weakness. Sepsis: sepsis or septic shock requiring hemodynamic or ventilatory support." },
  { q: "What are the three steps of the plan on admission to intensive care?",
    a: "Step 1 is establishing patient stabilization, through airway, breathing and circulation. Step 2 is a systematic organ review: history, medical and surgical, with clinical examination; laboratory investigation; and radiological investigation, which confirm the admitting diagnosis, give risk stratification by APACHE or SOFA score, and review other systems affected. Step 3 is the plan of care, which has a general plan and a specific plan." },
  { q: "What is checked for airway, breathing and circulation in step 1?",
    a: "In the intubated patient, check the tube position and set the initial ventilatory setting. In the non-intubated patient, check for a sign of airway obstruction and check the indication for intubation. For breathing, auscultation, oxygen saturation and blood gases. For circulation, blood pressure, capillary refill time, and ensure vascular access." },
  { q: "What does the general plan cover, letter by letter?",
    a: "Feeding and fluid, asking what food or diet the patient is receiving; Analgesia, is pain control adequate; Sedation, is sedation being minimized as possible; Thromboprophylaxis, is the patient receiving thromboprophylaxis; Head elevation, is the head bed elevated at least 30 degrees; Ulcer prophylaxis, does the patient require ulcer prophylaxis; Glycemic control, is the glycemic control adequate; Bowel care, any abdominal distension or paralytic ileus; Indwelling catheter, can we remove the central venous line or Foley catheter; De-escalate antibiotic, can the antibiotic be narrowed or stopped." },
  { q: "What are the five items of the specific plan?",
    a: "Define the reason for intensive care admission; define the goal for intensive care; revise the plan daily; communicate the plan with the family; and plan when to discharge the patient." },
  { q: "List the discharge criteria.",
    a: "One: the patient is not on any support or intervention, or unlikely to need them in the next 24 hours, that cannot be provided in the ward, which includes equipment and nurse staffing issues. Two: a low likelihood of deterioration in the next 24 hours, extended to 48 hours or more for long-stay patients and those with low systemic reserve. Three: supplemental inspired oxygen concentration below 50%. Four: hemodynamically stable, with any fluid losses at a rate manageable in the ward environment. Five: cardiac dysrhythmias are controlled. Six: the admission etiological factor is under control or not significant any more. Seven: patients in whom treatment has been withdrawn and who only need basic nursing care and drugs for comfort." },
  { q: "How long is the low likelihood of deterioration looked for, and when is it longer?",
    a: "For the next 24 hours, and for long-stay patients and those with low systemic reserve the duration should be extended to 48 hours or more." },
  { q: "Which score is used for risk stratification on admission, and what else does step 2 confirm?",
    a: "Risk stratification uses the APACHE or SOFA score. Step 2 also confirms the admitting diagnosis and reviews the other systems affected." },
  { q: "What does the head elevation item of the general plan ask?",
    a: "Is the head bed elevated at least 30 degrees." }
];

window.CH1S_MCQS = [
  { q: "At what Glasgow Coma Scale does a severe traumatic brain injury become an admission criterion?",
    o: ["Below 12", "Below 10", "Below 8", "Below 6"], a: 2,
    why: "Severe traumatic brain injuries with a Glasgow Coma Scale below 8 are an admission criterion in trauma patients." },
  { q: "A traumatic brain injury patient with a Glasgow Coma Scale above 9 who needs frequent monitoring for neurologic deterioration belongs where?",
    o: ["The intermediate care unit", "The general ward", "The intensive care unit", "The emergency department observation room"], a: 0,
    why: "That is the intermediate care criterion for acute traumatic brain injury; a Glasgow Coma Scale above 9 with frequent monitoring for signs of neurologic deterioration." },
  { q: "Which base deficit is an admission problem in trauma?",
    o: ["Above 2", "Above 5", "Above 8", "Above 12"], a: 1,
    why: "A base deficit above 5 is listed among the problems that bring a trauma patient into intensive care." },
  { q: "Which burn size is an admission criterion?",
    o: ["10% total body surface area", "15% total body surface area", "20% total body surface area, or facial burns", "40% total body surface area only"], a: 2,
    why: "A severe burn of 20% total body surface area, or facial burns, is an admission criterion." },
  { q: "Which isolated solid organ injury grades are an admission criterion?",
    o: ["Grade I and II", "Grade II and III", "Grade III and IV", "Any grade"], a: 2,
    why: "Isolated high grade solid organ injuries of grade III or IV are listed among the injuries." },
  { q: "Which patient is a perioperative admission criterion?",
    o: ["A patient who requires hemodynamic or ventilatory support", "Any patient after general anesthesia", "A patient with a single fever spike", "A patient who needs wound review"], a: 0,
    why: "The perioperative criteria are patients who require hemodynamic or ventilatory support, patients with comorbidities who need close monitoring, and preoperative optimization of patients with hemodynamic instability and or major fluid and electrolyte disturbance." },
  { q: "What is step 1 of the plan on admission?",
    o: ["Establish patient stabilization", "Systematic organ review", "The plan of care", "Family communication"], a: 0,
    why: "Step 1 is establishing patient stabilization through airway, breathing and circulation; step 2 is the systematic organ review and step 3 is the plan of care." },
  { q: "In the intubated patient, what is checked in step 1?",
    o: ["Tube position and the initial ventilatory setting", "The indication for intubation", "A sign of airway obstruction", "The cuff pressure only"], a: 0,
    why: "Check tube position and set the initial ventilatory setting in the intubated patient; in the non-intubated patient, check for a sign of airway obstruction and check the indication for intubation." },
  { q: "Which scores does the systematic organ review use for risk stratification?",
    o: ["APACHE or SOFA", "Glasgow Coma Scale or CURB-65", "Wells or Geneva", "Child-Pugh or MELD"], a: 0,
    why: "Risk stratification in step 2 uses the APACHE or SOFA score." },
  { q: "In the general plan, at what angle is the head of the bed elevated?",
    o: ["At least 15 degrees", "At least 30 degrees", "At least 45 degrees", "At least 60 degrees"], a: 1,
    why: "The head elevation item asks whether the head bed is elevated at least 30 degrees." },
  { q: "Which item belongs to the specific plan rather than the general plan?",
    o: ["Bowel care", "Thromboprophylaxis", "Communicate the plan with the family", "Ulcer prophylaxis"], a: 2,
    why: "The specific plan defines the reason for admission, the goal of care, revises the plan daily, communicates it with the family, and plans when to discharge the patient. Bowel care, thromboprophylaxis and ulcer prophylaxis are general plan items." },
  { q: "What inspired oxygen concentration allows discharge from intensive care?",
    o: ["Below 60%", "Below 50%", "Below 40%", "Below 30%"], a: 1,
    why: "A supplemental inspired oxygen concentration below 50% is a discharge criterion." },
  { q: "How long must the likelihood of deterioration be low before discharge, and when is it extended?",
    o: ["12 hours, extended to 24 hours in the elderly", "24 hours, extended to 48 hours or more for long-stay patients and low systemic reserve", "48 hours in every patient", "6 hours, extended to 12 hours after surgery"], a: 1,
    why: "Low likelihood of deterioration in the next 24 hours, and for long-stay patients and those with low systemic reserve the duration should be extended to 48 hours or more." },
  { q: "A patient whose treatment has been withdrawn and who needs only basic nursing care and comfort drugs meets which discharge criterion?",
    o: ["The seventh", "The first", "The fourth", "None, such a patient cannot be discharged"], a: 0,
    why: "It is the seventh discharge criterion: patients in whom treatment has been withdrawn and only need basic nursing care and drugs for comfort." }
];

window.CH1S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 34-year-old man is brought in after a road traffic crash. He has a head injury with a Glasgow Coma Scale of 10, a left rib fracture with a small pneumothorax, and a pelvic fracture without a retroperitoneal hematoma.",
    "His blood pressure is 118/70 mm Hg, his oxygen saturation is 96% on 4 litres, and he is not intubated.",
    "There is no ongoing bleeding and no vasopressor is running."
  ],
  steps: [
    { q: "Step 1. Where does he belong at this moment: the ward, the intermediate care unit, or the intensive care unit?",
      o: [
        {"t": "The intermediate care unit, because a Glasgow Coma Scale above 9 with frequent monitoring for neurologic deterioration is its criterion", "ok": true, "why": "Correct. The intermediate care criterion is an acute traumatic brain injury patient with a Glasgow Coma Scale above 9 who requires frequent monitoring for signs of neurologic deterioration, and his other injuries do not meet an intensive care criterion."},
        {"t": "The intensive care unit, because any head injury is admitted there", "why": "Wrong. The intensive care criterion for traumatic brain injury is a Glasgow Coma Scale below 8."},
        {"t": "The general ward, because he is hemodynamically stable", "why": "Wrong. Stability alone does not decide it; the need for frequent neurologic monitoring is what places him in intermediate care."},
        {"t": "The operating theatre", "why": "Wrong. There is no ongoing bleeding and no surgical emergency described."}
      ]},
    { q: "Step 2. Overnight his Glasgow Coma Scale falls to 7 and he needs intubation. What changes?",
      o: [
        {"t": "He now meets an intensive care criterion: a severe traumatic brain injury with a Glasgow Coma Scale below 8, and respiratory failure requiring mechanical ventilation", "ok": true, "why": "Correct. Both are listed admission criteria in trauma: severe traumatic brain injury with a Glasgow Coma Scale below 8, and respiratory failure requiring mechanical ventilation."},
        {"t": "Nothing changes, he stays in intermediate care", "why": "Wrong. Intermediate care is for a Glasgow Coma Scale above 9 with frequent monitoring."},
        {"t": "He only needs a repeat scan", "why": "Wrong. The drop and the intubation are admission criteria in their own right."},
        {"t": "He should be discharged to the ward after the scan", "why": "Wrong. He is deteriorating, not recovering."}
      ]},
    { q: "Step 3. He arrives in the intensive care. What is step 1 of the admission plan?",
      o: [
        {"t": "Establish patient stabilization: airway, breathing, circulation", "ok": true, "why": "Correct. Step 1 is establishing stabilization, checking the tube position and initial ventilatory setting in the intubated patient, auscultation, saturation and blood gases for breathing, and blood pressure, capillary refill and vascular access for circulation."},
        {"t": "Write the specific plan and speak to the family", "why": "Wrong. That is step 3, the plan of care."},
        {"t": "Calculate the APACHE score", "why": "Wrong. Risk stratification belongs to step 2, the systematic organ review."},
        {"t": "Order the ward transfer", "why": "Wrong. He has just been admitted."}
      ]},
    { q: "Step 4. What does step 2 of the plan add?",
      o: [
        {"t": "A systematic organ review: history and examination, laboratory and radiological investigation, confirm the diagnosis, risk stratify with APACHE or SOFA, and review other systems affected", "ok": true, "why": "Correct. That is the systematic organ review, and it confirms the admitting diagnosis and reviews the other systems affected."},
        {"t": "Sedation and analgesia only", "why": "Wrong. Those are general plan items in step 3."},
        {"t": "The discharge plan", "why": "Wrong. The discharge plan is part of the specific plan in step 3."},
        {"t": "The family conversation", "why": "Wrong. Communication with the family is a specific plan item."}
      ]},
    { q: "Step 5. On the daily review you use the general plan. Which question does it ask about his sedation?",
      o: [
        {"t": "Is the sedation being minimized as possible", "ok": true, "why": "Correct. The general plan asks for analgesia whether pain control is adequate, and for sedation whether it is being minimized as possible."},
        {"t": "Is the sedation deep enough for a coma", "why": "Wrong. The general plan asks whether sedation is minimized, not deepened."},
        {"t": "Is the sedation being stopped before extubation today", "why": "Wrong. That is not the question the plan asks."},
        {"t": "Is the sedation charted hourly", "why": "Wrong. Charting is not the item."}
      ]},
    { q: "Step 6. Which two general plan items ask whether something can be removed or stopped?",
      o: [
        {"t": "Indwelling catheter, asking whether the central line or Foley can be removed, and de-escalate antibiotic", "ok": true, "why": "Correct. The indwelling catheter item asks can we remove the central venous line or Foley catheter, and the de-escalate antibiotic item asks whether the antibiotic can be narrowed or stopped."},
        {"t": "Head elevation and ulcer prophylaxis", "why": "Wrong. Those concern positioning and stress ulcer prevention."},
        {"t": "Feeding and glycemic control", "why": "Wrong. Those concern nutrition and glucose."},
        {"t": "Bowel care and thromboprophylaxis", "why": "Wrong. Those concern the abdomen and clot prevention."}
      ]},
    { q: "Step 7. Six days later he is awake, breathing spontaneously on 40% oxygen, with a controlled rhythm and no vasopressor. Can he leave the intensive care?",
      o: [
        {"t": "Yes: he is off support that the ward cannot give, on oxygen below 50%, hemodynamically stable with a controlled rhythm, and the admission factor is under control", "ok": true, "why": "Correct. The discharge criteria are met: no support the ward cannot provide, low likelihood of deterioration in the next 24 hours, inspired oxygen below 50%, hemodynamic stability, controlled dysrhythmias, and the admission etiological factor under control."},
        {"t": "No, because the oxygen is still above 30%", "why": "Wrong. The criterion is below 50%, not 30%."},
        {"t": "No, because he was intubated", "why": "Wrong. Previous intubation is not a discharge criterion."},
        {"t": "Yes, as soon as the Glasgow Coma Scale is 15, whatever the oxygen and the rhythm", "why": "Wrong. All the discharge criteria are checked together, including the oxygen concentration and the rhythm."}
      ]}
  ]
};


/* Chapter 1 - the tables and figures on the chapter's pages, written out as text.
   Figure 1-1: Admission criteria. Figure 1-2: Plan upon admission to ICU. */
window.CH1S_TABLES = [
  { t: "Figure 1-1: Admission criteria",
    steps: [
      { h: "Organ dysfunction",
        items: [
          "Brain: acute stroke with altered mental status; intracranial hemorrhage with potential for herniation; acute subarachnoid hemorrhage; meningitis; status epilepticus; severe traumatic brain injuries",
          "Cardiovascular system: acute myocardial infarction; cardiogenic shock; congestive heart failure; hypertensive emergencies; cardiac arrest; cardiac tamponade; complex arrhythmia; heart block",
          "Respiratory system: acute respiratory failure requiring ventilatory support; pulmonary embolism; massive hemoptysis",
          "Gastro-intestinal system: life-threatening GIT bleeding; fulminant hepatic failure; chronic liver failure with grade III/IV encephalopathy; severe pancreatitis",
          "Endocrine: diabetic ketoacidosis; thyroid storm or myxedema coma; severe hypercalcemia with altered mental status; hypo or hypernatremia with seizures, altered mental status; hypo or hyperkalemia with disrhythmias or muscle weakness; hypophosphatemia with muscle weakness",
          "Sepsis: sepsis or septic shock requires hemodynamic or ventilatory support"
        ] },
      { h: "Trauma, injuries",
        items: [
          "Multisystem trauma",
          "Severe traumatic brain injury (GCS < 8)",
          "Cervical spinal cord injury",
          "Severe pulmonary contusion",
          "Facial or neck trauma with threatened airway",
          "Pelvic fracture with retroperitoneal hematoma",
          "Blunt cardiac trauma with hypotension",
          "Severe burn (20% TBSA)",
          "Solid organ injuries (grade III and IV)"
        ] },
      { h: "Trauma, problems",
        items: [
          "Respiratory failure requiring mechanical ventilation",
          "Ongoing shock",
          "Massive blood or fluid resuscitation",
          "Base deficit > 5",
          "Hypothermia",
          "Seizures",
          "Pregnancy"
        ] },
      { h: "Postoperative",
        items: [
          "Patients require hemodynamic support",
          "Patients require postoperative ventilatory support",
          "Patients need close monitoring"
        ] }
    ] },
  { t: "Figure 1-2: Plan upon admission to ICU",
    steps: [
      { h: "Step 1: stabilization",
        items: [
          "Airway, intubated: check tube position, set initial ventilatory setting",
          "Airway, non-intubated: check sign of airway obstruction, check indication for intubation",
          "Breathing: auscultation, oxygen saturation, blood gases",
          "Circulation: blood pressure, capillary refill time, ensure vascular access"
        ] },
      { h: "Step 2: systematic organ review",
        items: [
          "History, medical and surgical, with clinical examination",
          "Laboratory investigation",
          "Radiological investigation",
          "Together they confirm the admitting diagnosis, give risk stratification by APACHE or SOFA score, and review the other systems affected"
        ] },
      { h: "Step 3: plan of care, the general plan",
        items: [
          "Feeding and fluid: what feed or diet is the patient receiving",
          "Analgesia: is pain control adequate",
          "Sedation: is sedation being minimized as possible",
          "Thromboprophylaxis: is the patient receiving thromboprophylaxis",
          "Head elevation: is the head of the bed elevated at least 30 degrees",
          "Ulcer prophylaxis: does the patient require ulcer prophylaxis",
          "Glycemic control: is the glycemic control adequate",
          "Bowel care: any abdominal distension or paralytic ileus",
          "Indwelling catheter: can we remove the central venous line or Foley catheter",
          "De-escalate antibiotic: can the antibiotic be narrowed or stopped"
        ] },
      { h: "Step 3: plan of care, the specific plan",
        items: [
          "Define the reason for ICU admission",
          "Define the goal for ICU care",
          "Revise the plan daily",
          "Communicate the plan with the family",
          "Plan when to discharge the patient"
        ] }
    ] }
];
