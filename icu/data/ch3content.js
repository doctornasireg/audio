/* Chapter 3 - Community Acquired Pneumonia, chapter 25 of the 3rd edition.
   Definitions and recall questions are rebuilt on the 3rd edition, pages 226 to 229. Definitions are the
   book's own sentences, word for word, with the page they come from. The items marked "Old book, kept"
   are the part of the 2nd edition that still works and is kept as the starred addition: the table risk
   factors (old p16) and the table regimens and doses (old p16), against the figure (old p17).
   The aspiration items that used to sit in this chapter now live in chapter 4, where the topic belongs.
   MCQs are rebuilt on the figure and the scores, with the last three kept from the 2nd edition (the table and the table).
   The patient case is still the 2nd edition set and is the next rebuild. */

window.CH3_DEFS = [
  { term: "Community acquired pneumonia", page: "p226",
    text: "CAP is defined as pneumonia acquired outside of the hospital setting." },
  { term: "Atypical presentation", page: "p226",
    text: "Atypical presentation: non-respiratory symptoms such as malaise, myalgia, confusion, and diarrhea." },
  { term: "Pneumonia severity index (PSI)", page: "p226",
    text: "PSI is categorized into 5 levels from (I to V)." },
  { term: "CURB-65 score", page: "p226",
    text: "CURB-65 is categorized into 6 levels from 0 to 5." },
  { term: "American Thoracic Society (ATS) criteria", page: "p227",
    text: "ATS is used to identify patients with severe CAP." },
  { term: "Severe CAP", page: "p227",
    text: "Severe CAP is defined as any patient with one or more major criteria OR 3 or more minor criteria." },
  { term: "MDR pathogens in CAP", page: "p228",
    text: "MDR pathogens in CAP is either methicillin-resistant staph aureus (MRSA) or pseudomonas aeruginosa (PsA)." },
  { term: "High risk of MDR", page: "p228",
    text: "Patients at high risk of MDR can be either: patient with history of colonization and/or infection with MRSA or PsA within the past year, or high risk of MDR either assessed by local protocol or pseudomonas, enterobacteriaceae, staph (PES score)." },
  { term: "PES score", page: "p228",
    text: "PES score \u2265 5 indicates high risk of MDR." }
];

