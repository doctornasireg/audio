/* Chapter 65 - Stress ulcer prophylaxis protocol, built from the pages 151 to 153,
   including the flow chart. Definitions are the chapter's own sentences. */

window.CH65SUP_DEFS = [
  { term: "The goal of stress ulcer prophylaxis", page: "p151",
    text: "The goal of SUP is to prevent bleeding from gastric erosions" },
  { term: "Routine prophylaxis", page: "p152",
    text: "Routine prophylaxis for all patients is NOT recommended as the risk differs between patients" },
  { term: "Enteral feeding and the gastric mucosa", page: "p152",
    text: "There is increasing body of evidence about the protective role of enteral feeding on gastric mucosa" },
  { term: "Acute risk factors", page: "p152",
    text: "Start prophylaxis on patients with any of the acute risk factors below: Mechanical ventilation; Coagulopathy; Hypoperfusion state and organ dysfunction (septic, hemorrhagic, cardiogenic, shock); Severe head injury or spinal cord injury; Severe burn (>35%); High dose corticosteroids (>250 hydrocortisone /day or its equivalent)" },
  { term: "Potential risk factors", page: "p152",
    text: "Consider prophylaxis for patients who are not fed and have two potential risk factor below: Concomitant use of non-steroidal anti-inflammatory (NSAID) drugs; Concomitant use of corticosteroids; History of peptic ulcers, upper GIT disease; Mild/moderate brain or spinal cord injury" },
  { term: "Prophylaxis regimen", page: "p152",
    text: "Use IV ranitidine 50 mg q 8 hrs. Change to oral ranitidine 150 mg q12 hrs in patients who are enterally fed." },
  { term: "Ranitidine in renal failure", page: "p152",
    text: "In renal failure, reduce IV dose to 50 mg q 12 hrs or oral 150 mg q 24 hrs" },
  { term: "When PPIs are indicated", page: "p152",
    text: "Proton pump inhibitors (PPIs) are indicated in patients with proven ulcers and are already on PPI treatment. PPIs are not eliminated via the renal route and dose adjustment in renal impairment is not necessary." },
  { term: "PPI in active upper GI bleeding", page: "p153",
    text: "Give PPI as an infusion 8 mg/hrs over 48-72 hrs, following a loading dose of 80 mg as an adjunct to endoscopic or surgical management." },
  { term: "Discontinuation of SUP", page: "p153",
    text: "Prophylactic therapy may be discontinued once patient is tolerating full feeds and has no more risk factors." }
];

window.CH65SUP_RECALL = [
  { q: "What is the goal of stress ulcer prophylaxis?",
    a: "To prevent bleeding from gastric erosions." },
  { q: "Is routine prophylaxis for every ICU patient recommended?",
    a: "No. Routine prophylaxis for all patients is not recommended, because the risk differs between patients." },
  { q: "What does the chapter say about enteral feeding and the gastric mucosa?",
    a: "There is an increasing body of evidence about the protective role of enteral feeding on gastric mucosa." },
  { q: "Name the acute risk factors that make prophylaxis indicated.",
    a: "Mechanical ventilation, coagulopathy, hypoperfusion state and organ dysfunction whether septic, hemorrhagic, cardiogenic or shock, severe head injury or spinal cord injury, severe burn above 35%, and high dose corticosteroids above 250 hydrocortisone a day or its equivalent." },
  { q: "When do the potential risk factors count?",
    a: "In patients who are not fed and who have two of them." },
  { q: "What are the potential risk factors?",
    a: "Concomitant use of non-steroidal anti-inflammatory drugs, concomitant use of corticosteroids, a history of peptic ulcers or upper GIT disease, and mild to moderate brain or spinal cord injury." },
  { q: "What is the prophylaxis regimen?",
    a: "IV ranitidine 50 mg every 8 hours, changed to oral ranitidine 150 mg every 12 hours in patients who are enterally fed." },
  { q: "What changes in renal failure?",
    a: "The IV dose is reduced to 50 mg every 12 hours, or oral 150 mg every 24 hours." },
  { q: "Do PPIs need dose adjustment in renal impairment, and why?",
    a: "No. PPIs are not eliminated via the renal route, so dose adjustment in renal impairment is not necessary." },
  { q: "How is a PPI given in active upper GI bleeding?",
    a: "As an infusion of 8 mg an hour over 48 to 72 hours, after a loading dose of 80 mg, as an adjunct to endoscopic or surgical management." },
  { q: "How long do PPIs continue after a clinically significant bleed in the ICU?",
    a: "At least 2 weeks." },
  { q: "When is prophylaxis discontinued?",
    a: "Once the patient is tolerating full feeds and has no more risk factors." },
  { q: "Walk the flow chart from the first question to the last branch.",
    a: "Consider stress ulcer. If no risk factor is present, no prophylaxis is indicated and the patient is observed for development of risk factors. If a risk factor is present, ask whether there is any evidence of GI bleeding: yes goes to an intravenous proton pump inhibitor; no goes to the next question, whether the patient is on home PPI therapy: yes goes to an intravenous or oral PPI; no goes to oral or IV ranitidine." }
];

