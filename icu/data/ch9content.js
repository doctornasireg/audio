/* Chapter 9 - Anaphylactic shock, built from the book pages 86 to 88 (printed page numbers).
   The definition and Table 9-1 criteria are on page 86; Figure 9-1 is on page 87; page 88 is the reference list. */

window.CH9_DEFS = [
  { term: "When anaphylaxis is highly likely", page: "p86",
    text: "Anaphylaxis is highly likely when any one of the following three criteria is fulfilled" },
  { term: "First criterion", page: "p86",
    text: "Acute onset of an illness (minutes to several hours) with involvement of the skin, mucosal tissue, or both (e.g., generalized urticaria, itching or flushing, swollen lips/tongue/uvula) and at least one of the following: a) Respiratory compromise (e.g., dyspnea, wheeze/bronchospasm, stridor, reduced PEF, hypoxemia) b) Reduced blood pressure or associated symptoms of end-organ dysfunction (e.g. hypotonia, collapse, syncope, incontinence)" },
  { term: "Second criterion", page: "p86",
    text: "Two or more of the following that occur rapidly after exposure to a likely allergen for that patient (minutes to several hours): a) Involvement of the skin-mucosal tissue (e.g., generalized urticaria, itch/flush, swollen lips/tongue/uvula) b) Respiratory compromise (e.g., dyspnea, wheeze/bronchospasm, stridor, reduced PEF, hypoxemia) c) Reduced blood pressure or associated symptoms (e.g., hypotonia collapse, syncope, incontinence) d) Persistent gastrointestinal symptoms (e.g., crampy abdominal pain, vomiting)" },
  { term: "Third criterion", page: "p86",
    text: "Reduced blood pressure after exposure to known allergen for that patient (minutes to several hours) a) Infants and children: low systolic blood pressure (age-specific) or >30% decrease in systolic blood pressure b) Adults: systolic blood pressure of <90 mm Hg or >30% decrease from that person's baseline" }
];

window.CH9_RECALL = [
  { q: "What is the first criterion for a highly likely anaphylaxis?",
    a: "Acute onset of an illness, minutes to several hours, with involvement of the skin, mucosal tissue, or both, such as generalized urticaria, itching or flushing, or swollen lips, tongue or uvula, and at least one of respiratory compromise or reduced blood pressure with symptoms of end-organ dysfunction." },
  { q: "What counts as respiratory compromise in the criteria?",
    a: "Dyspnea, wheeze or bronchospasm, stridor, reduced PEF, and hypoxemia." },
  { q: "What counts as reduced blood pressure with end-organ dysfunction in the first criterion?",
    a: "Hypotonia, collapse, syncope and incontinence." },
  { q: "What is the second criterion?",
    a: "Two or more of the following that occur rapidly after exposure to a likely allergen for that patient, minutes to several hours: involvement of the skin-mucosal tissue, respiratory compromise, reduced blood pressure or associated symptoms, and persistent gastrointestinal symptoms such as crampy abdominal pain or vomiting." },
  { q: "What is the third criterion, and how does it differ between children and adults?",
    a: "Reduced blood pressure after exposure to a known allergen for that patient, minutes to several hours. In infants and children, a low systolic blood pressure for age, or more than 30% decrease in systolic pressure. In adults, a systolic blood pressure below 90 mm Hg or more than 30% decrease from that person's baseline." },
  { q: "What are the first steps of the management algorithm, in order?",
    a: "Recognize the anaphylactic reaction, then airway, breathing, circulation, disability and exposure, then the diagnosis, which looks for acute onset of illness, life-threatening airway or breathing or circulation problems, and usually skin changes. Then call for help, lie the patient flat and raise the patient's legs, then give adrenaline." },
  { q: "What is done when skills and equipment are available?",
    a: "Establish the airway, give high flow oxygen, give an IV fluid challenge, give chlorphenamine and give hydrocortisone, while monitoring with pulse oximetry, ECG and blood pressure." },
  { q: "What are the life-threatening problems listed for airway, breathing and circulation?",
    a: "Airway: swelling, hoarseness, stridor. Breathing: rapid breathing, wheeze, fatigue, cyanosis, SpO2 below 92%, confusion. Circulation: pale, clammy, low blood pressure, faintness, drowsy or coma." },
  { q: "What are the intramuscular adrenaline doses?",
    a: "Adrenaline 1:1000, given intramuscularly and repeated after 5 minutes if no better. Adult 500 micrograms, child more than 12 years 500 micrograms, child 6 to 12 years 300 micrograms, child less than 6 years 150 micrograms. Intravenous adrenaline is given only by experienced specialists, titrated at 50 micrograms in adults and 1 microgram/kg in children." },
  { q: "What are the fluid challenge and the chlorphenamine and hydrocortisone doses?",
    a: "IV fluid challenge: adult 500 to 1000 mL, child crystalloid 20 mL/kg, and stop IV colloid if this might be the cause of anaphylaxis. Chlorphenamine IM or slow IV: adult or child more than 12 years 10 mg, 6 to 12 years 5 mg, 6 months to 6 years 2.5 mg, less than 6 months 250 micrograms/kg. Hydrocortisone IM or slow IV: adult or child more than 12 years 200 mg, 6 to 12 years 100 mg, 6 months to 6 years 50 mg, less than 6 months 25 mg." },
  { q: "Why does the algorithm give adrenaline before the airway, oxygen and fluids?",
    a: "The algorithm calls for help, lies the patient flat and raises the legs, then gives adrenaline, and only when skills and equipment are available does it establish the airway, give high flow oxygen, the fluid challenge, chlorphenamine and hydrocortisone." },
  { q: "What does the algorithm ask you to monitor, and what does it do about colloid?",
    a: "Pulse oximetry, ECG and blood pressure. It stops IV colloid if colloid might be the cause of the anaphylaxis." }
];

