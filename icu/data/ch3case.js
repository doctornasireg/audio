/* Chapter 3 - the patient-decision case.
   One ICU patient with CAP. The learner decides at each step; a wrong choice explains why it is wrong
   against the chapter. Every step is anchored to the chapter pages: severity to Table 1 (p15),
   risk to Table 2 (p16), regimen to Table 3 (p16), and the sequence to Figure 3 (p17). */

window.CH3_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 62-year-old man comes to the emergency department with fever, productive cough and shortness of breath for 3 days. He has been at home until today and was not in hospital in the last 3 months.",
    "Temperature 38.9 C, respiratory rate 32 per minute, blood pressure 88/54 mmHg, pulse 118 per minute, SpO2 88% on room air.",
    "Chest X-ray: infiltrate in both lower lobes. He was started on noradrenaline to keep his mean arterial pressure at 65 mmHg.",
    "He has no antibiotics in the last 3 months, no structural lung disease, no immunosuppression, and no previous isolation of Pseudomonas or MRSA."
  ],
  steps: [
    { q: "Step 1. Where was this pneumonia acquired, and what is it called?",
      o: [
        { t: "Community acquired pneumonia", ok: true, why: "Correct. He was at home until today, and CAP is defined as pneumonia acquired outside of the hospital setting." },
        { t: "Hospital acquired pneumonia", why: "Wrong. Hospital acquired pneumonia appears 48 hours or more after admission. He was at home until today." },
        { t: "Ventilator associated pneumonia", why: "Wrong. He is not ventilated, and the infection started before any hospital care." },
        { t: "Aspiration pneumonia", why: "Wrong. There is no witnessed aspiration and the infiltrate is bilateral, not in one gravity dependent segment." }
      ]},
    { q: "Step 2. Is this severe CAP?",
      o: [
        { t: "Yes, one major criterion is enough", ok: true, why: "Correct. Septic shock with need for vasopressors is a major criterion, and one major criterion alone makes CAP severe." },
        { t: "No, he needs three minor criteria first", why: "Wrong. The rule is one major criterion OR three or more minor criteria. A major criterion alone is enough." },
        { t: "No, he is not intubated yet", why: "Wrong. Respiratory failure requiring mechanical ventilation is the other major criterion, but vasopressor dependent shock is already one." },
        { t: "Only if the chest X-ray shows four lobes", why: "Wrong. Multilobar infiltrate is only a minor criterion. It is not a threshold of its own." }
      ]},
    { q: "Step 3. Which finding in this patient is NOT a minor criterion of severe CAP?",
      o: [
        { t: "Temperature 38.9 C", ok: true, why: "Correct. Table 1 lists hypothermia, a core temperature below 36 C. Fever is not a minor criterion." },
        { t: "Respiratory rate 32 per minute", why: "Wrong, this is a minor criterion. The cut-off is 30 per minute or more." },
        { t: "Multilobar infiltrate", why: "Wrong, this is a minor criterion and it is present here in both lower lobes." },
        { t: "Hypotension requiring aggressive fluid resuscitation", why: "Wrong, this is a minor criterion, and it fits the blood pressure of 88/54." }
      ]},
    { q: "Step 4. Where should he be managed?",
      o: [
        { t: "Intensive care unit", ok: true, why: "Correct. He is in septic shock on vasopressors, which is a major criterion, and Table 3 is written for the CAP patient admitted to ICU." },
        { t: "A general ward bed", why: "Wrong. A patient on vasopressors for septic shock needs ICU care, not a ward." },
        { t: "Home with oral antibiotics", why: "Wrong. He is in shock with a respiratory rate of 32 and hypoxia on room air." },
        { t: "Discharge after one dose of antibiotic", why: "Wrong. Nothing in the chapter supports treating severe CAP outside hospital." }
      ]},
    { q: "Step 5. What is his risk category in Table 2?",
      o: [
        { t: "No risk for Pseudomonas and no risk for MRSA", ok: true, why: "Correct. He has none of the five Pseudomonas risk factors and none of the MRSA risk factors listed in Table 2." },
        { t: "Risk for Pseudomonas because he is in ICU", why: "Wrong. ICU admission is not on the Pseudomonas list. The list is prior antimicrobials, recent hospitalization or long term facility, structural lung disease, immunosuppression, and prior isolation." },
        { t: "Risk for MRSA because of the fever", why: "Wrong. Fever is not a MRSA risk factor. The MRSA list is prior MRSA, skin lesion, injecting drug use, necrotizing or cavitary pneumonia, empyema, gross hemoptysis, and prior antimicrobials with recent influenza." },
        { t: "Risk for both, so cover both from the start", why: "Wrong. Covering both without a risk factor is not what the table says, and it exposes him to unnecessary antibiotics." }
      ]},
    { q: "Step 6. Which regimen matches Table 3 for this patient?",
      o: [
        { t: "Ertapenem 1 g every 24 hours plus azithromycin 500 mg every 24 hours", ok: true, why: "Correct. This is the no risk row: ertapenem plus one of the macrolides or quinolones listed." },
        { t: "Meropenem 1 g every 8 hours alone", why: "Wrong. Meropenem belongs to the Pseudomonas row, and that row still needs a macrolide or quinolone added." },
        { t: "Vancomycin plus cefepime", why: "Wrong. That is the MRSA and Pseudomonas combination, and he has neither risk." },
        { t: "Amoxicillin alone", why: "Wrong. It is not in Table 3 for a patient admitted to ICU." }
      ]},
    { q: "Step 7. Four days later he is still febrile and the sputum culture grows Pseudomonas. What now?",
      o: [
        { t: "Switch to an anti-pseudomonal drug from the Pseudomonas row, keeping a macrolide or quinolone", ok: true, why: "Correct. Table 3 lists cefepime 2 g/8 h, piperacillin-tazobactam 4.5 g/6 h, meropenem 1 g/8 h or imipenem-cilastatin 500 mg/6 h, plus one macrolide or quinolone." },
        { t: "Continue ertapenem and observe", why: "Wrong. Ertapenem is the no risk choice, and the culture now tells you Pseudomonas is the cause." },
        { t: "Add vancomycin", why: "Wrong. Vancomycin is for MRSA risk, and nothing here points to MRSA." },
        { t: "Stop all antibiotics", why: "Wrong. He is still febrile with a positive culture, so treatment continues with the right regimen." }
      ]},
    { q: "Step 8. On day 6 he grows MRSA in a surveillance swab and has a new skin lesion at a line site. What do you add?",
      o: [
        { t: "One of vancomycin, teicoplanin or linezolid, added to the current regimen", ok: true, why: "Correct. The MRSA row adds one of these three to the previous regimen, with a loading dose for vancomycin and teicoplanin." },
        { t: "Nothing, MRSA needs no treatment", why: "Wrong. With a skin lesion and a positive MRSA swab he is in the MRSA risk group of Table 2." },
        { t: "Double the meropenem dose instead", why: "Wrong. Meropenem does not cover MRSA, and the table adds a separate agent." },
        { t: "Switch to ertapenem", why: "Wrong. Ertapenem is the no risk choice and does not cover Pseudomonas or MRSA." }
      ]}
  ]
};