window.CH65SUP_MCQS = [
  { q: "The goal of stress ulcer prophylaxis is:",
    o: ["To prevent bleeding from gastric erosions", "To heal an existing peptic ulcer", "To eradicate Helicobacter pylori", "To prevent rebleeding after endoscopy"], a: 0,
    why: "That is the chapter's own sentence." },
  { q: "Routine prophylaxis for all ICU patients is:",
    o: ["Not recommended, because the risk differs between patients", "Recommended for every patient on mechanical ventilation", "Recommended only in surgical patients", "Recommended for the first 48 hours in everyone"], a: 0,
    why: "The chapter prints it as NOT recommended." },
  { q: "Which of these is an acute risk factor for stress ulcer bleeding?",
    o: ["Mechanical ventilation", "Concomitant use of an NSAID", "A history of upper GIT disease", "A mild brain injury"], a: 0,
    why: "The other three are potential risk factors, and they count only when the patient is not fed and has two of them." },
  { q: "A patient is not fed and has two potential risk factors. Prophylaxis is:",
    o: ["Considered", "Started on any single risk factor", "Not indicated at all", "Started only after a bleed"], a: 0,
    why: "That is the sentence that governs the potential risk factors." },
  { q: "A severe burn counts as an acute risk factor above:",
    o: ["35%", "20%", "50%", "15%"], a: 0,
    why: "The printed figure is above 35 per cent." },
  { q: "The prophylaxis regimen is:",
    o: ["IV ranitidine 50 mg every 8 hours, and oral ranitidine 150 mg every 12 hours once the patient is enterally fed", "IV ranitidine 150 mg every 8 hours", "Oral ranitidine 50 mg every 12 hours", "IV ranitidine 50 mg every 12 hours in everyone"], a: 0,
    why: "The enteral route changes both the form and the dose." },
  { q: "In renal failure the ranitidine dose becomes:",
    o: ["IV 50 mg every 12 hours or oral 150 mg every 24 hours", "IV 50 mg every 8 hours, unchanged", "IV 25 mg every 8 hours", "No prophylaxis at all"], a: 0,
    why: "That is the printed reduction." },
  { q: "Which statement about PPIs in renal impairment is correct?",
    o: ["They are not eliminated via the renal route, so no dose adjustment is necessary", "The dose is halved", "They are contraindicated", "They are given every 48 hours"], a: 0,
    why: "The chapter prints the reason together with the rule." },
  { q: "A patient in the ICU develops active upper GI bleeding. The PPI is given as:",
    o: ["A loading dose of 80 mg, then an infusion of 8 mg an hour for 48 to 72 hours", "40 mg once daily by mouth", "80 mg once and then nothing", "An infusion of 8 mg an hour with no loading dose"], a: 0,
    why: "The loading dose comes first, and the infusion is an adjunct to endoscopic or surgical management." },
  { q: "After a clinically significant bleed in the ICU, PPIs continue for at least:",
    o: ["2 weeks", "3 days", "4 weeks", "24 hours"], a: 0,
    why: "The printed minimum is 2 weeks." },
  { q: "Prophylactic therapy is discontinued when:",
    o: ["The patient is tolerating full feeds and has no more risk factors", "The patient has been in the ICU for 7 days", "The nasogastric tube is removed", "The patient leaves the ICU"], a: 0,
    why: "Both conditions are printed together." },
  { q: "In the flow chart, a patient with no risk factor at all goes to:",
    o: ["No prophylaxis indicated, and observation for development of risk factors", "Intravenous PPI", "Oral ranitidine", "Endoscopy"], a: 0,
    why: "That is the first no branch of the figure." },
  { q: "In the flow chart, a patient with a risk factor and evidence of GI bleeding is started on:",
    o: ["Intravenous proton pump inhibitor", "Oral ranitidine", "No prophylaxis", "Observation only"], a: 0,
    why: "Bleeding moves the patient to the intravenous PPI box, not to ranitidine." },
  { q: "In the flow chart, a patient with a risk factor, no bleeding and home PPI therapy is started on:",
    o: ["Intravenous or oral PPI", "Oral ranitidine only", "No prophylaxis", "An H2 blocker twice daily"], a: 0,
    why: "The home PPI branch keeps the same drug class." },
  { q: "Which statement about enteral feeding is printed in the chapter?",
    o: ["There is increasing evidence about its protective role on the gastric mucosa", "It is contraindicated in every ventilated patient", "It replaces prophylaxis in all patients", "It must start after 7 days"], a: 0,
    why: "That is the third general rule, word for word." }
];