window.CH9_MCQS = [
  { q: "How many criteria can make anaphylaxis highly likely?",
    o: ["One of three", "Two of four", "Three of five", "Any two of the table"], a: 0,
    why: "Anaphylaxis is highly likely when any one of the three criteria in Table 18 is fulfilled." },
  { q: "Which combination fulfils the first criterion?",
    o: ["Skin involvement alone", "Skin or mucosal involvement plus respiratory compromise or reduced blood pressure with end-organ dysfunction", "Two gastrointestinal symptoms alone", "Reduced blood pressure alone after any exposure"], a: 1,
    why: "The first criterion needs acute onset with skin, mucosal or both, and at least one of respiratory compromise or reduced blood pressure with end-organ dysfunction." },
  { q: "A patient has generalized urticaria and vomiting after a wasp sting. Which criterion applies?",
    o: ["The first, because of the skin", "The second, because two or more features occurred after a likely allergen", "The third, because blood pressure was not measured", "None, because there is no respiratory compromise"], a: 1,
    why: "Two or more features, here skin-mucosal involvement and persistent gastrointestinal symptoms, occurring rapidly after exposure to a likely allergen, fulfil the second criterion." },
  { q: "In adults, which blood pressure fulfils the third criterion?",
    o: ["Systolic below 100 mmHg", "Systolic below 90 mmHg or more than 30% below baseline", "Mean pressure below 65 mmHg", "A drop of 10% from baseline"], a: 1,
    why: "In adults the third criterion is a systolic blood pressure below 90 mm Hg or more than 30% decrease from that person's baseline." },
  { q: "What comes immediately after the diagnosis in the algorithm?",
    o: ["IV fluid challenge", "Call for help, lie the patient flat, raise the legs", "Chlorphenamine", "Intubation"], a: 1,
    why: "After the diagnosis the algorithm calls for help, lies the patient flat and raises the patient's legs, and then gives adrenaline." },
  { q: "What is the adult intramuscular adrenaline dose and when is it repeated?",
    o: ["500 micrograms of 1:1000, repeated after 5 minutes if no better", "1 mg of 1:10000, repeated after 10 minutes", "50 micrograms titrated intravenously", "300 micrograms, repeated after 15 minutes"], a: 0,
    why: "Adult dose is 500 micrograms IM of 1:1000 adrenaline, repeated after 5 minutes if no better. 50 micrograms titrated is the specialist intravenous dose." },
  { q: "What is the adrenaline dose for a child under 6 years?",
    o: ["500 micrograms", "300 micrograms", "150 micrograms", "50 micrograms"], a: 2,
    why: "Child less than 6 years takes 150 micrograms IM, which is 0.15 mL of 1:1000." },
  { q: "Who may give intravenous adrenaline?",
    o: ["Any nurse with a doctor's order", "Only experienced specialists, titrated at 50 micrograms in adults and 1 microgram/kg in children", "Anyone, at 500 micrograms", "Only the patient's own physician"], a: 1,
    why: "The algorithm says intravenous adrenaline is given only by experienced specialists, titrated at 50 micrograms in adults and 1 microgram/kg in children." },
  { q: "What is the IV fluid challenge for a child?",
    o: ["500 to 1000 mL crystalloid", "20 mL/kg crystalloid", "10 mL/kg colloid", "250 mL colloid"], a: 1,
    why: "Adult 500 to 1000 mL, child crystalloid 20 mL/kg, and IV colloid is stopped if it might be the cause of the anaphylaxis." },
  { q: "What is the hydrocortisone dose for an adult?",
    o: ["100 mg", "200 mg", "50 mg", "25 mg"], a: 1,
    why: "Hydrocortisone IM or slow IV is 200 mg for an adult or a child more than 12 years, halving down the age groups to 25 mg under 6 months." },
  { q: "Which finding is listed under circulation among the life-threatening problems?",
    o: ["Stridor", "Cyanosis", "Pale, clammy, low blood pressure, faintness, drowsy or coma", "SpO2 below 92%"], a: 2,
    why: "Circulation lists pale, clammy, low blood pressure, faintness and drowsy or coma. Stridor is airway, cyanosis and SpO2 below 92% are breathing." },
  { q: "What monitoring does the algorithm ask for?",
    o: ["Pulse oximetry, ECG and blood pressure", "Arterial line and central line", "Capnography alone", "Cardiac output monitoring"], a: 0,
    why: "The monitoring box lists pulse oximetry, ECG and blood pressure." }
];

