/* Chapter 3 - Community Acquired Pneumonia.
   Definitions, recall questions and MCQs. Every item is taken from the chapter pages:
   p14 definition, presentation and history; p15 laboratory work, severity assessment and Table 1;
   p16 Table 2 (Pseudomonas and MRSA risk) and Table 3 (CAP treatment); p17 Figure 3;
   chapter 4 p20 (aspiration pneumonia text) and p21 Figure 4.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH3_DEFS = [
  { term: "Community acquired pneumonia", page: "p14",
    text: "CAP is defined as pneumonia acquired outside of the hospital setting." },
  { term: "Atypical presentation", page: "p14",
    text: "Atypical presentation: non-respiratory symptoms such as malaise, myalgia, confusion, and diarrhea." },
  { term: "Severe CAP", page: "p15",
    text: "CAP will be considered severe if the patient has one major criterion or 3 or more minor criteria." },
  { term: "Aspiration pneumonia", page: "p20",
    text: "Aspiration pneumonia should not be considered as distinct entity but as part of a continuum that also includes community- and hospital-acquired pneumonias." }
];

window.CH3_RECALL = [
  { q: "What is the definition of community acquired pneumonia?", a: "Pneumonia acquired outside of the hospital setting." },
  { q: "How many major and minor criteria make CAP severe?", a: "One major criterion, or three or more minor criteria." },
  { q: "Name the two major criteria of severe CAP.", a: "Septic shock with need for vasopressors. Respiratory failure requiring mechanical ventilation." },
  { q: "Name the minor criteria of severe CAP.", a: "Respiratory rate 30/min or more. Hypotension requiring aggressive fluid resuscitation. Hypothermia below 36 C. PaO2/FiO2 250 or less. Confusion or disorientation. Urea 20 mg/dl or more. Multilobar infiltrate. Leukopenia below 4,000 cells/µl due to infection alone. Thrombocytopenia below 100,000/µl." },
  { q: "Which five findings put a patient at risk for Pseudomonas?", a: "Antimicrobial therapy in the prior 3 months. Recent hospitalization or long term facility. Underlying structural lung disease such as COPD or cystic fibrosis. Immunosuppression. Prior respiratory isolation of Pseudomonas." },
  { q: "Which findings put a patient at risk for MRSA?", a: "History or prior isolation of MRSA. Skin lesion. Injecting drug use. Necrotizing or cavitary pneumonia. Empyema. Gross hemoptysis. Antimicrobial therapy in the prior 3 months with recent influenza." },
  { q: "What is the Table 3 regimen for a CAP patient in ICU with no risk?", a: "Ertapenem 1 g every 24 hours, plus one of azithromycin 500 mg/24 h, clarithromycin 500 mg/12 h, levofloxacin 750 mg/24 h, or moxifloxacin oral 400 mg/24 h." },
  { q: "What do you give when Pseudomonas risk is present?", a: "One of cefepime 2 g/8 h, piperacillin-tazobactam 4.5 g/6 h, meropenem 1 g/8 h, imipenem-cilastatin 500 mg/6 h, plus one macrolide or quinolone." },
  { q: "What do you add for MRSA risk, and at what doses?", a: "One of vancomycin IV (loading 25 to 30 mg/kg, then 15 mg/kg per dose every 8 to 12 h), teicoplanin IV (loading 6 mg/kg every 12 h for 3 doses, then 6 mg/kg every 24 h), or linezolid IV 600 mg every 12 h." },
  { q: "In aspiration, which segment is affected when the event happens supine?", a: "The superior lower lobe or the posterior upper lobe." },
  { q: "In aspiration, which segments are affected when the event happens upright?", a: "The basal segments of the lower lobe." },
  { q: "When is antibiotic therapy given in aspiration pneumonia?", a: "History of aspiration with an abnormal chest X-ray, or history of aspiration with a normal chest X-ray in the presence of severe illness such as shock and/or intubation." },
  { q: "What does Figure 4 advise when the chest X-ray is clear and the illness is mild to moderate?", a: "Withhold antibiotics and observe, and reassess at 48 to 72 hours." },
  { q: "When is clindamycin recommended in aspiration pneumonia?", a: "In a patient with poor oral or dental hygiene who develops necrotizing pneumonia or lung abscess." }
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
