/* Chapter 5 - Hospital acquired and ventilator associated pneumonia, chapter 26 of the 3rd edition,
   pages 234 to 239. Everything here is printed in the 3rd edition; nothing is merged from the older
   edition, so nothing in this chapter carries a star. Definitions are the book's own sentences,
   word for word, with the page they come from. */

window.CH5_DEFS = [
  { term: "Hospital-acquired (nosocomial) pneumonia (HAP)", page: "p234",
    text: "Hospital-acquired (or nosocomial) pneumonia (HAP) is pneumonia that occurs 48 hours or more after admission and did not appear to be incubating at the time of admission" },
  { term: "Ventilator-associated pneumonia (VAP)", page: "p234",
    text: "Ventilator-associated pneumonia (VAP) is a type of HAP that develops more than 48 to 72 hours after endotracheal intubation" },
  { term: "Ventilated hospital-acquired pneumonia (vHAP)", page: "p234",
    text: "Ventilated hospital-acquired pneumonia (vHAP) is a subset of patient with HAP that required endotracheal intubation" },
  { term: "How the diagnosis is made", page: "p234",
    text: "Diagnosis of HAP or VAP depends entirely on clinical criteria and radiological criteria" },
  { term: "De-escalation", page: "p237",
    text: "De-escalation refers to changing an empiric broad-spectrum antibiotic regimen to a narrower antibiotic regimen" },
  { term: "Ventilator associated tracheobronchitis (VAT)", page: "p237",
    text: "VAT is defined as fever with no other recognizable cause, with new or increased sputum production, Positive endotracheal culture (>10\u2076 CFU/ml) yielding a new bacteria, and NO radiographic evidence of nosocomial pneumonia" }
];

window.CH5_RECALL = [
  { q: "What is hospital-acquired pneumonia, and when does it start?", a: "Hospital-acquired, or nosocomial, pneumonia is pneumonia that occurs 48 hours or more after admission and did not appear to be incubating at the time of admission." },
  { q: "What is ventilator-associated pneumonia?", a: "A type of HAP that develops more than 48 to 72 hours after endotracheal intubation." },
  { q: "What is ventilated hospital-acquired pneumonia?", a: "The subset of patients with HAP who required endotracheal intubation." },
  { q: "Which five clinical criteria are used to diagnose HAP or VAP?", a: "Fever of 38.3 C or more, purulent or modified sputum, leukocytosis of 12,000/mm3 or more or leukopenia of 4,000/mm3 or less, a decline in oxygenation or an increased oxygen requirement, and focal abnormal lung auscultation." },
  { q: "What are the radiological criteria, and what do you do if the chest X-ray is inconclusive?", a: "A new or worsening infiltrate on chest X-ray confirms the radiological diagnosis. If the chest X-ray is inconclusive, obtain CT chest or chest ultrasound." },
  { q: "Which three ultrasound features of pneumonia does the chapter describe?", a: "The shred sign, an irregular line between consolidated and aerated lung; the air bronchogram, multiple hyperechoic densities; and lung hepatization, solid consolidated lung." },
  { q: "Which laboratory investigations are listed?", a: "Gram stain, sputum culture and blood culture, and consider bronchoscopy." },
  { q: "Which six findings put the patient at risk of a gram-negative multidrug resistant organism?", a: "Prior antibiotic use in the last 90 days, more than 5 days hospital stay prior to VAP, previous colonization with MDR, local ecology with more than 25% of MDR pathogens, ARDS before VAP, and renal replacement therapy before VAP." },
  { q: "Which three findings put the patient at risk of MRSA?", a: "Previous antibiotic use in the last 90 days, a prevalence of MRSA among S. aureus isolates that is not known or is more than 20%, and prior detection of MRSA by culture or non-culture screening." },
  { q: "Which two findings raise the risk of mortality?", a: "Septic shock, and ventilated HAP." },
  { q: "Which measures does the chapter recommend for prevention of VAP?", a: "Use non-invasive positive pressure ventilation in selected populations, interrupt sedation daily, assess readiness to extubate daily, perform daily spontaneous breathing trials, elevate the head of the bed to 30 to 45 degrees, and regular oral care with chlorhexidine, which is controversial. Closed or in-line endotracheal suctioning is not recommended." },
  { q: "What decides when antibiotic therapy is started, and what has no role?", a: "Initiation depends on the clinical criteria diagnosis. There is no role for CRP, procalcitonin, or the clinical pulmonary infection score." },
  { q: "What is given when there is no risk factor for MDR?", a: "Monotherapy with ertapenem, moxifloxacin, levofloxacin, or a beta-lactam cephalosporin." },
  { q: "What is given when there is a risk factor for MDR but no risk of mortality?", a: "A single broad-spectrum agent active against more than 90% of the likely gram-negative pathogens, with MRSA coverage if more than 25% of S. aureus isolates are MRSA." },
  { q: "What is given when there is a risk factor for MDR and a high risk of mortality such as septic shock?", a: "A dual antipseudomonal regimen, including cover for Acinetobacter species and ESBL-producing Enterobacteriaceae if they are prevalent in the antibiogram, with MRSA coverage if more than 25% of S. aureus isolates are MRSA." },
  { q: "What is de-escalation, and when is it recommended?", a: "Changing an empirical broad-spectrum antibiotic regimen to a narrower one. It is recommended after 72 hours." },
  { q: "How is MRSA treated, and when is combination therapy used against Pseudomonas?", a: "MRSA is treated with vancomycin or linezolid. For HAP or VAP caused by Pseudomonas, combination therapy with two antibiotics is recommended only if the patient has septic shock or a high probability of death." },
  { q: "When can inhaled antibiotics be used?", a: "Both inhaled and systemic antibiotics, rather than systemic antibiotics alone, can be used when the gram-negative bacilli are susceptible only to aminoglycosides or polymyxins such as colistin or polymyxin B." },
  { q: "How long is the course of therapy?", a: "7 to 10 days for a patient with low risk of MDR, and 10 to 14 days for a patient with high risk of MDR." },
  { q: "What is ventilator associated tracheobronchitis, and how is it treated?", a: "VAT is fever with no other recognizable cause, with new or increased sputum production, a positive endotracheal culture above 10\u2076 CFU/ml yielding a new bacteria, and no radiographic evidence of nosocomial pneumonia. It is an intermediate process between colonization and pneumonia, and initiation of antibiotics is controversial, but a short course may decrease the incidence of VAP." }
];

