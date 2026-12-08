/* Chapter 25, Community-Acquired Pneumonia, 3rd edition pages 226-233. Extracted from the scanned pages, tables and Figure 23-2 read by eye. */
window.BOOK_CH25 = {
 "id": "cap",
 "num": 25,
 "section": 6,
 "pages": [
  226,
  233
 ],
 "title": "Community-Acquired Pneumonia (CAP)",
 "definition": "CAP is defined as pneumonia acquired outside of the hospital setting.",
 "definitionPoints": [
  "Symptoms of acute lower respiratory tract infection, e.g. cough, increased sputum production",
  "New or changed infiltrate in chest x-ray",
  "One systemic feature, e.g. fever, chills, shivering",
  "Patient not hospitalized or residing in a long-term care facility for more than 14 days before onset of symptoms"
 ],
 "radiology": [
  "Interstitial infiltrates",
  "Lobar or multilobar consolidation",
  "Lung cavity"
 ],
 "pathogens": {
  "gramPositive": [
   "Streptococcus pneumoniae",
   "Staphylococcus aureus"
  ],
  "gramNegative": [
   "H. influenzae",
   "Moraxella catarrhalis"
  ],
  "atypical": [
   "Mycoplasma",
   "Legionella",
   "Chlamydia"
  ],
  "viruses": [
   "COVID-19",
   "Influenza"
  ],
  "multidrugResistant": "MRSA and Pseudomonas aeruginosa in high-risk patients"
 },
 "clinical": {
  "radiological": "Lung infiltrate",
  "typical": [
   "Fever",
   "Cough",
   "Pleurisy",
   "Dyspnea",
   "Increased sputum production"
  ],
  "atypical": [
   "Malaise",
   "Myalgia",
   "Confusion",
   "Diarrhea"
  ]
 },
 "severity": {
  "curb65": {
   "items": [
    "Confusion",
    "Urea > 20 mg/dL",
    "Respiratory rate >= 30",
    "Systolic < 90 or diastolic < 60 mmHg",
    "Age >= 65"
   ],
   "outpatient": "0 to 2 points",
   "inpatient": "3 to 5 points"
  },
  "psi": {
   "bands": [
    [
     "< 50",
     "I",
     "Outpatient"
    ],
    [
     "51-70",
     "II",
     "Outpatient"
    ],
    [
     "71-90",
     "III",
     "Outpatient/inpatient"
    ],
    [
     "91-130",
     "IV",
     "Inpatient"
    ],
    [
     "> 130",
     "V",
     "Inpatient"
    ]
   ]
  },
  "ats": {
   "major": [
    "Septic shock with need for vasopressors",
    "Respiratory failure requiring mechanical ventilation"
   ],
   "minor": [
    "Respiratory rate >= 30 breaths per minute",
    "Hypotension requiring aggressive fluid resuscitation",
    "Hypothermia, core temperature < 36 C",
    "PaO2/FiO2 < 250",
    "Confusion or disorientation",
    "Uremia, blood urea nitrogen level > 20 mg/dl",
    "Multilobar infiltrate",
    "Leukopenia, white blood cell count < 4,000 cells/ul",
    "Thrombocytopenia, platelet count < 100,000/ul"
   ],
   "rule": "Severe CAP is one major criterion OR 3 or more minor criteria"
  },
  "idsa2019": [
   "Use PSI over CURB-65 to decide outpatient versus hospital admission",
   "Use ATS criteria to identify severe CAP that needs ICU admission"
  ]
 },
 "mdrRisk": {
  "pathogens": "MRSA or Pseudomonas aeruginosa",
  "highRisk": [
   "History of colonization and/or infection with MRSA or PsA within the past year",
   "High risk assessed by local protocol or for Pseudomonas"
  ],
   "pes": "Table 25-4, PES score, page 229, read by eye: age under 40 = 0, age 40 to 65 = 1, age over 65 = 2, male = 1, previous antibiotic use = 2, chronic respiratory disorder = 2, chronic renal disorder = 2; under the heading At Emergency department: consciousness impairment or aspiration evidence = 2, fever or shiver = -1. A PES score of 5 or more indicates high risk of MDR (page 228).",
 },
 "management": {
  "split": "Inpatient CAP and outpatient CAP",
  "inpatientInvestigation": {
   "severeByATS": [
    "Nasal MRSA",
    "Sputum culture",
    "Blood culture",
    "Urinary legionella and pneumococcal antigen",
    "Molecular PCR if available"
   ],
   "nonSevereHighMDR": [
    "Nasal MRSA",
    "Sputum culture",
    "Blood culture",
    "Molecular PCR if available"
   ],
   "nonSevereNoMDR": "No further investigation"
  },
  "treatment": "Empirical treatment of inpatient CAP is in Figure 23-2"
 },
 "figure23_2": {
  "title": "Choice of antibiotic therapy in CAP patient, page 232",
  "question": "Respiratory culture within last year positive for MRSA or Pseudomonas aeruginosa?",
  "yes": {
   "boxes": [
    "MRSA only",
    "PsA only",
    "MRSA and PsA"
   ],
   "investigation": "Gram stain, nasal swab, sputum culture, blood culture, consider molecular PCR",
   "MRSA only": "Ceftriaxone + macrolide or respiratory quinolones + vancomycin or linezolid or teicoplanin",
   "PsA only": "Cefepime or piperacillin-tazobactam or carbapenem + macrolide or respiratory quinolones",
   "MRSA and PsA": "Cefepime or piperacillin-tazobactam or carbapenem + macrolide or respiratory quinolones + vancomycin or linezolid or teicoplanin"
  },
  "no": {
   "question": "Previous hospitalization AND receipt of IV antibiotic in the last 90 days?",
   "yes": "Split by severity, not by ward first: the figure prints 'Severe disease' with the ICU icon and 'Non-severe disease' with the ward/patient icon, in that order, under both the Yes and the No answer. Under Yes the investigation step (gram stain, nasal swab, sputum culture, blood culture, consider molecular PCR) leads to two therapy boxes printed side by side, 'Combined or monotherapy' and 'Combined therapy only', both ceftriaxone (consider ertapenem if high risk of ESBL) plus macrolide OR respiratory quinolones. The figure does not print a one-to-one arrow from each severity box to each therapy box.",
   "no": "Ceftriaxone plus macrolide OR respiratory quinolones, monotherapy"
  },
  "antiviral": "Oseltamivir or zanamivir should be added if the patient tested positive for influenza, irrespective of disease severity or duration of illness"
 },
 "references": [
  "Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. ATS and IDSA. Am J Respir Crit Care Med. 2019 Oct 1;200(7):e45-e67",
  "Martin-Loeches I, Torres A. New guidelines for severe community-acquired pneumonia. Curr Opin Pulm Med. 2021;27(3):210-215"
 ]
};