window.CH9_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 34-year-old woman becomes acutely unwell two minutes after an intravenous antibiotic is started.",
    "She has generalized urticaria, swollen lips, a hoarse voice and stridor, a systolic pressure of 78 mmHg, and she is drowsy.",
    "She has no history of asthma and no known allergy."
  ],
  steps: [
    { q: "Step 1. Does this fulfil a criterion for a highly likely anaphylaxis?",
      o: [
        {"t": "Yes, the first criterion: acute onset with skin and mucosal involvement plus respiratory compromise and reduced blood pressure", "ok": true, "why": "Correct. Acute onset with skin and mucosal involvement, together with respiratory compromise and reduced blood pressure with end-organ symptoms, fulfils the first criterion."},
        {"t": "No, because there is no known allergen", "why": "Wrong. The first criterion does not need a known allergen; the third does."},
        {"t": "Yes, but only the second criterion", "why": "Wrong. The second criterion needs two or more features after a likely allergen; here the first criterion is already fulfilled."},
        {"t": "No, because the blood pressure is not below 90 mmHg", "why": "Wrong. Her systolic pressure is 78 mmHg, and the first criterion needs reduced blood pressure with end-organ dysfunction, which she has."}
      ]},
    { q: "Step 2. What are your first three actions?",
      o: [
        {"t": "Call for help, lie her flat, raise her legs, then give intramuscular adrenaline", "ok": true, "why": "Correct. After the diagnosis the algorithm calls for help, lies the patient flat, raises the legs, then gives adrenaline."},
        {"t": "Give chlorphenamine and hydrocortisone first", "why": "Wrong. Those come after adrenaline, with the airway, oxygen and the fluid challenge."},
        {"t": "Sit her up and give oxygen first", "why": "Wrong. The algorithm lies the patient flat with the legs raised, and adrenaline comes before oxygen in the sequence."},
        {"t": "Wait for the allergy team before any drug", "why": "Wrong. Adrenaline is the immediate step, and help is called at the same time."}
      ]},
    { q: "Step 3. Which adrenaline dose do you give, and how?",
      o: [
        {"t": "500 micrograms of 1:1000 intramuscularly, repeated after 5 minutes if no better", "ok": true, "why": "Correct. The adult dose is 500 micrograms IM of 1:1000 adrenaline, repeated after 5 minutes if no better."},
        {"t": "50 micrograms intravenously titrated", "why": "Wrong. Intravenous adrenaline is given only by experienced specialists."},
        {"t": "1 mg of 1:1000 intramuscularly", "why": "Wrong. That is not the dose in the algorithm for an adult."},
        {"t": "150 micrograms intramuscularly", "why": "Wrong. That is the dose for a child under 6 years."}
      ]},
    { q: "Step 4. Skills and equipment are now available. What do you add?",
      o: [
        {"t": "Establish the airway, high flow oxygen, an IV fluid challenge of 500 to 1000 mL, chlorphenamine 10 mg and hydrocortisone 200 mg, with pulse oximetry, ECG and blood pressure", "ok": true, "why": "Correct. That is exactly the box for when skills and equipment are available, with the adult doses from the footnotes."},
        {"t": "Only oxygen and observation", "why": "Wrong. The algorithm adds the airway, oxygen, fluids, chlorphenamine and hydrocortisone, with monitoring."},
        {"t": "Colloid 20 mL/kg", "why": "Wrong. Colloid is stopped if it might be the cause, and the child dose of crystalloid is 20 mL/kg."},
        {"t": "Hydrocortisone 25 mg", "why": "Wrong. 25 mg is the dose for a child under 6 months; an adult takes 200 mg."}
      ]},
    { q: "Step 5. Her airway swelling worsens and she cannot phonate. What does the algorithm call this, and what does it demand?",
      o: [
        {"t": "An airway life-threatening problem, swelling and hoarseness and stridor, so the airway is established", "ok": true, "why": "Correct. Airway problems are swelling, hoarseness and stridor, and establishing the airway is the first item in the skills-and-equipment box."},
        {"t": "A breathing problem, so only oxygen is needed", "why": "Wrong. Stridor and hoarseness are listed under airway, not breathing."},
        {"t": "A circulation problem, so more fluid is needed", "why": "Wrong. Circulation is pale, clammy, low pressure, faintness, drowsy or coma."},
        {"t": "Nothing new, because adrenaline covers it", "why": "Wrong. Adrenaline is given, and the airway is still established when skills and equipment allow."}
      ]},
    { q: "Step 6. Ten minutes later she is still hypotensive after the first adrenaline dose. What is next?",
      o: [
        {"t": "Repeat the intramuscular adrenaline after 5 minutes, as the algorithm allows", "ok": true, "why": "Correct. The intramuscular dose is repeated after 5 minutes if no better, and the fluid challenge and vasopressor support continue while the cause is treated."},
        {"t": "Wait 30 minutes before any further dose", "why": "Wrong. The algorithm repeats after 5 minutes if no better."},
        {"t": "Give intravenous adrenaline yourself at 500 micrograms", "why": "Wrong. Intravenous adrenaline is for experienced specialists, titrated at 50 micrograms in adults."},
        {"t": "Stop the antibiotic and observe", "why": "Wrong. Stopping the trigger matters, but observation alone is not the response to persistent hypotension."}
      ]}
  ]
};

