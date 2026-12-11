/* Chapter 14 - COPD management, built from the book pages 135 to 137 (printed page numbers).
   The ventilator settings are the book's, page 136; the plateau of 30 or less comes from Figure 44.
   Facilitative and preventive NIV belong to the weaning chapter, page 147.
   Definitions are the book's own sentences, with the page they come from. */

window.CH14S_DEFS = [
  { term: "Acute exacerbation of COPD", page: "p135",
    text: "This generally includes an acute change in one or more of the following cardinal symptoms: Cough increases in frequency and severity; Sputum production increases in volume and/or changes character; Dyspnea increases" },
  { term: "Oxygen target", page: "p135",
    text: "Provide supplemental oxygen to target a pulse oxygen saturation of 88 to 92% or PaO2 of 60 to 70 mmHg" },
  { term: "When bilevel NIV is considered", page: "p136",
    text: "Bilevel NIV should be considered when the pH is 7.35 or less, PaCO2 is more than 45 mmHg and the respiratory rate is more than 20 to 24 breaths per minute, despite standard medical therapy" },
  { term: "Initial bilevel NIV settings", page: "p136",
    text: "Initial settings for bilevel NIV: 8 cm H2O inspiratory pressure (may increase up to 15 cm H2O if needed to aid ventilation); 3 cm H2O expiratory pressure" },
  { term: "NIV failure", page: "p136",
    text: "Obtain ABG after two hours of NIV and compare with baseline: Worsening or unimproved gas exchange and pH below 7.25 are indications for invasive ventilation" },
  { term: "Early phase of invasive ventilation", page: "p136",
    text: "The objective of invasive ventilation in early phase when the patient is passive is to prevent dynamic hyperinflation" },
  { term: "Late phase of invasive ventilation", page: "p136",
    text: "The objective in this phase when the patient started to take spontaneous breath, is to minimize work of breathing and limit ineffective triggering" },
  { term: "Facilitative NIV", page: "p147",
    text: "Non-invasive ventilation can be used in patient who repeatedly failed spontaneous breathing trial and this is called (facilitative NIV)" },
  { term: "Preventive NIV", page: "p147",
    text: "Non-invasive ventilation can be used immediately post extubation to prevent the occurrence of respiratory failure and this is called (Preventive NIV)" }
];