window.CH5_MCQS = [
  { q: "A patient develops pneumonia 60 hours after endotracheal intubation. What is this called?",
    o: ["Ventilator-associated pneumonia", "Hospital-acquired pneumonia only", "Ventilated hospital-acquired pneumonia without pneumonia", "Community acquired pneumonia"], a: 0,
    why: "VAP is a type of HAP that develops more than 48 to 72 hours after endotracheal intubation." },
  { q: "Which of these is a clinical criterion for the diagnosis of HAP or VAP?",
    o: ["A CRP above 100", "Fever of 38.3 C or more", "A procalcitonin above 2", "A clinical pulmonary infection score above 6"], a: 1,
    why: "The clinical criteria are fever 38.3 C or more, purulent or modified sputum, leukocytosis or leukopenia, a decline in oxygenation, and focal abnormal auscultation. The chapter states there is no role for CRP, procalcitonin or the CPIS in deciding to start therapy." },
  { q: "The chest X-ray is inconclusive in a patient you suspect has VAP. What does the chapter advise?",
    o: ["Repeat the chest X-ray in 7 days", "Start antibiotics without any imaging", "Obtain CT chest or chest ultrasound", "Do a bronchoscopy and ignore imaging"], a: 2,
    why: "If the chest X-ray is inconclusive, obtain CT chest or chest ultrasound." },
  { q: "Which ultrasound sign is described as the irregular line between consolidated and aerated lung?",
    o: ["The air bronchogram", "Lung hepatization", "The B-line profile", "The shred sign"], a: 3,
    why: "The irregular junction between consolidated and aerated lung is known as the shred sign. The air bronchogram is multiple hyperechoic densities, and hepatization is solid consolidated lung." },
  { q: "Which finding is a risk factor for a gram-negative MDR organism in HAP or VAP?",
    o: ["More than 5 days hospital stay prior to VAP", "A rash on admission", "A positive blood culture for S. aureus", "Age above 65 years"], a: 0,
    why: "The gram-negative MDR list is prior antibiotic use in the last 90 days, more than 5 days hospital stay prior to VAP, previous colonization with MDR, local ecology with more than 25% MDR pathogens, ARDS before VAP, and renal replacement therapy before VAP." },
  { q: "When is MRSA coverage added in the empirical regimen according to the chapter text?",
    o: ["For every patient with HAP", "When more than 25% of S. aureus isolates are MRSA", "Only when the blood culture grows MRSA", "When the patient has had ARDS"], a: 1,
    why: "In the MDR risk situations the chapter adds MRSA coverage if more than 25% of S. aureus isolates are MRSA. Figure 26-3 uses the unit figures of more than 10 to 20% of S. aureus isolates being methicillin resistant, or an unknown prevalence." },
  { q: "A patient has a risk factor for MDR and septic shock. Which regimen does the chapter give?",
    o: ["Monotherapy with ertapenem", "A single broad-spectrum agent active against more than 90% of gram-negative pathogens", "A dual antipseudomonal regimen, with Acinetobacter and ESBL cover if prevalent in the antibiogram", "Vancomycin alone"], a: 2,
    why: "With an MDR risk factor and a high risk of mortality such as septic shock, the chapter gives a dual antipseudomonal regimen, including Acinetobacter species and ESBL-producing Enterobacteriaceae cover if prevalent, plus MRSA coverage if more than 25% of S. aureus isolates are MRSA." },
  { q: "For HAP or VAP caused by Pseudomonas, when is combination therapy with two antibiotics recommended?",
    o: ["For every patient with a positive culture", "Only if the patient is not ventilated", "Whenever the patient has a fever", "Only if the patient has septic shock or a high probability of death"], a: 3,
    why: "The chapter recommends combination therapy with two antibiotics for Pseudomonas only if the patient has septic shock or a high probability of death." },
  { q: "How long is the antibiotic course for a patient with a high risk of MDR?",
    o: ["10 to 14 days", "7 to 10 days", "5 days", "21 days"], a: 0,
    why: "The course is 7 to 10 days for low risk of MDR and 10 to 14 days for high risk of MDR." },
  { q: "A patient has fever with no other cause, new sputum, a positive endotracheal culture at 10⁶ CFU/ml, and a clear chest X-ray. What is this?",
    o: ["Ventilator-associated pneumonia", "Ventilator associated tracheobronchitis", "Hospital-acquired pneumonia", "Empyema"], a: 1,
    why: "VAT is fever with no other recognizable cause, new or increased sputum, a positive endotracheal culture above 10⁶ CFU/ml yielding a new bacteria, and no radiographic evidence of nosocomial pneumonia. A positive chest X-ray would make it VAP." }
];