/* Additions read from printed page 89: the A-a gradient and the P/F ratio. */
window.CH9_RECALL.push(
  { q: "How is the A-a gradient calculated, and what is the expected value?",
    a: "Measure arterial oxygenation from the blood gases and the partial pressure of oxygen in the alveoli with the alveolar gas equation, PAO2 = FiO2 (Patm minus PH2O) minus PaCO2 divided by R, with Patm 760 mmHg, PH2O 47 mmHg and R 0.8. The A-a gradient is PAO2 minus PaO2, and the expected gradient is age divided by 4, plus 4, plus 7 mmHg per 10% rise of FiO2 above 21%." },
  { q: "When is the A-a gradient elevated, and when is it normal?",
    a: "It is elevated in V/Q mismatch, diffusion limitation and shunt. It is normal in hypoventilation and low FiO2." },
  { q: "What is the P/F ratio, what is its normal range, and what can it not do?",
    a: "It is the ratio of PaO2 to FiO2, and a normal P/F is 400 to 500. On its own it cannot distinguish hypoxemia due to alveolar hypoventilation with a high PaCO2 from other causes such as V/Q mismatch and shunt." }
);
window.CH9_MCQS.push(
  { q: "What is a normal P/F ratio?",
    o: ["400 to 500", "200 to 300", "300 to 400", "Above 500"],
    a: 0,
    why: "The chapter gives a normal P/F ratio of 400 to 500." },
  { q: "An elevated A-a gradient points to which of the following?",
    o: ["V/Q mismatch, diffusion limitation and shunt", "Hypoventilation and low FiO2", "A raised PaCO2 alone", "A normal chest radiograph"],
    a: 0,
    why: "The gradient is elevated in V/Q mismatch, diffusion limitation and shunt, and normal in hypoventilation and low FiO2." },
  { q: "The P/F ratio on its own cannot separate hypoxemia from alveolar hypoventilation from which other causes?",
    o: ["V/Q mismatch and shunt", "Low FiO2", "Reduced respiratory quotient", "A raised alveolar water vapour pressure"],
    a: 0,
    why: "The chapter states that the P/F ratio alone cannot distinguish hypoxemia due to alveolar hypoventilation from other causes such as V/Q mismatch and shunt." }
);
