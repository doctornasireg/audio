/* Chapter 10 - Acute dyspnea and hypoxemia, built from the book pages 90 to 98.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH10S_DEFS = [
  { term: "Hypoxemia", page: "p90",
    text: "Hypoxemia is defined as arterial oxygen tension PaO2 below normal value. The normal PaO2 ranges from 90-110 mmHg" },
  { term: "Hypercapnia", page: "p90",
    text: "Hypercapnia is defined as arterial CO2 tension (PaCO2) > 45 mmHg" },
  { term: "The alveolar gas equation", page: "p91",
    text: "PAO2 = FiO2 (Patm - PH2O) - PaCO2/R" },
  { term: "The alveolar arterial gradient", page: "p91",
    text: "A-a gradient = PAO2 -PaO2" },
  { term: "The expected A-a gradient", page: "p91",
    text: "Age/4+4+7 mmHg per 10% rise of FiO2 above 21%" },
  { term: "The P/F ratio", page: "p91",
    text: "Ratio of PaO2 to FiO2" },
  { term: "Type I respiratory failure", page: "p98",
    text: "Type I respiratory failure PaO2<60 mmHg (Figure 10-5)" },
  { term: "Type II respiratory failure", page: "p98",
    text: "Type II respiratory failure PaCO2>50 mmHg (Figure 10-5)" }
];

window.CH10S_RECALL = [
  { q: "How are hypoxemia and hypercapnia defined, and what is the normal arterial oxygen tension?",
    a: "Hypoxemia is defined as arterial oxygen tension PaO2 below normal value, and the normal PaO2 ranges from 90 to 110 mm Hg. Hypercapnia is defined as arterial CO2 tension, PaCO2, above 45 mm Hg." },
  { q: "Where can the cause of acute dyspnea and hypoxemia lie, and what groups does Figure 10-1 sort them into?",
    a: "Dyspnea and hypoxia occur frequently in hospitalized patients, and the cause may be in the respiratory, cardiac, or outside the cardiopulmonary system. The figure sorts causes into respiratory, which is airways, alveoli and vessels; musculoskeletal, which is diaphragm dysfunction and abdominal pressure; cardiac, which is myocardial infarction, arrhythmias, pericardial disease and valvular disease; and the three As, which are anxiety, acidosis metabolic and respiratory, and anemia." },
  { q: "Walk through the airway and alveolar causes in that figure.",
    a: "Airways: anaphylaxis, angioedema, mucus plugging, airway stenosis, bronchoconstriction in COPD and asthma. Alveoli: things that fill alveoli and things that collapse alveoli. Filling is blood in diffuse alveolar hemorrhage, pus in pneumonia, water in edema; collapse is atelectasis and the pleural process of blood, pus, water and air. The vessels hold pulmonary embolism." },
  { q: "How is the alveolar oxygen tension calculated, and what are the four constants in the equation?",
    a: "PAO2 equals FiO2 multiplied by the difference between atmospheric pressure and water vapour pressure, minus PaCO2 divided by R. FiO2 is the fraction of inspired oxygen, atmospheric pressure is 760 mm Hg, water vapour pressure is 47 mm Hg, and R is the respiratory quotient, 0.8." },
  { q: "How is the A-a gradient calculated and interpreted?",
    a: "The alveolar arterial gradient is the arterial oxygen tension subtracted from the alveolar oxygen tension, PAO2 minus PaO2. It is elevated in V/Q mismatch, diffusion limitation and shunt, and normal in hypoventilation and low FiO2." },
  { q: "What is the expected A-a gradient, and what is a normal P/F ratio?",
    a: "The expected A-a gradient is age divided by 4, plus 4, plus 7 mm Hg per 10% rise of FiO2 above 21%. The P/F ratio is the ratio of PaO2 to FiO2, and a normal P/F is 400 to 500." },
  { q: "What can the P/F ratio not do?",
    a: "The P/F ratio alone cannot distinguish hypoxemia due to alveolar hypoventilation, which comes with a high PaCO2, from other causes such as V/Q mismatch and shunt." },
  { q: "Walk through Figure 10-2, the differential diagnosis of respiratory distress.",
    a: "Is the airway patent? If not, secure the airway. If it is, is the patient hypoxic? If not, consider shock, acidosis, pulmonary embolism and bronchospasm. If hypoxic, what is the PCO2? If it is low, consider pneumonia, ARDS, pulmonary embolism, pulmonary edema and pneumothorax. If it is normal or high, is the A-a gradient increased? If yes, consider fatigue from hypoxia and acute on chronic respiratory failure. If no, is the patient breathing hard? If yes, consider asthma, COPD and pulmonary embolism. If no, consider primary hypoventilation from medication, CNS injury, neuromuscular disease and toxins." },
  { q: "What does the clinical and laboratory approach start with, and which additional investigations may confirm the diagnosis?",
    a: "Physical examination, chest x-ray and oxygen saturation can differentiate between different pulmonary and extrapulmonary pathologies. Additional investigation may be arterial blood gases, troponin for acute coronary syndrome or demand ischemia, D-dimer, complete blood count for anemia, electrocardiogram, echocardiogram for right and left ventricular function and the presence of tamponade, and CT scan to differentiate and identify an alveolar filling process, atelectasis or a pleural process." },
  { q: "Walk through the rows of Figure 10-3, the clinical approach for acute dyspnea and hypoxemia.",
    a: "Bilateral diffuse crackles with diffuse alveolar opacities and low oxygen saturation point to cardiogenic or non-cardiogenic pulmonary edema, depending on whether there are signs of hypovolemia. Bilateral diffuse crackles with diffuse interstitial opacities point to interstitial lung disease. Unilateral focal crackles with a focal opacity point to pneumonia. Bilateral diminished air entry with wheezing and a normal x-ray point to asthma or COPD. Unilateral diminished air entry with an effusion points to pleural effusion. Unilateral diminished air entry with a pneumothorax points to pneumothorax. A normal lung examination with a normal x-ray and normal or low oxygen saturation raises pulmonary embolism, metabolic acidosis, sepsis or anemia." },
  { q: "What does lung sliding mean, and how are A lines and B lines used?",
    a: "Lung sliding present means no pneumothorax. Bilateral A lines in the upper lung field send the examiner to look for right heart dysfunction or acute DVT, which would mean pulmonary embolism; if the right side is normal and there is no DVT, unilateral B lines or consolidation mean pneumonia, and absent B lines mean COPD or bronchospasm, anemia or sepsis, with CT angiography if the probability of pulmonary embolism is still high." },
  { q: "What does absent lung sliding mean on lung ultrasound?",
    a: "With absent lung sliding and a B line present, there is no pneumothorax. With absent lung sliding and no B line, the presence of a lung pulse means atelectasis, the presence of a lung point confirms pneumothorax, and neither lung pulse nor lung point means suspected pneumothorax." },
  { q: "How is cardiogenic pulmonary edema separated from ARDS on ultrasound, using Table 10-1?",
    a: "In cardiogenic ALI the left ventricular function is systolic and or diastolic dysfunction, lung sliding is normal, the pleural line is normal, distribution is homogenous, there is no consolidation, lung pulse is absent and pleural effusion is common. In ARDS left ventricular function is usually normal, lung sliding is reduced or absent, the pleural line is irregular thickened and coarse, often with multiple small anterior subpleural consolidations, distribution spares areas, there is dependent consolidation, lung pulse is present in areas of reduced sliding, and pleural effusion is less common." },
  { q: "What do consolidation and pleural effusion look like on ultrasound?",
    a: "A shred sign or dynamic air bronchogram means pneumonia, and a hypoechoic shadow floating in a large pleural effusion means compressive collapse. A clear anechoic black area is a simple effusion, and a septated hypoechoic area is a complex effusion." },
  { q: "How is type I respiratory failure defined, and how do the causes split?",
    a: "Type I respiratory failure is a PaO2 below 60 mm Hg. With a normal alveolar arterial gradient it is either hypoventilation, which comes with a high PaCO2, or low inspired oxygen when the PaCO2 is normal. With a high alveolar arterial gradient it is V/Q mismatch, as in chronic obstructive pulmonary disease, pulmonary embolism and mild alveolar filling with blood, water or pus; diffusion impairment, as in interstitial lung disease, emphysema and pulmonary vascular disease, or increased cardiac output shortening transit time; or shunt, which is alveolar filling with blood, pus, water or protein, alveolar collapse as in atelectasis and pleural process, or an intracardiac shunt." },
  { q: "How is type II respiratory failure defined, classified and caused?",
    a: "Type II respiratory failure, hypercapnic respiratory failure, is a PaCO2 above 50 mm Hg. Acute type II has a low pH and normal bicarbonate, acute on chronic type II has a low pH and high bicarbonate, and chronic type II has a normal pH and high bicarbonate. Causes are central hypoventilation, asthma, chronic obstructive pulmonary disease, neuromuscular and chest wall disorders such as myopathies, neuropathies, kyphoscoliosis and myasthenia gravis, and obesity hypoventilation syndrome." },
  { q: "What are type III and type IV respiratory failure?",
    a: "Type III is perioperative respiratory failure, from increased atelectasis caused by a decrease in functional residual capacity, and it may result in type I or type II respiratory failure. Its causes are inadequate analgesia, residual anesthesia, increased intra-abdominal pressure, obesity and excessive airway secretion. Type IV is respiratory failure from shock, where any type of shock may cause it, septic, hypovolemic or cardiogenic, through decreased perfusion to the respiratory muscle." }
];

window.CH10S_MCQS = [
  { q: "What is the normal range of PaO2?",
    o: ["60 to 80 mm Hg", "80 to 90 mm Hg", "90 to 110 mm Hg", "110 to 130 mm Hg"], a: 2,
    why: "Hypoxemia is a PaO2 below normal, and the normal PaO2 ranges from 90 to 110 mm Hg." },
  { q: "Which PaCO2 defines hypercapnia?",
    o: ["Above 35 mm Hg", "Above 45 mm Hg", "Above 50 mm Hg", "Above 60 mm Hg"], a: 1,
    why: "Hypercapnia is arterial CO2 tension above 45 mm Hg; type II respiratory failure is defined separately at a PaCO2 above 50 mm Hg." },
  { q: "What is the atmospheric pressure used in the alveolar gas equation?",
    o: ["760 mm Hg", "47 mm Hg", "100 mm Hg", "0.8 mm Hg"], a: 0,
    why: "Atmospheric pressure is 760 mm Hg and water vapour pressure is 47 mm Hg." },
  { q: "What is the respiratory quotient used in the alveolar gas equation?",
    o: ["0.5", "0.8", "1.0", "1.38"], a: 1,
    why: "R, the respiratory quotient, is 0.8." },
  { q: "How is the expected A-a gradient written?",
    o: ["Age divided by 4, plus 4, plus 7 mm Hg per 10% rise of FiO2 above 21%", "Age times 10 mg/L", "Age divided by 2 plus 10", "FiO2 times 5"], a: 0,
    why: "Age/4 + 4 + 7 mm Hg per 10% rise of FiO2 above 21%." },
  { q: "In which conditions is the A-a gradient normal?",
    o: ["V/Q mismatch and shunt", "Diffusion limitation and shunt", "Hypoventilation and low FiO2", "Pneumonia and pulmonary embolism"], a: 2,
    why: "The gradient is elevated in V/Q mismatch, diffusion limitation and shunt, and normal in hypoventilation and low FiO2." },
  { q: "What is a normal P/F ratio?",
    o: ["100 to 200", "200 to 300", "300 to 400", "400 to 500"], a: 3,
    why: "The P/F ratio is PaO2 to FiO2, and normal is 400 to 500." },
  { q: "What can the P/F ratio alone not distinguish?",
    o: ["Hypoventilation from V/Q mismatch and shunt", "Pneumonia from edema", "ARDS from pneumonia", "Type III from type IV failure"], a: 0,
    why: "It cannot distinguish hypoxemia from alveolar hypoventilation, which comes with a high PaCO2, from V/Q mismatch and shunt." },
  { q: "Which PaO2 defines type I respiratory failure?",
    o: ["Below 80 mm Hg", "Below 70 mm Hg", "Below 60 mm Hg", "Below 50 mm Hg"], a: 2,
    why: "Type I respiratory failure is a PaO2 below 60 mm Hg." },
  { q: "Which PaCO2 defines type II respiratory failure?",
    o: ["Above 45 mm Hg", "Above 50 mm Hg", "Above 60 mm Hg", "Above 70 mm Hg"], a: 1,
    why: "Type II respiratory failure is a PaCO2 above 50 mm Hg." },
  { q: "How is acute on chronic type II respiratory failure recognised?",
    o: ["Low pH and normal bicarbonate", "Low pH and high bicarbonate", "Normal pH and high bicarbonate", "High pH and low bicarbonate"], a: 1,
    why: "Acute type II is a low pH with normal bicarbonate, acute on chronic is a low pH with high bicarbonate, and chronic is a normal pH with high bicarbonate." },
  { q: "Absent lung sliding with a lung point means what?",
    o: ["Pneumothorax confirmed", "Atelectasis", "Normal lung", "Pleural effusion"], a: 0,
    why: "With absent sliding and no B line, a lung pulse means atelectasis, a lung point confirms pneumothorax, and neither means suspected pneumothorax." },
  { q: "Which ultrasound feature belongs to ARDS rather than cardiogenic pulmonary edema?",
    o: ["Normal lung sliding", "Homogenous distribution", "Reduced or absent lung sliding", "Common pleural effusion"], a: 2,
    why: "In ARDS lung sliding is reduced or absent, the pleural line is irregular and coarse, distribution spares areas, consolidation is dependent, lung pulse is present and effusion is less common." },
  { q: "A shred sign with a dynamic air bronchogram means what?",
    o: ["Pneumonia", "Simple pleural effusion", "Compressive collapse", "Pneumothorax"], a: 0,
    why: "A shred sign or dynamic air bronchogram means pneumonia; a hypoechoic shadow floating in a large effusion means compressive collapse." },
  { q: "What causes type III respiratory failure?",
    o: ["Shock of any type", "Increased atelectasis from a fall in functional residual capacity", "Central hypoventilation", "An intracardiac shunt"], a: 1,
    why: "Type III is perioperative, from increased atelectasis caused by a decrease in functional residual capacity; shock of any type is type IV." },
  { q: "Which is a cause of type II respiratory failure?",
    o: ["Pulmonary embolism", "Obesity hypoventilation syndrome", "Pneumonia", "Atelectasis"], a: 1,
    why: "Type II causes include central hypoventilation, asthma, COPD, neuromuscular and chest wall disorders, and obesity hypoventilation syndrome." }
];

window.CH10S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 55-year-old man on the ward becomes acutely breathless overnight. His respiratory rate is 30 per minute, his oxygen saturation is 86% on room air, and he is using his accessory muscles.",
    "His chest x-ray is reported as normal, his lung examination is clear, and his electrocardiogram shows sinus tachycardia.",
    "Arterial blood gases on room air show a PaO2 of 52 mm Hg, a PaCO2 of 32 mm Hg and a pH of 7.48."
  ],
  steps: [
    { q: "Step 1. What type of respiratory failure is this, and why?",
      o: [
        {"t": "Type I, because the PaO2 is below 60 mm Hg with a low PaCO2", "ok": true, "why": "Correct. Type I respiratory failure is a PaO2 below 60 mm Hg, and type II needs a PaCO2 above 50 mm Hg."},
        {"t": "Type II, because he is breathless", "why": "Wrong. Type II is a PaCO2 above 50 mm Hg, and his is 32."},
        {"t": "Type III, because he is on a ward", "why": "Wrong. Type III is perioperative respiratory failure."},
        {"t": "Type IV, because his heart rate is high", "why": "Wrong. Type IV comes from shock."}
      ]},
    { q: "Step 2. His PaO2 is 52 mm Hg on room air, so the P/F ratio is about 248. What does that add, and what does it not tell you?",
      o: [
        {"t": "It confirms significant hypoxemia against a normal of 400 to 500, but it cannot tell hypoventilation from V/Q mismatch and shunt on its own", "ok": true, "why": "Correct. A normal P/F is 400 to 500, and the ratio alone cannot distinguish alveolar hypoventilation from V/Q mismatch and shunt."},
        {"t": "It rules out a shunt", "why": "Wrong. The ratio cannot separate shunt from the other causes."},
        {"t": "It proves hypoventilation, because the ratio is low", "why": "Wrong. His PaCO2 is low, which points away from hypoventilation."},
        {"t": "It means nothing without a chest x-ray", "why": "Wrong. It quantifies the hypoxemia; the x-ray is a separate step."}
      ]},
    { q: "Step 3. With a normal chest x-ray and a clear chest, which causes does Figure 10-3 raise?",
      o: [
        {"t": "Pulmonary embolism, metabolic acidosis, sepsis or anemia", "ok": true, "why": "Correct. A normal lung examination with a normal x-ray raises pulmonary embolism, metabolic acidosis, sepsis and anemia."},
        {"t": "Pneumonia and pleural effusion", "why": "Wrong. Those come with focal signs and an abnormal x-ray."},
        {"t": "Cardiogenic pulmonary edema", "why": "Wrong. That shows diffuse alveolar opacities with crackles."},
        {"t": "Pneumothorax", "why": "Wrong. That shows unilateral diminished air entry with a pneumothorax on x-ray."}
      ]},
    { q: "Step 4. You put the ultrasound probe on the chest. Lung sliding is present. What does that rule out, and what do bilateral A lines send you to look for?",
      o: [
        {"t": "Lung sliding present rules out pneumothorax, and bilateral A lines send you to right heart dysfunction or acute DVT, which would mean pulmonary embolism", "ok": true, "why": "Correct. Lung sliding present means no pneumothorax, and bilateral A lines in the upper lung field lead to the search for right heart dysfunction or acute DVT."},
        {"t": "Lung sliding present rules out pulmonary embolism", "why": "Wrong. Sliding rules out pneumothorax; pulmonary embolism is a vascular cause."},
        {"t": "Bilateral A lines mean pneumonia", "why": "Wrong. Pneumonia shows unilateral B lines or consolidation."},
        {"t": "Lung sliding present means atelectasis", "why": "Wrong. Atelectasis appears with absent sliding and a lung pulse."}
      ]},
    { q: "Step 5. The right ventricle is dilated on cardiac ultrasound. What is your leading diagnosis, and what confirms it?",
      o: [
        {"t": "Pulmonary embolism, confirmed by CT angiography if the probability is still high", "ok": true, "why": "Correct. Right heart dysfunction with absent DVT or a positive DVT study points to pulmonary embolism, and CT angiography follows when the probability stays high."},
        {"t": "Pneumonia, confirmed by sputum culture", "why": "Wrong. Pneumonia shows unilateral B lines or consolidation."},
        {"t": "ARDS, confirmed by the P/F ratio alone", "why": "Wrong. The ratio cannot separate the causes, and ARDS shows bilateral B lines with reduced sliding."},
        {"t": "A simple pleural effusion, confirmed by thoracocentesis", "why": "Wrong. That would show a clear anechoic area."}
      ]},
    { q: "Step 6. His PaCO2 is 32 mm Hg and his pH is 7.48. How do you read the acid base picture?",
      o: [
        {"t": "A respiratory alkalosis, from the hyperventilation that goes with type I failure, not a hypoventilation picture", "ok": true, "why": "Correct. Type II failure would show a PaCO2 above 50 mm Hg; here the low PaCO2 with a high pH is the hyperventilation of type I failure."},
        {"t": "Acute type II respiratory failure, because he is breathless", "why": "Wrong. Acute type II has a PaCO2 above 50 mm Hg and a low pH."},
        {"t": "Chronic type II respiratory failure, with a high bicarbonate", "why": "Wrong. Chronic type II has a normal pH with a high bicarbonate, not a high pH."},
        {"t": "A metabolic acidosis", "why": "Wrong. The pH is alkaline and the PaCO2 is low."}
      ]},
    { q: "Step 7. A second patient, two days after major abdominal surgery, is hypoxic with a raised A-a gradient on the second postoperative day. Which type of respiratory failure is this, and what is the mechanism?",
      o: [
        {"t": "Type III, perioperative failure, from increased atelectasis caused by a decrease in functional residual capacity", "ok": true, "why": "Correct. Type III is perioperative respiratory failure from increased atelectasis caused by a decrease in functional residual capacity, and it may result in type I or type II failure."},
        {"t": "Type IV, from septic shock", "why": "Wrong. Type IV is failure from shock; here the mechanism is atelectasis after surgery."},
        {"t": "Type II, because surgery always raises the PaCO2", "why": "Wrong. Type II needs a PaCO2 above 50 mm Hg."},
        {"t": "Primary hypoventilation from a CNS injury", "why": "Wrong. That is a cause within the algorithm, not the perioperative type."}
      ]}
  ]
};
