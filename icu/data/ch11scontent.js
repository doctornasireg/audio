/* Chapter 11 - Acute respiratory failure management, built from the book pages 100 to 107.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH11S_DEFS = [
  { term: "Non-invasive ventilation", page: "p106",
    text: "Non-invasive ventilation is a means to support failing respiratory function by delivering oxygen enriched gas under pressure without requiring endotracheal intubation" },
  { term: "The ROX index", page: "p104",
    text: "ROX index = SpO2/FiO2/Respiratory rate" },
  { term: "Optimal NIV", page: "p106",
    text: "Optimal NIV is the lowest pressure and lowest FiO2 that achieve SaO2 of 90% or PaO2 of 60mmHg without further clinical deterioration." },
  { term: "The HFNO target", page: "p104",
    text: "Adjust FiO2 to keep SpO2 between 90%-97%" },
  { term: "Target SpO2 at risk of type II failure", page: "p100",
    text: "Target SPO2 will be from 90-92%" },
  { term: "Target SpO2 not at risk of type II failure", page: "p100",
    text: "Target SPO2 will be from 92-96%" }
];

window.CH11S_RECALL = [
  { q: "What are the first two questions of Figure 11-1, and what does each answer do?",
    a: "The first question is whether the patient needs immediate intubation: if yes, intubate. If no, the second question is whether the patient is at risk of type II hypercapnic respiratory failure, and the answer sets the target saturation and the pathway." },
  { q: "Walk through the pathway for the patient at risk of type II hypercapnic respiratory failure.",
    a: "The target SpO2 is 90 to 92%. If the SpO2 is 88% or more on room air, continue monitoring. If it is below 88% on room air, start low FiO2, for example Venturi 28% or nasal 1 to 2 litres per minute, and withdraw an arterial blood gas after 30 minutes. If the pH is 7.3 or more, continue oxygen therapy; if the pH is below 7.30 with a PaCO2 above 45 mm Hg, start non-invasive ventilation. Evaluate the patient for improvement in clinical and laboratory markers, and intubate if the patient deteriorates." },
  { q: "Walk through the pathway for the patient not at risk of type II failure.",
    a: "The target SpO2 is 92 to 96%. If the SpO2 is 92% or more on room air, continue monitoring. If it is below 92% on room air, start nasal cannulae or a simple face mask and withdraw an arterial blood gas after 30 minutes. If the SpO2 stays below 92% with a face mask at 10 litres or more and or there is respiratory distress, start high flow nasal cannula or non-invasive ventilation. In either case, intubate the patient if there is any sign of deterioration." },
  { q: "List the indications for intubation and mechanical ventilation.",
    a: "Cardiac or respiratory arrest; tachypnea or bradypnea with respiratory fatigue or impending arrest; acute respiratory acidosis; refractory hypoxemia; inability to protect the airway associated with depressed levels of consciousness; shock associated with excessive respiratory work; inability to clear secretions with impaired gas exchange or excessive respiratory work; and newly diagnosed neuromuscular disease." },
  { q: "Which patients are at risk of hypercapnic respiratory failure?",
    a: "Moderate to severe COPD, severe chest wall or spine disease such as kyphoscoliosis, severe obesity, cystic fibrosis, and bronchiectasis." },
  { q: "Walk through Table 11-1, oxygen therapy in the critically ill patient.",
    a: "Conditions that may benefit from a high SpO2 of 100% are pneumothorax, carbon monoxide poisoning and sickle cell disease. Conditions that may not get benefit from oxygen supplementation are metabolic and renal disorder, where most do not require oxygen and tachypnea may be due to acidosis; severe anemia, where most anemic patients do not require oxygen therapy; and patients with minor pulmonary embolism, who are not hypoxemic and do not require oxygen. Conditions that may be harmed by oxygen supplementation are non-hypoxemic patients, acute coronary syndrome, acute stroke, poisoning with bleomycin, and the fetus when the mother is not hypoxemic." },
  { q: "Walk through Table 11-2, the non-invasive oxygen strategies guideline.",
    a: "Acute hypoxemic respiratory failure: high flow nasal oxygen is preferred over conventional oxygen therapy, and high flow nasal oxygen is preferred over non-invasive ventilation. Postoperative patient at low risk of respiratory complication: either conventional oxygen therapy or high flow nasal oxygen. Postoperative patient at high risk of respiratory complication: either non-invasive ventilation or high flow nasal oxygen. Post extubation in a non-surgical patient at low risk of extubation failure: high flow nasal oxygen over conventional oxygen therapy. Post extubation in a non-surgical patient at high risk of extubation failure: either non-invasive ventilation or high flow nasal oxygen. Acute hypercapnic respiratory failure: a trial of non-invasive ventilation before high flow nasal oxygen." },
  { q: "What is the algorithm for clinical use of high flow nasal oxygen?",
    a: "The patient has an SpO2 below 94% with a face mask at 10 litres or more and or respiratory distress. Check for the criteria of need of intubation; if the criteria are met, intubate, and if they are not met, start high flow nasal oxygen." },
  { q: "How is high flow nasal oxygen adjusted, and what does the ROX index say at 2, 6 and 12 hours?",
    a: "Adjust FiO2 to keep the SpO2 between 90% and 97%, keep the flow rate at 40 to 60 litres per minute, and monitor the ROX index at 2, 6 and 12 hours. A ROX index of 4.88 or more after 2, 6 and 12 hours is a sign of clinical success, less likely to be intubated. A ROX index below 2.85 at 2 hours, below 3.47 at 6 hours and below 3.85 at 12 hours is a sign of failure and the need for intubation. A ROX index between 2.85 and 4.87 at 2 hours, 3.47 and 4.87 at 6 hours and 3.85 and 4.87 at 12 hours is borderline: increase support, flow and or FiO2, and re-evaluate the dynamic ROX index after 30 minutes." },
  { q: "How do you wean a patient from high flow nasal oxygen?",
    a: "First decrease FiO2 to keep the SpO2 at 90% to 97%. When the FiO2 is below 40%, decrease the flow rate by 5 litres per minute every 2 hours. When the flow rate is below 30 litres per minute and the FiO2 is 0.3 or less, stop high flow nasal oxygen and switch to a Venturi mask." },
  { q: "Walk through Figure 11-3, the high flow nasal oxygen protocol.",
    a: "Start at a flow of 60 litres per minute and adjust FiO2 to keep the SpO2 at 90% to 97%, then calculate the ROX index at 2, 6 and 12 hours. Below 2.85 at 2 hours, below 3.47 at 6 hours and below 3.85 at 12 hours, consider intubation. In the borderline band, increase support and re-evaluate in 30 minutes; if the change in ROX is 0.5 or more, continue monitoring, and if it is below 0.5, consider intubation. Weaning runs the flow from 60 down to 30 litres per minute, with FiO2 from 100% down to 30%, decreasing the flow rate by 5 litres per minute every 2 hours while monitoring the respiratory rate and breathing pattern, then removing high flow and starting Venturi at 10 litres per minute." },
  { q: "Walk through Table 11-3, the indications and contraindications of non-invasive ventilation.",
    a: "Indicated: COPD exacerbation with a pH below 7.35 and a PaCO2 above 45 mm Hg; cardiogenic pulmonary edema; acute respiratory failure in the immunocompromised; acute respiratory failure in the postoperative setting; acute respiratory failure following chest trauma; and preventing respiratory failure post-extubation in a high-risk patient. Not recommended: a COPD patient with hypercapnia who is not acidotic; acute respiratory failure due to asthma; de novo acute respiratory failure, for example pneumonia; preventing respiratory failure post extubation in a non-high-risk patient; and treatment of respiratory failure that develops post extubation. Contraindicated: apnea; unable to cooperate; acute stroke; need for airway protection from coma, seizure or vomiting; acute circulatory failure; copious secretions; and recent facial, esophageal or gastric surgery." },
  { q: "How is non-invasive ventilation started and titrated, and what is optimal?",
    a: "For a patient with respiratory acidosis the initial settings are pressure support 7 to 10 cm H2O and PEEP 5 to 8 cm H2O. For a patient with hypoxemia the initial settings are CPAP or PEEP 5 to 8 cm H2O. Optimal NIV is the lowest pressure and lowest FiO2 that achieve an SaO2 of 90% or a PaO2 of 60 mm Hg without further clinical deterioration." },
  { q: "What predicts failure of non-invasive ventilation?",
    a: "An SpO2 to FiO2 ratio below 120 or a worsening trend; a PaO2 to FiO2 ratio below 150 to 200 or a worsening trend; an exhaled tidal volume after 1 hour of NIV of 9.5 mL per kg or more; and a HACOR score after 1 hour of NIV of 5 or more." },
  { q: "Walk through Figure 11-4, the non-invasive ventilation protocol.",
    a: "The patient is sorted into indicated, not recommended and contraindicated. If NIV is contraindicated and intubation is indicated, intubate. Otherwise choose the appropriate interface, face mask or helmet, and the appropriate mode, pressure support or CPAP. A face mask allows PEEP to recruit lung and pressure support to unload the respiratory muscle, and it allows monitoring of tidal volume, but it brings air leak, difficult cough, pressure ulcer and poor tolerability. A helmet allows the same recruitment and unloading with good tolerability, but the tidal volume cannot be measured and upper limb edema with venous thrombosis can occur. With pressure support the settings are 7 to 10 cm H2O with PEEP 5 to 8 cm H2O for a face mask, and 10 to 12 cm H2O with PEEP 10 to 12 cm H2O for a helmet. With CPAP the settings are PEEP 5 to 8 cm H2O for a face mask and 10 to 12 cm H2O for a helmet. If the patient fails, intubate; if there is high air leak or poor comfort, or the goal is not achieved, optimize the interface and the mode." }
];

window.CH11S_MCQS = [
  { q: "What is the target SpO2 for a patient at risk of type II hypercapnic respiratory failure?",
    o: ["88% to 90%", "90% to 92%", "92% to 96%", "96% to 100%"], a: 1,
    why: "The patient at risk of type II failure is targeted at 90% to 92%; the patient not at risk is targeted at 92% to 96%." },
  { q: "What is the target SpO2 for a patient not at risk of type II failure?",
    o: ["90% to 92%", "92% to 96%", "94% to 98%", "96% to 100%"], a: 1,
    why: "The target is 92% to 96%." },
  { q: "In the patient at risk of type II failure who is below 88% on room air, what do you do next?",
    o: ["Intubate immediately", "Start low FiO2, Venturi 28% or nasal 1 to 2 litres, and take blood gases after 30 minutes", "Start non-invasive ventilation at once", "Give 100% oxygen by mask"], a: 1,
    why: "Start low FiO2 and withdraw an arterial blood gas after 30 minutes; the pH and PaCO2 then decide between oxygen therapy and non-invasive ventilation." },
  { q: "Which blood gas result sends the at-risk patient on to non-invasive ventilation?",
    o: ["pH 7.3 or more", "pH below 7.30 with PaCO2 above 45 mm Hg", "pH below 7.30 with normal PaCO2", "PaCO2 above 45 mm Hg with a normal pH"], a: 1,
    why: "pH below 7.30 with a PaCO2 above 45 mm Hg starts non-invasive ventilation; a pH of 7.3 or more continues oxygen therapy." },
  { q: "Which patient is NOT at risk of hypercapnic respiratory failure?",
    o: ["Moderate to severe COPD", "Kyphoscoliosis", "Severe obesity", "A patient with acute pulmonary embolism and a normal saturation"], a: 3,
    why: "The listed risks are moderate to severe COPD, severe chest wall or spine disease, severe obesity, cystic fibrosis and bronchiectasis." },
  { q: "Which is an indication for intubation and mechanical ventilation?",
    o: ["Acute respiratory acidosis", "Mild pulmonary embolism", "A HACOR score of 2 after 1 hour of NIV", "An SpO2 of 94% on room air"], a: 0,
    why: "Indications include cardiac or respiratory arrest, tachypnea or bradypnea with fatigue, acute respiratory acidosis, refractory hypoxemia, inability to protect the airway, shock with excessive respiratory work, inability to clear secretions, and newly diagnosed neuromuscular disease." },
  { q: "Which condition may benefit from a high SpO2 of 100%?",
    o: ["Acute stroke", "Carbon monoxide poisoning", "Acute coronary syndrome", "Severe anemia"], a: 1,
    why: "Pneumothorax, carbon monoxide poisoning and sickle cell disease may benefit; acute coronary syndrome and acute stroke may be harmed." },
  { q: "Which patient may be harmed by oxygen supplementation?",
    o: ["A patient with a pneumothorax", "A patient with sickle cell disease", "A non-hypoxemic patient", "A patient with carbon monoxide poisoning"], a: 2,
    why: "Oxygen may be harmful in non-hypoxemic patients, acute coronary syndrome, acute stroke, bleomycin poisoning, and the fetus when the mother is not hypoxemic." },
  { q: "In acute hypoxemic respiratory failure, which modality does Table 11-2 prefer?",
    o: ["Conventional oxygen therapy", "High flow nasal oxygen over both conventional oxygen and non-invasive ventilation", "Non-invasive ventilation", "Intubation"], a: 1,
    why: "High flow nasal oxygen is preferred over conventional oxygen therapy and over non-invasive ventilation." },
  { q: "In acute hypercapnic respiratory failure, what does Table 11-2 recommend?",
    o: ["A trial of non-invasive ventilation before high flow nasal oxygen", "High flow nasal oxygen alone", "Conventional oxygen therapy", "Immediate intubation"], a: 0,
    why: "A trial of non-invasive ventilation comes before high flow nasal oxygen." },
  { q: "At what point does a patient qualify for high flow nasal oxygen in the algorithm?",
    o: ["SpO2 below 94% with a face mask at 10 litres or more, or respiratory distress", "SpO2 below 90% on room air", "PaCO2 above 45 mm Hg", "pH below 7.35"], a: 0,
    why: "An SpO2 below 94% with a face mask at 10 litres or more and or respiratory distress, once the criteria for intubation are not met." },
  { q: "What ROX index at 2 hours indicates clinical success?",
    o: ["2.85 or more", "3.47 or more", "4.88 or more", "6.0 or more"], a: 2,
    why: "A ROX index of 4.88 or more after 2, 6 and 12 hours is a sign of success; below 2.85 at 2 hours is failure." },
  { q: "What ROX index at 6 hours indicates the need for intubation?",
    o: ["Below 2.85", "Below 3.47", "Below 4.88", "Below 5.5"], a: 1,
    why: "Failure is below 2.85 at 2 hours, below 3.47 at 6 hours and below 3.85 at 12 hours." },
  { q: "What flow rate is used while adjusting high flow nasal oxygen?",
    o: ["20 to 30 litres per minute", "30 to 40 litres per minute", "40 to 60 litres per minute", "60 to 80 litres per minute"], a: 2,
    why: "Flow is kept at 40 to 60 litres per minute, with FiO2 adjusted to keep the SpO2 at 90% to 97%." },
  { q: "When weaning from high flow nasal oxygen, when do you switch to a Venturi mask?",
    o: ["When the flow is below 30 litres per minute and the FiO2 is 0.3 or less", "When the flow is below 60 litres per minute", "As soon as the FiO2 is below 40%", "After 12 hours of therapy"], a: 0,
    why: "Flow is reduced by 5 litres per minute every 2 hours once the FiO2 is below 40%, and high flow stops when the flow is below 30 litres per minute with FiO2 0.3 or less." },
  { q: "What are the initial settings for a patient with respiratory acidosis on non-invasive ventilation?",
    o: ["Pressure support 7 to 10 cm H2O with PEEP 5 to 8 cm H2O", "Pressure support 10 to 12 cm H2O with PEEP 10 to 12 cm H2O", "CPAP 5 to 8 cm H2O", "CPAP 10 to 12 cm H2O"], a: 0,
    why: "Respiratory acidosis starts at pressure support 7 to 10 with PEEP 5 to 8; hypoxemia starts at CPAP or PEEP 5 to 8." },
  { q: "Which is a contraindication to non-invasive ventilation?",
    o: ["Cardiogenic pulmonary edema", "Copious secretions", "COPD exacerbation with pH below 7.35", "Respiratory failure after chest trauma"], a: 1,
    why: "Copious secretions are contraindicated, along with apnea, inability to cooperate, acute stroke, need for airway protection, acute circulatory failure and recent facial, esophageal or gastric surgery." },
  { q: "Which finding after 1 hour of non-invasive ventilation predicts its failure?",
    o: ["A HACOR score of 5 or more", "An SpO2 of 94%", "A PaO2 of 80 mm Hg", "A respiratory rate of 18"], a: 0,
    why: "Predictors are SpO2/FiO2 below 120, PaO2/FiO2 below 150 to 200, exhaled tidal volume 9.5 mL per kg or more, and HACOR 5 or more, each after 1 hour or with a worsening trend." }
];

window.CH11S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 68-year-old man with moderate to severe COPD is admitted with a two-day history of fever and purulent sputum. He is drowsy but rousable, his respiratory rate is 28 per minute, and his oxygen saturation is 82% on room air.",
    "His arterial blood gases on room air show a PaO2 of 48 mm Hg, a PaCO2 of 62 mm Hg and a pH of 7.22.",
    "His chest x-ray shows a right lower lobe opacity."
  ],
  steps: [
    { q: "Step 1. He is at risk of type II hypercapnic respiratory failure. What is his target saturation, and what do you start?",
      o: [
        {"t": "Target 90% to 92%, and start low FiO2 such as Venturi 28% or nasal 1 to 2 litres per minute, with blood gases after 30 minutes", "ok": true, "why": "Correct. At risk of type II failure the target is 90% to 92%, and below 88% on room air you start low FiO2 and withdraw an arterial blood gas after 30 minutes."},
        {"t": "Target 92% to 96%, and start a simple face mask at 10 litres", "why": "Wrong. That is the pathway for the patient not at risk of type II failure."},
        {"t": "Target 94% to 98%, and start high flow nasal oxygen straight away", "why": "Wrong. High flow nasal oxygen comes later, and the target range is different."},
        {"t": "Give 100% oxygen and reassess in an hour", "why": "Wrong. A high FiO2 in a CO2 retainer risks worsening the hypercapnia and the acidosis."}
      ]},
    { q: "Step 2. The repeat gases after 30 minutes show a pH of 7.22 and a PaCO2 of 62 mm Hg. What is the next step?",
      o: [
        {"t": "Start non-invasive ventilation, because the pH is below 7.30 with a PaCO2 above 45 mm Hg", "ok": true, "why": "Correct. That is exactly the branch that starts NIV; a pH of 7.3 or more would have continued oxygen therapy."},
        {"t": "Continue oxygen therapy and repeat the gases in 2 hours", "why": "Wrong. Continuing oxygen with an acidotic hypercapnic patient misses the NIV branch."},
        {"t": "Intubate him now", "why": "Wrong. He is rousable and has no indication for immediate intubation yet; NIV comes first."},
        {"t": "Start high flow nasal oxygen", "why": "Wrong. In acute hypercapnic respiratory failure a trial of NIV comes before high flow nasal oxygen."}
      ]},
    { q: "Step 3. What initial NIV settings do you use, and what counts as the goal?",
      o: [
        {"t": "Pressure support 7 to 10 cm H2O with PEEP 5 to 8 cm H2O, aiming at the lowest pressure and lowest FiO2 that give SaO2 90% or PaO2 60 mm Hg without deterioration", "ok": true, "why": "Correct. That is the respiratory acidosis starting point and the definition of optimal NIV."},
        {"t": "Pressure support 10 to 12 with PEEP 10 to 12", "why": "Wrong. Those are the helmet settings."},
        {"t": "CPAP 5 to 8 cm H2O only", "why": "Wrong. CPAP or PEEP 5 to 8 is the starting point for hypoxemia, not for respiratory acidosis."},
        {"t": "Whatever gives an SpO2 of 100%", "why": "Wrong. Optimal is the lowest pressure and lowest FiO2 that reach the target without deterioration."}
      ]},
    { q: "Step 4. After 1 hour he is more drowsy, his respiratory rate is 34, and his HACOR score is 6. What does that mean?",
      o: [
        {"t": "A predictor of NIV failure, so he needs intubation", "ok": true, "why": "Correct. A HACOR score of 5 or more after 1 hour of NIV predicts failure, as do SpO2/FiO2 below 120, PaO2/FiO2 below 150 to 200 and an exhaled tidal volume of 9.5 mL per kg or more."},
        {"t": "NIV is working and should continue unchanged", "why": "Wrong. A HACOR of 6 is a failure predictor, not success."},
        {"t": "He needs a helmet interface instead", "why": "Wrong. Interface choice does not overturn a failure predictor with worsening drowsiness."},
        {"t": "He needs a higher target saturation", "why": "Wrong. Raising the target in a CO2 retainer does not treat the failure."}
      ]},
    { q: "Step 5. Which finding on this admission would have made NIV the wrong choice from the start?",
      o: [
        {"t": "Copious secretions he cannot clear, or inability to protect the airway", "ok": true, "why": "Correct. Copious secretions, apnea, inability to cooperate, acute stroke, need for airway protection, acute circulatory failure and recent facial, esophageal or gastric surgery are contraindications."},
        {"t": "A pH below 7.35 with a PaCO2 above 45 mm Hg", "why": "Wrong. That is the indication, not a contraindication."},
        {"t": "A right lower lobe opacity", "why": "Wrong. Pneumonia is a cause of the failure, not a contraindication to NIV."},
        {"t": "A COPD diagnosis", "why": "Wrong. COPD exacerbation is the classic indication."}
      ]},
    { q: "Step 6. A second patient, not at risk of type II failure, stays below 92% on a simple face mask at 10 litres. What do you do?",
      o: [
        {"t": "Start high flow nasal oxygen or non-invasive ventilation, and intubate if there is any sign of deterioration", "ok": true, "why": "Correct. Below 92% on a face mask at 10 litres or more, with respiratory distress, high flow nasal cannula or NIV follows; deterioration means intubation."},
        {"t": "Increase the face mask to 15 litres and wait", "why": "Wrong. The algorithm moves on to high flow or NIV at that point."},
        {"t": "Reduce the target to 88%", "why": "Wrong. The target for this patient is 92% to 96%."},
        {"t": "Start non-invasive ventilation only if the PaCO2 rises", "why": "Wrong. The hypoxemic pathway does not wait for CO2 retention."}
      ]},
    { q: "Step 7. On high flow nasal oxygen, his ROX index is 2.4 at 2 hours. What does that tell you, and what is the alternative reading if it had been 3.5?",
      o: [
        {"t": "Below 2.85 at 2 hours is failure and he needs intubation; 3.5 would have been borderline, so increase support and recheck the ROX index after 30 minutes", "ok": true, "why": "Correct. Below 2.85 at 2 hours is a failure sign, and the borderline band from 2.85 to 4.87 calls for more support and a dynamic ROX check after 30 minutes."},
        {"t": "Both values mean success", "why": "Wrong. Success is 4.88 or more."},
        {"t": "Both values mean failure", "why": "Wrong. 3.5 sits in the borderline band, not in failure."},
        {"t": "The ROX index only applies at 12 hours", "why": "Wrong. It is read at 2, 6 and 12 hours, with a different threshold for each."}
      ]}
  ]
};