window.CH14S_RECALL = [
  { q: "What are the three cardinal symptoms that define an acute exacerbation of COPD?",
    a: "Cough increases in frequency and severity, sputum production increases in volume or changes character, and dyspnea increases. An acute change in one or more of them is what the book calls an acute exacerbation." },
  { q: "Which diagnostic tests does the chapter ask for?",
    a: "Assess oxygen saturation with continuous pulse oximetry. Obtain an arterial blood gas in all patients with severe COPD exacerbation. Obtain a portable chest radiograph and look for signs of pneumonia, acute heart failure or pneumothorax. Obtain a complete blood count, electrolytes including sodium, potassium, chloride and bicarbonate, BUN and creatinine, and also cardiac troponin, BNP or NT-proBNP if the diagnosis is uncertain. Obtain an ECG and look for arrhythmia, ischemia or cor pulmonale." },
  { q: "What are the criteria for ICU admission?",
    a: "Patients with high-risk comorbidities, which the book lists as pneumonia, cardiac arrhythmia, heart failure, diabetes mellitus, renal failure and liver failure; hemodynamic instability; and the need for frequent nebulizer treatments or monitoring." },
  { q: "What is the oxygen target and what must never be missed?",
    a: "Target a pulse oxygen saturation of 88 to 92% or a PaO2 of 60 to 70 mm Hg, and a Venturi mask can be useful for titrating FiO2. Adequate oxygenation must be assured, even if it leads to acute hypercapnia." },
  { q: "Why does the book say a high FiO2 is usually not needed?",
    a: "A high FiO2 is not required to correct the hypoxemia associated with most exacerbations of COPD. Inability to correct hypoxemia with a relatively low FiO2, for example 4 L per minute by nasal cannula or 35% by mask, should prompt consideration of pulmonary emboli, acute respiratory distress syndrome, pulmonary edema or severe pneumonia." },
  { q: "What is the pharmacologic management of an exacerbation?",
    a: "Inhaled beta agonist: albuterol 2.5 mg diluted to 3 mL via nebulizer, or 4 to 8 inhalations. Inhaled anticholinergic agent: ipratropium 500 micrograms via nebulizer, or 4 to 8 inhalations from a metered dose inhaler every four hours. Intravenous glucocorticoid, for example methylprednisolone 60 to 125 mg intravenously, repeated every 6 to 12 hours, for 5 to 14 days, and at the end of the course it may be discontinued rather than tapered if the patient has substantially recovered." },
  { q: "Which three treatments have no documented benefit?",
    a: "N-acetylcysteine may worsen bronchospasm, aminophylline and theophylline failed to show efficacy beyond that induced by an inhaled bronchodilator, and nebulized magnesium had no effect when added to nebulized salbutamol." },
  { q: "What are the contraindications to NIV?",
    a: "Severely impaired consciousness, inability to clear secretions or protect the airway, and a high aspiration risk." },
  { q: "When is bilevel NIV started, and with what settings?",
    a: "Bilevel NIV should be considered when the pH is 7.35 or less, the PaCO2 is more than 45 mm Hg and the respiratory rate is more than 20 to 24 breaths per minute, despite standard medical therapy. Initial settings are 8 cm H2O inspiratory pressure, which may increase up to 15 cm H2O if needed to aid ventilation, and 3 cm H2O expiratory pressure." },
  { q: "How do you tell that NIV is failing?",
    a: "Obtain an arterial blood gas after two hours of NIV and compare it with baseline. Worsening or unimproved gas exchange and a pH below 7.25 are indications for invasive ventilation." },
  { q: "What is the objective in the early phase of invasive ventilation, and what must not be done?",
    a: "The objective, when the patient is passive, is to prevent dynamic hyperinflation, and the book says do not attempt to normalize blood gases at an early stage." },
  { q: "What are the initial ventilator settings in the early phase?",
    a: "Assist controlled ventilation, volume or pressure, is the preferred initial mode. Tidal volume of around 6 to 8 mL per kg, ventilator rate 8 to 15 breaths per minute, inspiratory flow around 60 L per minute, inspiratory time 0.6 to 1.0 second, PEEP 5 to 10 cmH2O to counterbalance auto-PEEP, and a plateau pressure of 30 cmH2O or less as Figure 44 states. Monitor autoPEEP using an inspiratory or expiratory hold." },
  { q: "What is the objective in the late phase and how are the settings changed?",
    a: "When the patient starts to take spontaneous breaths, the objective is to minimize work of breathing and limit ineffective triggering. Switch the patient to pressure support mode and apply moderate PEEP, which is about 80% of the intrinsic PEEP. In a patient with ineffective triggering, minimize the pressure support so the tidal volume falls to about 6 mL per kg, and increase expiratory sensitivity to shorten the inspiratory time and prolong expiration." },
  { q: "Walk through Figure 44, the ventilation of the COPD patient.",
    a: "Acute respiratory failure: if NIV is contraindicated or NIV fails, start invasive ventilation. Volume controlled ventilation, avoiding dynamic hyperinflation and not attempting to normalize blood gases, with a measured plateau: tidal volume 6 to 8 mL/kg, rate 8 to 15, inspiratory time 0.6 to 1.0 second, PEEP 5 to 10 cmH2O, plateau 30 or less (Figure 44). Monitor expiratory flow to detect hyperinflation, since expiratory flow does not return to zero, and use an inspiratory hold to measure intrinsic PEEP. Then pressure support or assisted control ventilation with a moderate level of PEEP, monitoring ineffective triggering, daily assessment of readiness to wean and consideration of NIV to facilitate weaning, then weaning." },
  { q: "What is the difference between facilitative and preventive NIV?",
    a: "Facilitative NIV is non-invasive ventilation used in a patient who repeatedly failed a spontaneous breathing trial. Preventive NIV is non-invasive ventilation used immediately after extubation to prevent the occurrence of respiratory failure." },
  { q: "What else does the chapter add about weaning, and what does Figure 47 show?",
    a: "High flow nasal oxygen can be used between NIV sessions. Figure 47 runs from a spontaneous breathing trial: if it is successful, NIV as a preventive strategy; if not, NIV as a facilitative strategy; then close monitoring of clinical signs and blood gas analysis; if acute respiratory failure develops and the patient was on NIV, intubate, and if he was not on NIV, use therapeutic NIV and intubate on persistent failure." }
];

