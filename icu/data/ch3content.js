/* Chapter 3 - Community Acquired Pneumonia, chapter 25 of the 3rd edition.
   Definitions and recall questions are rebuilt on the 3rd edition, pages 226 to 229. Definitions are the
   book's own sentences, word for word, with the page they come from. The items marked "Old book, kept"
   are the part of the 2nd edition that still works and is kept as the starred addition: Table 2 risk
   factors (old p16) and Table 3 regimens and doses (old p16), against Figure 3 (old p17).
   The aspiration items that used to sit in this chapter now live in chapter 4, where the topic belongs.
   MCQs and the case are still the 2nd edition set and are the next rebuild. */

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
    text: "PES score \u2265 5 indicates high risk of MDR." },
  { term: "Aspiration pneumonia", page: "p20", oldBook: true,
    text: "Aspiration pneumonia should not be considered as distinct entity but as part of a continuum that also includes community- and hospital-acquired pneumonias." }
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
  { q: "Old book, kept: which five findings put a patient at risk for Pseudomonas?", a: "Antimicrobial therapy in the prior 3 months. Recent hospitalization or long term facility. Underlying structural lung disease such as COPD or cystic fibrosis. Immunosuppression. Prior respiratory isolation of Pseudomonas." },
  { q: "Old book, kept: which findings put a patient at risk for MRSA?", a: "History or prior isolation of MRSA. Skin lesion. Injecting drug use. Necrotizing or cavitary pneumonia. Empyema. Gross hemoptysis. Antimicrobial therapy in the prior 3 months with recent influenza." },
  { q: "Old book, kept: what is the Table 3 regimen for a CAP patient in ICU with no risk?", a: "Ertapenem 1 g every 24 hours, plus one of azithromycin 500 mg/24 h, clarithromycin 500 mg/12 h, levofloxacin 750 mg/24 h, or moxifloxacin oral 400 mg/24 h." },
  { q: "Old book, kept: what do you give when Pseudomonas risk is present?", a: "One of cefepime 2 g/8 h, piperacillin-tazobactam 4.5 g/6 h, meropenem 1 g/8 h, imipenem-cilastatin 500 mg/6 h, plus one macrolide or quinolone." },
  { q: "Old book, kept: what do you add for MRSA risk, and at what doses?", a: "One of vancomycin IV (loading 25 to 30 mg/kg, then 15 mg/kg per dose every 8 to 12 h), teicoplanin IV (loading 6 mg/kg every 12 h for 3 doses, then 6 mg/kg every 24 h), or linezolid IV 600 mg every 12 h." }
];

window.CH3_MCQS = [
  { q: "A patient with CAP is on vasopressors for septic shock. How many minor criteria are needed to call this severe?",
    o: ["None, one major criterion is enough", "One", "Two", "Three"], a: 0,
    why: "One major criterion alone makes CAP severe. Vasopressor-dependent septic shock is a major criterion." },
  { q: "Which of the following is a major criterion of severe CAP?",
    o: ["Respiratory rate 30 per minute", "Urea 20 mg/dl", "Respiratory failure requiring mechanical ventilation", "Confusion"], a: 2,
    why: "Major criteria are septic shock with need for vasopressors and respiratory failure requiring mechanical ventilation." },
  { q: "Which of the following is a minor criterion of severe CAP?",
    o: ["Septic shock with need for vasopressors", "Respiratory failure requiring mechanical ventilation", "PaO2/FiO2 250 or less", "Need for ICU admission"], a: 2,
    why: "PaO2/FiO2 250 or less is a minor criterion. The first two are major criteria." },
  { q: "Leukopenia counts as a minor criterion when the white cell count is below which value, and under what condition?",
    o: ["4,000 cells/µl, due to infection alone and not chemotherapy", "4,000 cells/µl, whatever the cause", "1,000 cells/µl, due to chemotherapy", "10,000 cells/µl, with a left shift"], a: 0,
    why: "Table 1 sets leukopenia at a white cell count below 4,000 cells/µl, and the footnote requires it to be due to infection alone, not chemotherapy." },
  { q: "Which urea level is a minor criterion of severe CAP?",
    o: ["Blood urea nitrogen 10 mg/dl or more", "Blood urea nitrogen 20 mg/dl or more", "Blood urea nitrogen 40 mg/dl or more", "Serum creatinine 2 mg/dl or more"], a: 1,
    why: "Table 1 lists urea, blood urea nitrogen level 20 mg/dl or more." },
  { q: "Which regimen matches Table 3 for a CAP patient admitted to ICU with no risk?",
    o: ["Ertapenem 1 g every 24 hours plus azithromycin 500 mg every 24 hours", "Meropenem 1 g every 8 hours alone", "Vancomycin plus cefepime", "Cefepime 2 g every 8 hours plus linezolid"], a: 0,
    why: "The no risk row is ertapenem 1 g/24 h plus one of the macrolides or quinolones listed." },
  { q: "Which finding is a risk factor for Pseudomonas rather than for MRSA?",
    o: ["Empyema", "Gross hemoptysis", "Underlying structural lung disease such as COPD or cystic fibrosis", "Skin lesion"], a: 2,
    why: "Structural lung disease is on the Pseudomonas list. Empyema, gross hemoptysis and skin lesion are on the MRSA list." },
  { q: "What is the correct vancomycin dosing when it is added for MRSA risk?",
    o: ["15 mg/kg every 12 hours from the first dose", "Loading 25 to 30 mg/kg, then 15 mg/kg per dose every 8 to 12 hours", "1 g every 24 hours", "Loading 6 mg/kg every 12 hours for 3 doses"], a: 1,
    why: "Table 3 gives vancomycin IV as a loading dose of 25 to 30 mg/kg followed by 15 mg/kg per dose every 8 to 12 hours." },
  { q: "A witnessed aspiration happens while the patient is supine. Which segments are affected?",
    o: ["Basal segments of the lower lobe", "Superior lower lobe or posterior upper lobe", "Right middle lobe only", "Anterior upper lobe"], a: 1,
    why: "In the supine position the infiltrate appears in the superior lower lobe or the posterior upper lobe." },
  { q: "A patient with a history of aspiration has a clear chest X-ray and is not shocked and not intubated. What does Figure 4 advise?",
    o: ["Start ampicillin-sulbactam immediately", "Withhold antibiotics and observe, then reassess", "Start vancomycin and cefepime", "Proceed to bronchoscopy before any decision"], a: 1,
    why: "For community acquired aspiration with a clear X-ray and mild to moderate illness, antibiotics are withheld and the patient is observed and reassessed." },
  { q: "Which statement about prevention of aspiration pneumonia is correct?",
    o: ["No food for at least 8 hours and no clear liquids for at least 2 hours before elective surgery with general anesthesia", "Postpyloric feeding is clearly superior to gastric feeding", "Nasogastric tubes reliably prevent aspiration pneumonia", "Oral care makes no difference"], a: 0,
    why: "The chapter states no food for at least 8 hours and no clear liquids for at least 2 hours. Postpyloric feeding is not superior, the role of nasogastric tubes is uncertain, and oral care is recommended." }
];