window.CH65SUP_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 58 year old man is admitted to the ICU after a road traffic crash. He is intubated and ventilated, he has a severe head injury, and his burns cover 40 per cent of his body surface. He is not fed yet. He was on no treatment at home."
  ],
  steps: [
    { q: "Step 1. Does he need stress ulcer prophylaxis?",
      o: [
        {"t": "Yes, he has more than one acute risk factor", "ok": true, "why": "Correct. Mechanical ventilation, a severe head injury and a burn above 35 per cent are all acute risk factors, and any one of them is enough."},
        {"t": "No, because he is not fed yet", "why": "Wrong. Not being fed only matters for the potential risk factors."},
        {"t": "Only after a bleed", "why": "Wrong. The protocol starts before bleeding, and bleeding is a later branch of the figure."},
        {"t": "Only if he has a history of ulcer", "why": "Wrong. A history of ulcer is a potential risk factor, and he already has acute ones."}
      ]},
    { q: "Step 2. What do you start?",
      o: [
        {"t": "IV ranitidine 50 mg every 8 hours", "ok": true, "why": "Correct. He is not enterally fed, so the intravenous regimen is the printed one."},
        {"t": "Oral ranitidine 150 mg every 12 hours", "why": "Wrong. That is the enterally fed patient's dose."},
        {"t": "Oral PPI once daily", "why": "Wrong. The oral PPI belongs to the patient already on home PPI therapy."},
        {"t": "Nothing until he is fed", "why": "Wrong. Prophylaxis starts on the risk factors, not on feeding."}
      ]},
    { q: "Step 3. He develops acute kidney injury with renal failure. What changes?",
      o: [
        {"t": "IV ranitidine 50 mg every 12 hours", "ok": true, "why": "Correct. In renal failure the printed reduction is 50 mg every 12 hours, or oral 150 mg every 24 hours."},
        {"t": "Nothing changes, he stays on 50 mg every 8 hours", "why": "Wrong. The interval is extended in renal failure."},
        {"t": "Stop prophylaxis completely", "why": "Wrong. The dose is adjusted, not stopped."},
        {"t": "Switch to oral 150 mg every 12 hours", "why": "Wrong. That is the enterally fed dose, and he is still not fed."}
      ]},
    { q: "Step 4. On day 3 he has a large haematemesis and his haemoglobin drops. What is the treatment now?",
      o: [
        {"t": "A PPI loading dose of 80 mg then an infusion of 8 mg an hour for 48 to 72 hours, with endoscopy", "ok": true, "why": "Correct. This is active upper GI bleeding, where PPIs remain the mainstay and the infusion is an adjunct to endoscopic or surgical management."},
        {"t": "Continue ranitidine alone", "why": "Wrong. Active bleeding is treated with a PPI."},
        {"t": "Stop all acid suppression", "why": "Wrong. The PPI is the mainstay at this point."},
        {"t": "An oral PPI once daily", "why": "Wrong. Active bleeding calls for the intravenous loading dose and infusion."}
      ]},
    { q: "Step 5. The bleeding is controlled, endoscopy is done, and two weeks later he is tolerating full feeds with no risk factors left. What now?",
      o: [
        {"t": "Stop the prophylactic therapy", "ok": true, "why": "Correct. Prophylaxis is discontinued once the patient tolerates full feeds and has no more risk factors."},
        {"t": "Continue it until discharge", "why": "Wrong. Both printed conditions are met, so it stops."},
        {"t": "Continue it for 4 to 8 weeks", "why": "Wrong. The 4 to 8 week oral course belongs to a treated bleeding ulcer, not to prophylaxis."},
        {"t": "Change to oral ranitidine indefinitely", "why": "Wrong. There is no indefinite prophylaxis in the protocol."}
      ]}
  ]
};

/* Chapters that point to the stress ulcer prophylaxis chapter. Display only: it adds a line on
   the chapter page and changes no printed sentence or number in any chapter. */
window.CH_RELATED = { 20: 65, 45: 65, 52: 65, 59: 65 };