window.CH14S_MCQS = [
  { q: "What oxygen saturation is targeted in a COPD exacerbation?",
    o: ["88 to 92%", "94 to 98%", "80 to 85%", "Above 98%"], a: 0,
    why: "The target is a pulse oxygen saturation of 88 to 92% or a PaO2 of 60 to 70 mm Hg." },
  { q: "Oxygenation is adequate but the PaCO2 rises. What does the book say?",
    o: ["Adequate oxygenation must be assured even if it leads to acute hypercapnia", "Reduce the oxygen until the CO2 falls", "Intubate at once", "Stop oxygen entirely"], a: 0,
    why: "The book states that adequate oxygenation, meaning a saturation of 88 to 92%, must be assured even if it leads to acute hypercapnia." },
  { q: "Hypoxemia is not corrected on 4 L/min by nasal cannula. What should you consider?",
    o: ["Pulmonary emboli, ARDS, pulmonary edema or severe pneumonia", "That the oximeter is wrong", "That oxygen is contraindicated", "Nothing, this is expected"], a: 0,
    why: "Inability to correct hypoxemia with a relatively low FiO2 should prompt consideration of those four diagnoses." },
  { q: "Which of these is a criterion for ICU admission?",
    o: ["Hemodynamic instability", "A cough that changed character", "Sputum that increased in volume", "A saturation of 91%"], a: 0,
    why: "The criteria are high-risk comorbidity, hemodynamic instability, and the need for frequent nebulizers or monitoring." },
  { q: "What is the albuterol dose by nebulizer?",
    o: ["2.5 mg diluted to 3 mL", "500 micrograms", "60 to 125 mg", "10 mg"], a: 0,
    why: "Albuterol 2.5 mg diluted to 3 mL via nebulizer, or 4 to 8 inhalations; 500 micrograms is ipratropium." },
  { q: "What is the ipratropium dose and how often?",
    o: ["500 micrograms every four hours", "2.5 mg every two hours", "60 mg every 6 hours", "125 mg once daily"], a: 0,
    why: "Ipratropium 500 micrograms via nebulizer or 4 to 8 inhalations every four hours." },
  { q: "How long do glucocorticoids run, and how are they stopped?",
    o: ["5 to 14 days, and they may be stopped rather than tapered if the patient has substantially recovered", "3 days, always tapered", "28 days, always tapered", "A single dose"], a: 0,
    why: "Duration varies from 5 to 14 days, and the course may be discontinued rather than tapered after substantial recovery." },
  { q: "Which treatment may worsen bronchospasm?",
    o: ["N-acetylcysteine", "Ipratropium", "Albuterol", "Methylprednisolone"], a: 0,
    why: "N-acetylcysteine may worsen bronchospasm; aminophylline lacked added efficacy and nebulized magnesium had no effect." },
  { q: "Which is a contraindication to NIV?",
    o: ["Inability to protect the airway", "A pH of 7.30", "A PaCO2 of 60 mm Hg", "A respiratory rate of 28"], a: 0,
    why: "Contraindications are severely impaired consciousness, inability to clear secretions or protect the airway, and a high aspiration risk; the other three are reasons to start NIV." },
  { q: "When is bilevel NIV considered?",
    o: ["pH 7.35 or less, PaCO2 above 45 mm Hg and rate above 20 to 24 despite standard therapy", "pH below 7.25 only", "Any exacerbation with a saturation below 94%", "PaCO2 above 35 mm Hg"], a: 0,
    why: "All three must hold: pH 7.35 or less, PaCO2 above 45, and a respiratory rate above 20 to 24 despite standard medical therapy." },
  { q: "What are the initial bilevel NIV pressures?",
    o: ["8 cm H2O inspiratory and 3 cm H2O expiratory", "15 and 8", "5 and 5", "20 and 10"], a: 0,
    why: "8 cm H2O inspiratory, which may rise to 15 if needed, and 3 cm H2O expiratory." },
  { q: "Two hours into NIV the pH is 7.20 and the gas exchange has not improved. What next?",
    o: ["Invasive ventilation", "Continue NIV for another six hours", "Increase the expiratory pressure only", "Discharge from ICU"], a: 0,
    why: "Worsening or unimproved gas exchange and a pH below 7.25 are indications for invasive ventilation." },
  { q: "What is the objective in the early passive phase of ventilation?",
    o: ["Prevent dynamic hyperinflation", "Normalize the blood gases", "Achieve a PaCO2 of 40", "Use the highest possible PEEP"], a: 0,
    why: "Prevent dynamic hyperinflation, and do not attempt to normalize blood gases at an early stage." },
  { q: "Which initial setting matches the book for COPD?",
    o: ["Tidal volume 6 to 8 mL/kg, rate 8 to 15, inspiratory time 0.6 to 1.0 sec, PEEP 5 to 10, plateau 30 or less", "Tidal volume 10 mL/kg, rate 20, PEEP 10", "Tidal volume 4 mL/kg, rate 30, PEEP 15", "Pressure support 20 with PEEP 12"], a: 0,
    why: "Tidal volume around 6 to 8 mL/kg, rate 8 to 15, flow around 60 L/min, inspiratory time 0.6 to 1.0 sec, PEEP 5 to 10 to counterbalance auto-PEEP, and a plateau of 30 or less, which is what Figure 44 states." },
  { q: "How is autoPEEP monitored?",
    o: ["With an inspiratory or expiratory hold", "With the peak pressure alone", "With the saturation", "With a chest radiograph"], a: 0,
    why: "The book asks for an inspiratory or expiratory hold, and Figure 14-1 shows expiratory flow that does not return to zero." },
  { q: "In the late phase, what PEEP is applied?",
    o: ["About 80% of the intrinsic PEEP", "5 cmH2O fixed", "20 cmH2O", "No PEEP at all"], a: 0,
    why: "Apply moderate PEEP, which is about 80% of the intrinsic PEEP, and switch to pressure support." },
  { q: "A patient on pressure support has ineffective triggering. What does the book advise?",
    o: ["Minimize the support so tidal volume is about 6 mL/kg and raise expiratory sensitivity", "Raise the support", "Lower the expiratory sensitivity", "Increase the PEEP to 15"], a: 0,
    why: "Minimize the pressure support to bring the tidal volume to about 6 mL/kg, and increase expiratory sensitivity to shorten inspiration and prolong expiration." },
  { q: "What is preventive NIV?",
    o: ["NIV started immediately after extubation to prevent respiratory failure", "NIV used when spontaneous breathing trials repeatedly fail", "NIV given only at night at home", "NIV during a cardiac arrest"], a: 0,
    why: "Preventive NIV is immediate post-extubation; NIV after repeated failed trials is facilitative NIV." },
  { q: "What can be used between NIV sessions during weaning?",
    o: ["High flow nasal oxygen", "A Venturi mask at 60%", "Non-rebreather at 15 L/min", "Nothing at all"], a: 0,
    why: "High flow nasal oxygen can be used between NIV sessions." }
];

