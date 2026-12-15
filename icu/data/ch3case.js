/* Chapter 3 - the patient-decision case.
   One ICU patient with CAP. The learner decides at each step; a wrong choice explains why it is wrong
   against the chapter. Every step is anchored to the chapter pages: severity to the table (p15),
   risk to the table (p16), regimen to the table (p16), and the sequence to the figure (p17). */

/* Chapter 3 - the patient-decision case.
   One ICU patient with CAP. The learner decides at each step; a wrong choice explains why it is wrong
   against the chapter. The sequence follows the figure (book p232) the way the voice does: severity to
   the table (p228), the culture question and the 90 day question to the figure, then the antiviral.
   The last step is the risk-group algorithm and its doses, which carry the star and page 16. */

window.CH3_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 68-year-old man comes to the emergency department with fever, productive cough and shortness of breath for 4 days. He has been at home until today.",
    "Temperature 38.7 C, respiratory rate 34 per minute, blood pressure 86/50 mmHg, pulse 120 per minute, SpO2 89% on room air, and he is confused.",
    "Chest X-ray: infiltrate in the right lower lobe. He was started on noradrenaline to keep his mean arterial pressure at 65 mmHg.",
    "Six weeks ago he was admitted to hospital for 5 days and received IV ceftriaxone. He has had no respiratory culture in the past year. Influenza A is positive. He has no structural lung disease, no immunosuppression, and no previous isolation of Pseudomonas or MRSA."
  ],
  steps: [
    { q: "Step 1. Where was this pneumonia acquired, and what is it called?",
      o: [
        {"t": "Community acquired pneumonia", "ok": true, "why": "Correct. He was at home until today and was not in a long-term care facility for more than 14 days before the symptoms started, so this is CAP, pneumonia acquired outside of the hospital setting."},
        {"t": "Hospital acquired pneumonia", "why": "Wrong. Hospital acquired pneumonia appears 48 hours or more after admission. His admission was six weeks ago and he was at home until today."},
        {"t": "Ventilator associated pneumonia", "why": "Wrong. He is not ventilated, and the infection started before any hospital care."},
        {"t": "Aspiration pneumonia", "why": "Wrong. There is no witnessed aspiration and the infiltrate is in one lobe, not in a gravity dependent segment."}
      ]},
    { q: "Step 2. Is this severe CAP by the ATS criteria?",
      o: [
        {"t": "No, he needs three minor criteria first", "why": "Wrong. The rule is one major criterion OR three or more minor criteria. A major criterion alone is enough."},
        {"t": "Yes, one major criterion is enough", "ok": true, "why": "Correct. Septic shock with need for vasopressors is a major criterion, and severe CAP is one or more major criteria OR 3 or more minor criteria. He has the major criterion already."},
        {"t": "No, he is not intubated yet", "why": "Wrong. Respiratory failure needing mechanical ventilation is the other major criterion, but vasopressor dependent shock is already one."},
        {"t": "Only if the chest X-ray shows more than one lobe", "why": "Wrong. Multilobar infiltrate is only a minor criterion. It is not a threshold of its own."}
      ]},
    { q: "Step 3. Where should he be managed?",
      o: [
        {"t": "A general ward bed", "why": "Wrong. A patient on vasopressors for septic shock needs ICU care. the figure also separates severe disease, which carries the ICU icon, from non-severe disease on the ward."},
        {"t": "Home on oral antibiotics", "why": "Wrong. CURB-65 puts 0 to 2 points as outpatient, and he is far beyond that: he is confused, breathing 34 a minute, hypotensive and hypoxic."},
        {"t": "Intensive care unit", "ok": true, "why": "Correct. He is in septic shock on vasopressors, which makes him severe CAP by the ATS criteria, and the chapter says the ATS criteria identify the patients who need ICU admission."},
        {"t": "Discharge after one dose of antibiotic", "why": "Wrong. Nothing in the chapter supports treating severe CAP outside hospital."}
      ]},
    { q: "Step 4. Which investigations does the figure put at this point?",
      o: [
        {"t": "No investigations, start antibiotics and stop there", "why": "Wrong. The figure puts the investigation step before the therapy choice."},
        {"t": "Bronchoscopy first in every patient", "why": "Wrong. Bronchoscopy is not on this figure. It is reserved for a large volume particulate aspirate in aspiration pneumonia."},
        {"t": "CT chest before any culture", "why": "Wrong. The figure asks for cultures, not for imaging."},
        {"t": "Gram stain, nasal swab, sputum culture, blood culture, and molecular PCR if available", "ok": true, "why": "Correct. That is the investigation step printed on the figure before the therapy boxes."}
      ]},
    { q: "Step 5. He has had no respiratory culture in the past year. What is the next question the figure asks?",
      o: [
        {"t": "Was he hospitalized and did he receive IV antibiotics in the last 90 days?", "ok": true, "why": "Correct. With no positive culture for MRSA or Pseudomonas, the figure moves to the previous hospitalization and IV antibiotic question."},
        {"t": "Is he over 65 years old?", "why": "Wrong. Age belongs to the scores, not to this branch of the figure."},
        {"t": "Does he have a pleural effusion?", "why": "Wrong. Pleural effusion is one point in the PSI, not a branch of the figure."},
        {"t": "Has he had influenza vaccination this year?", "why": "Wrong. Influenza appears only in the antiviral step and in the MRSA risk list of the risk-group algorithm."}
      ]},
    { q: "Step 6. The answer to that question is yes: he was in hospital six weeks ago and had IV ceftriaxone. How does the figure split him now?",
      o: [
        {"t": "Ward first, and ICU only if the culture comes back positive", "why": "Wrong. The split is by severity, not by the culture result, and he is already severe on vasopressors."},
        {"t": "Severe disease, which carries the ICU icon, and non-severe disease, which carries the ward icon", "ok": true, "why": "Correct. Under the yes answer the figure prints severe disease with the ICU icon and non-severe disease with the ward icon. He is severe, so he is on the ICU side."},
        {"t": "It does not split him, it gives one regimen for everyone", "why": "Wrong. The yes answer splits the patient by severity before the therapy boxes."},
        {"t": "By age above and below 65 years", "why": "Wrong. Age is not a branch of this figure."}
      ]},
    { q: "Step 7. Which antibiotic choice matches the figure for a severe patient on the ICU side of that branch?",
      o: [
        {"t": "Cefepime plus vancomycin from the start", "why": "Wrong. That is the Pseudomonas and MRSA path, and he has no positive culture and no prior isolation of either."},
        {"t": "Ertapenem alone", "why": "Wrong. Ertapenem appears in the no risk regimen of the risk-group algorithm together with a macrolide or quinolone, and on this figure only as the alternative when the risk of ESBL is high."},
        {"t": "Ceftriaxone, considering ertapenem if he is at high risk of ESBL, plus a macrolide or respiratory quinolones", "ok": true, "why": "Correct. Both therapy boxes on the yes branch are built on ceftriaxone with ertapenem if there is a high risk of ESBL, plus a macrolide or respiratory quinolones, and the figure prints them as combined or monotherapy and as combined therapy only."},
        {"t": "No antibiotics until the culture comes back", "why": "Wrong. He is in septic shock with severe CAP. The cultures are taken, and treatment is not delayed for them."}
      ]},
    { q: "Step 8. Influenza A is positive. What does the figure add?",
      o: [
        {"t": "Nothing, because he is already on antibiotics", "why": "Wrong. A positive influenza test calls for the antiviral on top of the antibiotic."},
        {"t": "Only if he is within 48 hours of the first symptom", "why": "Wrong. The figure says irrespective of disease severity or duration of illness."},
        {"t": "Only if he is ventilated", "why": "Wrong. Severity is not a condition for the antiviral here."},
        {"t": "Oseltamivir or zanamivir, irrespective of disease severity or duration of illness", "ok": true, "why": "Correct. The figure adds oseltamivir or zanamivir when the patient tested positive for influenza, irrespective of severity or duration of illness."}
      ]},
    { old: true, q: "Step 9. The chapter also carries an algorithm that starts from the risk group instead of the culture. In that algorithm, which group is he in, and what does it give?",
      o: [
        {"t": "No risk group: ertapenem 1 g every 24 hours plus one macrolide or quinolone, here azithromycin 500 mg every 24 hours", "ok": true, "why": "Correct. He has none of the Pseudomonas risk factors and none of the MRSA risk factors in the table, so he falls in the no risk group, and the table gives ertapenem 1 g/24 h plus one of the four macrolides or quinolones."},
        {"t": "Pseudomonas risk group: cefepime plus a macrolide", "why": "Wrong. He has no prior antimicrobials in the last 3 months, no recent hospitalization as the old table counts it for Pseudomonas risk, no structural lung disease, no immunosuppression and no prior Pseudomonas isolation."},
        {"t": "MRSA risk group: add vancomycin", "why": "Wrong. He has no prior MRSA, no skin lesion, no injecting drug use, no necrotizing or cavitary pneumonia, no empyema and no gross hemoptysis."},
        {"t": "Both risk groups, so cover everything", "why": "Wrong. Covering both without a risk factor is not what the table says, and it exposes him to unnecessary antibiotics."}
      ]}
  ]
};