window.CH5_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 54-year-old man has been ventilated in the ICU for 6 days after a laparotomy. Today he has a temperature of 38.8 C, thick purulent secretions, and his oxygen requirement has risen.",
    "Chest X-ray: a new infiltrate in the right lower zone. White cell count 16,000/mm3. Auscultation shows focal abnormal breath sounds over the right base.",
    "He received IV antibiotics for 10 days three months ago. The unit antibiogram shows that more than 25% of its gram-negative isolates are MDR, and that more than 20% of its S. aureus isolates are methicillin resistant.",
    "He is on noradrenaline for a mean arterial pressure of 65 mmHg."
  ],
  steps: [
    { q: "Step 1. What is this pneumonia?",
      o: [
        {"t": "Ventilator-associated pneumonia", "ok": true, "why": "Correct. VAP is a type of HAP that develops more than 48 to 72 hours after endotracheal intubation, and he has been ventilated for 6 days."},
        {"t": "Community acquired pneumonia", "why": "Wrong. CAP is pneumonia acquired outside of the hospital setting. He has been in the ICU for 6 days."},
        {"t": "Hospital-acquired pneumonia that is not VAP", "why": "Wrong. HAP that appears in a ventilated patient more than 48 to 72 hours after intubation is VAP."},
        {"t": "Ventilator associated tracheobronchitis", "why": "Wrong. VAT has no radiographic evidence of pneumonia, and he has a new infiltrate on the chest X-ray."}
      ]},
    { q: "Step 2. What is the diagnosis based on in this chapter?",
      o: [
        {"t": "CRP and procalcitonin", "why": "Wrong. The chapter states there is no role for CRP, procalcitonin or the clinical pulmonary infection score."},
        {"t": "Clinical criteria and radiological criteria", "ok": true, "why": "Correct. Diagnosis of HAP or VAP depends entirely on clinical criteria and radiological criteria, and he meets both: fever, purulent sputum, rising oxygen need, leukocytosis, focal auscultation, and a new infiltrate."},
        {"t": "The clinical pulmonary infection score alone", "why": "Wrong. The chapter says there is no role for the CPIS in deciding to start therapy."},
        {"t": "A positive blood culture alone", "why": "Wrong. Blood culture is one of the laboratory investigations, not the basis of diagnosis."}
      ]},
    { q: "Step 3. Which investigations does the chapter list?",
      o: [
        {"t": "No cultures, treat empirically", "why": "Wrong. Cultures are part of the work-up, and they are what allows de-escalation later."},
        {"t": "Bronchoscopy in every patient before antibiotics", "why": "Wrong. The chapter says consider bronchoscopy, it does not make it routine for everyone."},
        {"t": "Gram stain, sputum culture, blood culture, and consider bronchoscopy", "ok": true, "why": "Correct. That is the laboratory list, on top of the radiological assessment."},
        {"t": "Chest ultrasound only", "why": "Wrong. Ultrasound is used when the chest X-ray is inconclusive. Here the X-ray already shows a new infiltrate."}
      ]},
    { q: "Step 4. Does he have risk factors for a gram-negative MDR organism?",
      o: [
        {"t": "No, because he has no previous MDR colonization", "why": "Wrong. Prior colonization is only one item on the list. Septic shock, prior antibiotics and the unit ecology already qualify him."},
        {"t": "No, because he is only on day 6", "why": "Wrong. A stay of more than 5 days before VAP is itself a risk factor, so day 6 counts."},
        {"t": "Only if the blood culture grows a resistant organism", "why": "Wrong. The risk assessment is done before the cultures come back, which is what drives the empirical choice."},
        {"t": "Yes: septic shock and IV antibiotics in the previous 90 days, and the unit has more than 25% MDR gram-negative isolates", "ok": true, "why": "Correct. The list is prior antibiotic use in the last 90 days, more than 5 days hospital stay prior to VAP, previous colonization with MDR, local ecology with more than 25% MDR pathogens, ARDS before VAP, and renal replacement therapy before VAP. He meets several."}
      ]},
    { q: "Step 5. Does he also need MRSA coverage?",
      o: [
        {"t": "Yes: IV antibiotics in the previous 90 days, and more than 20% of the unit's S. aureus isolates are methicillin resistant", "ok": true, "why": "Correct. Figure 26-3 lists IV antibiotics in the previous 90 days, a unit where more than 10 to 20% of S. aureus isolates are methicillin resistant, and a unit where the MRSA prevalence is unknown."},
        {"t": "No, MRSA cover is never empirical", "why": "Wrong. The chapter adds MRSA coverage empirically when the risk factors are present."},
        {"t": "Only after the sputum culture grows MRSA", "why": "Wrong. That would be targeted therapy. The empirical regimen covers MRSA when the risk factors are there."},
        {"t": "Only if he has a skin lesion", "why": "Wrong. A skin lesion is on the CAP chapter's MRSA list, not on the HAP and VAP list."}
      ]},
    { q: "Step 6. He has an MDR risk factor and septic shock. Which empirical regimen matches the chapter?",
      o: [
        {"t": "Ertapenem monotherapy", "why": "Wrong. Monotherapy is for the patient with no risk factor for MDR."},
        {"t": "A dual antipseudomonal regimen plus an anti-MRSA agent", "ok": true, "why": "Correct. With an MDR risk factor and a high risk of mortality such as septic shock, the chapter gives a dual antipseudomonal regimen including Acinetobacter and ESBL cover if prevalent, with MRSA coverage. Figure 26-3 pairs a beta-lactam antipseudomonal with a non-beta-lactam one, and adds vancomycin, linezolid or teicoplanin."},
        {"t": "A single broad-spectrum agent active against more than 90% of gram-negative pathogens", "why": "Wrong. That is for an MDR risk factor with no risk of mortality. He is in septic shock."},
        {"t": "Vancomycin alone", "why": "Wrong. Vancomycin covers MRSA and not the gram-negative organisms, and he needs antipseudomonal cover."}
      ]},
    { q: "Step 7. The cultures grow Pseudomonas aeruginosa susceptible to the empirical agent, and he is improving after 72 hours. What is the next step?",
      o: [
        {"t": "Keep the same broad-spectrum regimen for 21 days", "why": "Wrong. The chapter recommends de-escalation after 72 hours, and the course is 10 to 14 days at most for a high risk of MDR."},
        {"t": "Stop all antibiotics because he is improving", "why": "Wrong. De-escalation means narrowing, not stopping, and the course for a high MDR risk is 10 to 14 days."},
        {"t": "De-escalate to a narrower antibiotic regimen", "ok": true, "why": "Correct. De-escalation is changing an empirical broad-spectrum regimen to a narrower one, and it is recommended after 72 hours. The course is 10 to 14 days for a high risk of MDR."},
        {"t": "Add a second antipseudomonal drug now", "why": "Wrong. Combination therapy against Pseudomonas is recommended only if there is septic shock or a high probability of death, and he is improving on the right single agent."}
      ]}
  ]
};