window.CH3_RECALL = [
  { q: "What is the definition of community acquired pneumonia?", a: "Pneumonia acquired outside of the hospital setting. The chapter adds four points that go with it: symptoms of acute lower respiratory tract infection such as cough and increased sputum, a new or changed infiltrate on chest x-ray, one systemic feature such as fever, chills or shivering, and the patient not hospitalised or in a long-term care facility for more than 14 days before the symptoms started." },
  { q: "Which three radiological patterns does CAP take?", a: "Interstitial infiltrates, lobar or multilobar consolidation, and lung cavity." },
  { q: "Name the causative pathogens of CAP, group by group.", a: "Gram positive: Streptococcus pneumoniae and Staph aureus. Gram negative: H. influenzae and Moraxella catarrhalis. Atypical: Mycoplasma, Legionella and Chlamydia. Viruses: COVID-19 and influenza. Multidrug resistant in the high-risk patient: MRSA and Pseudomonas aeruginosa." },
  { q: "What are the typical clinical findings of CAP?", a: "Radiologically a lung infiltrate, and clinically fever, cough, pleurisy, dyspnea and increased sputum production." },
  { q: "What is the atypical presentation of CAP?", a: "Non-respiratory symptoms such as malaise, myalgia, confusion and diarrhea." },
  { q: "Which two scores assess the risk of severity, and into how many levels does each divide patients?", a: "The pneumonia severity index, PSI, into 5 levels from I to V, and the CURB-65 score into 6 levels from 0 to 5." },
  { q: "Which PSI categories are treated as outpatient and which as inpatient?", a: "Categories I and II can be treated as outpatient. Categories III to V should be treated as inpatient." },
  { q: "Which CURB-65 scores are treated as outpatient and which as inpatient?", a: "0 to 2 points can be treated as outpatient. 3 to 5 points should be treated as inpatient." },
  { q: "What are the five items of the CURB-65 score?", a: "Confusion, urea above 20 mg/dL, respiratory rate 30 or more, systolic below 90 or diastolic below 60 mmHg, and age 65 or more." },
  { q: "What makes CAP severe by the ATS criteria?", a: "One major criterion, or 3 or more minor criteria." },
  { q: "Name the two major and the nine minor ATS criteria.", a: "Major: septic shock with need for vasopressors, and respiratory failure requiring mechanical ventilation. Minor: respiratory rate 30 or more per minute, hypotension requiring aggressive fluid resuscitation, hypothermia with core temperature below 36 C, PaO2/FiO2 below 250, confusion or disorientation, uremia with blood urea nitrogen above 20 mg/dl, multilobar infiltrate, leukopenia with white cell count below 4,000 cells/ul, and thrombocytopenia with platelet count below 100,000/ul." },
  { q: "What did the IDSA 2019 guideline recommend about PSI, CURB-65 and ATS?", a: "Use PSI over CURB-65 to identify which patients can be treated as outpatients and which need hospital admission, and use the ATS criteria to identify severe CAP that will need ICU admission." },
  { q: "Which patients are at high risk of a multidrug resistant organism?", a: "A patient with a history of colonization and/or infection with MRSA or Pseudomonas aeruginosa within the past year, or a patient whose risk is high by the local protocol or by the PES score, where a PES score of 5 or more indicates high risk." },
  { old: true, q: "Which five findings put a patient at risk for Pseudomonas?", a: "Antimicrobial therapy in the prior 3 months. Recent hospitalization or long term facility. Underlying structural lung disease such as COPD or cystic fibrosis. Immunosuppression. Prior respiratory isolation of Pseudomonas." },
  { old: true, q: "Which findings put a patient at risk for MRSA?", a: "History or prior isolation of MRSA. Skin lesion. Injecting drug use. Necrotizing or cavitary pneumonia. Empyema. Gross hemoptysis. Antimicrobial therapy in the prior 3 months with recent influenza." },
  { old: true, q: "What is the the table regimen for a CAP patient in ICU with no risk?", a: "Ertapenem 1 g every 24 hours, plus one of azithromycin 500 mg/24 h, clarithromycin 500 mg/12 h, levofloxacin 750 mg/24 h, or moxifloxacin oral 400 mg/24 h." },
  { old: true, q: "What do you give when Pseudomonas risk is present?", a: "One of cefepime 2 g/8 h, piperacillin-tazobactam 4.5 g/6 h, meropenem 1 g/8 h, imipenem-cilastatin 500 mg/6 h, plus one macrolide or quinolone." },
  { old: true, q: "What do you add for MRSA risk, and at what doses?", a: "One of vancomycin IV (loading 25 to 30 mg/kg, then 15 mg/kg per dose every 8 to 12 h), teicoplanin IV (loading 6 mg/kg every 12 h for 3 doses, then 6 mg/kg every 24 h), or linezolid IV 600 mg every 12 h." }
];