window.CH14S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 68-year-old man with COPD comes in with three days of worse cough, thicker sputum and breathlessness. His saturation is 82% on room air, his respiratory rate is 30, and his arterial blood gas on 2 L by nasal cannula shows pH 7.28, PaCO2 68 mm Hg and PaO2 52 mm Hg.",
    "He is drowsy but rousable and can cough."
  ],
  steps: [
    { q: "Step 1. What oxygen target do you set, and what would you accept as a cost of reaching it?",
      o: [
        {"t": "A saturation of 88 to 92% or a PaO2 of 60 to 70 mm Hg, and acute hypercapnia is acceptable if that is what it takes", "ok": true, "why": "Correct. The book's target is 88 to 92% or PaO2 60 to 70 mm Hg, and adequate oxygenation must be assured even if it leads to acute hypercapnia."},
        {"t": "A saturation of 98%, whatever the CO2 does", "why": "Wrong. That is far above the COPD target and risks more hypercapnia without benefit."},
        {"t": "No oxygen at all, because of the CO2", "why": "Wrong. He is hypoxemic at 82% and adequate oxygenation must be assured."},
        {"t": "A saturation of 85%, to protect the CO2", "why": "Wrong. 85% is below the target range and is not adequate oxygenation."}
      ]},
    { q: "Step 2. Which tests does the chapter ask for at this point?",
      o: [
        {"t": "Continuous pulse oximetry, an arterial blood gas, a portable chest radiograph, full blood count and electrolytes with BUN and creatinine, and an ECG", "ok": true, "why": "Correct. Those are the chapter's diagnostic tests, with troponin or BNP added if the diagnosis is uncertain."},
        {"t": "Only a chest radiograph", "why": "Wrong. The blood gas, the bloods and the ECG are all part of the workup."},
        {"t": "A CT pulmonary angiogram in every patient", "why": "Wrong. The chapter does not ask for it routinely; it asks you to consider pulmonary emboli when hypoxemia does not correct on a low FiO2."},
        {"t": "Sputum culture only", "why": "Wrong. Culture is not in the chapter's diagnostic list."}
      ]},
    { q: "Step 3. Which drug treatment do you start?",
      o: [
        {"t": "Albuterol 2.5 mg in 3 mL by nebulizer, ipratropium 500 micrograms every four hours, and intravenous methylprednisolone 60 to 125 mg every 6 to 12 hours", "ok": true, "why": "Correct. Those are the three agents the book gives, with steroids for 5 to 14 days."},
        {"t": "Nebulized magnesium added to salbutamol", "why": "Wrong. Nebulized magnesium had no effect when added to nebulized salbutamol."},
        {"t": "Aminophylline infusion", "why": "Wrong. Aminophylline failed to show efficacy beyond that of an inhaled bronchodilator."},
        {"t": "N-acetylcysteine for the sputum", "why": "Wrong. N-acetylcysteine may worsen bronchospasm."}
      ]},
    { q: "Step 4. Does he qualify for bilevel NIV, and with what settings?",
      o: [
        {"t": "Yes: pH 7.28, PaCO2 68 and a rate of 30, so start 8 cm H2O inspiratory and 3 cm H2O expiratory, going up to 15 inspiratory if needed", "ok": true, "why": "Correct. All three criteria hold, and those are the initial settings."},
        {"t": "No, because he is drowsy", "why": "Wrong. Drowsiness is not one of the listed contraindications unless consciousness is severely impaired; he is rousable and can cough."},
        {"t": "Yes, but start at 15 and 8 cm H2O", "why": "Wrong. 15 is the ceiling for the inspiratory pressure, not the starting point."},
        {"t": "No, NIV is only for a pH below 7.20", "why": "Wrong. The criterion is a pH of 7.35 or less with a PaCO2 above 45 and a raised rate."}
      ]},
    { q: "Step 5. Two hours later he is more drowsy, the pH is 7.19 and the PaCO2 is 80. What now?",
      o: [
        {"t": "Intubate and start invasive ventilation", "ok": true, "why": "Correct. Worsening gas exchange with a pH below 7.25 is an indication for invasive ventilation, and severely impaired consciousness is an NIV contraindication."},
        {"t": "Continue NIV and recheck in six hours", "why": "Wrong. A pH below 7.25 with worsening gas exchange is an indication to intubate."},
        {"t": "Increase the oxygen to 15 L/min by mask", "why": "Wrong. That does not treat the ventilation failure and pushes the CO2 higher."},
        {"t": "Give bicarbonate and observe", "why": "Wrong. The chapter's answer to this picture is invasive ventilation."}
      ]},
    { q: "Step 6. On the ventilator in the early passive phase, which settings and which rule?",
      o: [
        {"t": "Tidal volume 6 to 8 mL/kg, rate 8 to 15, inspiratory time 0.6 to 1.0 sec, PEEP 5 to 10, plateau 30 or less, and do not chase a normal blood gas", "ok": true, "why": "Correct. The objective is to prevent dynamic hyperinflation, not to normalize the gases, and autoPEEP is watched with a hold."},
        {"t": "Tidal volume 10 mL/kg and a rate of 20 to bring the CO2 down fast", "why": "Wrong. That risks dynamic hyperinflation, which is the thing the chapter tells you to prevent."},
        {"t": "PEEP 12 to recruit the lung", "why": "Wrong. The book asks for PEEP of 5 to 10 cmH2O to counterbalance auto-PEEP, and does not normalize the gases."},
        {"t": "Shorten the expiratory time to fit more breaths", "why": "Wrong. The expiratory time is prolonged, with a long inspiratory time of 0.6 to 1.0 sec at a rate of 8 to 15, so the lung can empty."}
      ]},
    { q: "Step 7. He starts triggering and the team switches to pressure support. What do you watch, and what does the book do about ineffective triggering?",
      o: [
        {"t": "Minimize the support so the tidal volume is about 6 mL/kg, raise expiratory sensitivity, keep PEEP at about 80% of the intrinsic PEEP, and assess readiness to wean daily", "ok": true, "why": "Correct. Those are the late-phase moves, with daily readiness to wean and NIV considered to facilitate weaning."},
        {"t": "Raise the support until he stops triggering altogether", "why": "Wrong. The aim is to minimize work of breathing while limiting ineffective triggering, not to over-support him."},
        {"t": "Drop PEEP to zero and extubate", "why": "Wrong. Moderate PEEP of about 80% of the intrinsic PEEP is applied in this phase."},
        {"t": "Keep him fully controlled until the CO2 is normal", "why": "Wrong. The late phase begins when he takes spontaneous breaths, and the blood gases are not normalized by force."}
      ]}
  ]
};