window.CH3_MCQS = [
  { q: "A patient with CAP had a respiratory culture last year that grew MRSA only. Which regimen does the figure give?",
    o: ["Ceftriaxone plus macrolide or respiratory quinolones, plus vancomycin, linezolid or teicoplanin", "Cefepime or piperacillin-tazobactam or carbapenem, plus macrolide or respiratory quinolones", "Ceftriaxone plus macrolide or respiratory quinolones, monotherapy", "Oseltamivir alone"], a: 0,
    why: "The MRSA only box is ceftriaxone with a macrolide or respiratory quinolones, plus one of vancomycin, linezolid or teicoplanin." },
  { q: "The same question, but the culture grew Pseudomonas aeruginosa only. Which regimen does the figure give?",
    o: ["Ceftriaxone plus macrolide or respiratory quinolones", "Cefepime or piperacillin-tazobactam or carbapenem, plus macrolide or respiratory quinolones", "Vancomycin plus linezolid", "Ertapenem alone"], a: 1,
    why: "The Pseudomonas only box is cefepime, piperacillin-tazobactam or a carbapenem, plus a macrolide or respiratory quinolones." },
  { q: "The culture grew both MRSA and Pseudomonas aeruginosa. What does the figure give?",
    o: ["Ceftriaxone plus a macrolide only", "Two anti-MRSA drugs with no anti-Pseudomonas cover", "The Pseudomonas backbone plus vancomycin, linezolid or teicoplanin", "Nothing until a new culture is taken"], a: 2,
    why: "The both box keeps the Pseudomonas backbone, cefepime or piperacillin-tazobactam or a carbapenem with a macrolide or respiratory quinolones, and adds vancomycin, linezolid or teicoplanin." },
  { q: "No positive respiratory culture, no previous hospitalization, no IV antibiotics in the last 90 days. What does the figure give?",
    o: ["Cefepime plus vancomycin", "Piperacillin-tazobactam plus linezolid", "Ertapenem plus a carbapenem", "Ceftriaxone plus macrolide or respiratory quinolones, monotherapy"], a: 3,
    why: "When both answers are no, the figure gives ceftriaxone with a macrolide or respiratory quinolones as monotherapy." },
  { q: "The patient was hospitalized and had IV antibiotics within the last 90 days. How does the figure split him?",
    o: ["Severe disease, which carries the ICU icon, and non-severe disease, which carries the ward icon", "Ward first, and ICU only if the culture is positive", "It does not split him, it gives one regimen", "By age above and below 65 years"], a: 0,
    why: "Under the yes answer the figure prints severe disease with the ICU icon and non-severe disease with the ward icon, then an investigation step and the therapy boxes." },
  { q: "A patient with CAP has a positive influenza test. When is oseltamivir or zanamivir added?",
    o: ["Only in severe CAP", "Irrespective of disease severity or duration of illness", "Only if symptoms started less than 48 hours ago", "Only if the chest X-ray shows a cavity"], a: 1,
    why: "The figure adds oseltamivir or zanamivir when the patient tested positive for influenza, irrespective of disease severity or duration of illness." },
  { q: "A patient scores 2 points on CURB-65. Where does the chapter say he can be treated?",
    o: ["As an inpatient", "In the ICU", "As an outpatient", "Only after a repeat score in 24 hours"], a: 2,
    why: "0 to 2 points can be treated as outpatient, and 3 to 5 points should be treated as inpatient." },
  { q: "Which statement about the pneumonia severity index is printed in the chapter?",
    o: ["Categories I to III can be treated as outpatient, and IV and V as inpatient", "All five categories are treated as inpatient", "The PSI replaces the ATS criteria for ICU admission", "Categories I and II can be treated as outpatient, and III to V as inpatient"], a: 3,
    why: "PSI is categorized into 5 levels from I to V. Categories I and II can be treated as outpatient, and III to V should be treated as inpatient." },
  { q: "Which rule defines severe CAP by the ATS criteria?",
    o: ["One major criterion, or 3 or more minor criteria", "Two major criteria and two minor criteria", "Any patient admitted to hospital", "A CURB-65 score of 3 or more"], a: 0,
    why: "Severe CAP is defined as any patient with one or more major criteria OR 3 or more minor criteria." },
  { q: "Which of these is a major ATS criterion of severe CAP?",
    o: ["Respiratory rate 30 or more per minute", "Respiratory failure requiring mechanical ventilation", "Multilobar infiltrate", "PaO2/FiO2 below 250"], a: 1,
    why: "The two major criteria are septic shock with need for vasopressors and respiratory failure requiring mechanical ventilation. The others are minor criteria." },
  { q: "A PES score of what value indicates a high risk of a multidrug resistant organism?",
    o: ["2 or more", "8 or more", "5 or more", "Any score above 0"], a: 2,
    why: "The chapter prints that a PES score of 5 or more indicates high risk of MDR." },
  { old: true, q: "Which regimen matches the table for a CAP patient in ICU with no risk?",
    o: ["Meropenem 1 g every 8 hours alone", "Vancomycin plus cefepime", "Cefepime 2 g every 8 hours plus linezolid", "Ertapenem 1 g every 24 hours plus azithromycin 500 mg every 24 hours"], a: 3,
    why: "The no risk row is ertapenem 1 g/24 h plus one of the macrolides or quinolones listed." },
  { old: true, q: "What is the correct vancomycin dosing when it is added for MRSA risk?",
    o: ["Loading 25 to 30 mg/kg, then 15 mg/kg per dose every 8 to 12 hours", "15 mg/kg every 12 hours from the first dose", "1 g every 24 hours", "Loading 6 mg/kg every 12 hours for 3 doses"], a: 0,
    why: "the table gives vancomycin IV as a loading dose of 25 to 30 mg/kg followed by 15 mg/kg per dose every 8 to 12 hours." },
  { old: true, q: "Which finding is a risk factor for Pseudomonas rather than for MRSA?",
    o: ["Empyema", "Underlying structural lung disease such as COPD or cystic fibrosis", "Gross hemoptysis", "Skin lesion"], a: 1,
    why: "Structural lung disease is on the Pseudomonas list. Empyema, gross hemoptysis and skin lesion are on the MRSA list." }
];
