/* Chapter 17 - Acid base disturbance, built from the book pages 155 to 159.
   Definitions are the book's own sentences and tables. */

window.CH17S_DEFS = [
  { term: "Acidemia and alkalemia", page: "p155",
    text: "Acidemia: pH less than 7.35. Alkalemia: pH more than 7.45" },
  { term: "The primary process", page: "p155",
    text: "Acidemia with PCO2 more than 44 mmHg means respiratory acidosis. Acidemia with HCO3 less than 22 mmol/L means metabolic acidosis. Alkalemia with PCO2 less than 35 mmHg means respiratory alkalosis. Alkalemia with HCO3 more than 26 mmol/L means metabolic alkalosis" },
  { term: "Anion gap", page: "p156, Table 17-1",
    text: "Anion gap. Check the anion gap. This helps narrow down the differential diagnosis. AG equals Na minus (Cl plus HCO3). Corrected AG equals anion gap plus 0.25 times (normal albumin minus measured albumin)" },
  { term: "Delta ratio", page: "p156, Table 17-1",
    text: "Delta gap: delta AG divided by delta HCO3. Ratio equals delta AG divided by delta HCO3 equals anion gap minus 12 over 24 minus HCO3. If more than 2, an associated metabolic alkalosis is present. If less than 1, an associated narrow-anion gap metabolic acidosis is present" },
  { term: "Urinary anion gap", page: "p156, Table 17-1",
    text: "Calculation of urinary anion gap (UAG) is relevant in hyperchloremic metabolic acidosis. UAG equals (Na plus K) minus Cl. Negative UAG: bowel loss of bicarbonate. Positive UAG: renal loss of bicarbonate" },
  { term: "Osmolal gap", page: "p156, Table 17-1",
    text: "Measured osmolality minus calculated osmolality. Measured osmolality equals (2 times Na) plus glucose over 18 plus BUN over 2.8. Osmolal gap more than 10 indicates toxin ingestion" },
  { term: "Winter's formula", page: "p156, Table 17-1",
    text: "If the primary condition is a metabolic disorder apply Winter's formula. If primary condition is metabolic acidosis: predicted PCO2 equals (1.5 times HCO3) plus 8, plus or minus 2. If the primary condition is metabolic alkalosis: predicted PCO2 equals (0.7 times HCO3) plus 21, plus or minus 2" },
  { term: "Compensation times", page: "p155",
    text: "Respiratory system compensates for metabolic process within minutes. Renal system compensates for respiratory process with hours or days" }
];

window.CH17S_RECALL = [
  { q: "What are the first two steps of interpretation?",
    a: "Identify the primary acid base status by the pH, where acidemia is below 7.35 and alkalemia is above 7.45, then identify the primary process driving it." },
  { q: "Which four combinations name the primary process?",
    a: "Acidemia with PCO2 above 44 mmHg is respiratory acidosis. Acidemia with HCO3 below 22 mmol/L is metabolic acidosis. Alkalemia with PCO2 below 35 mmHg is respiratory alkalosis. Alkalemia with HCO3 above 26 mmol/L is metabolic alkalosis." },
  { q: "What is calculated for every patient, whatever the primary process?",
    a: "The anion gap." },
  { q: "How is the anion gap calculated, and how is it corrected?",
    a: "Anion gap equals sodium minus the sum of chloride and bicarbonate. The corrected anion gap equals the anion gap plus 0.25 times the difference between normal albumin and the measured albumin." },
  { q: "What do you check in a high anion gap metabolic acidosis?",
    a: "Lactate, ketone bodies and renal function. If all are normal, check the osmolal gap." },
  { q: "What does the urinary anion gap tell you in a normal anion gap metabolic acidosis?",
    a: "A positive urinary anion gap points to renal causes, and a negative urinary anion gap points to gastrointestinal causes. The urinary anion gap is sodium plus potassium minus chloride." },
  { q: "How is the osmolal gap calculated, and what does it mean?",
    a: "Measured osmolality minus calculated osmolality, where calculated osmolality is 2 times sodium plus glucose over 18 plus BUN over 2.8. A gap above 10 indicates toxin ingestion." },
  { q: "Walk the delta ratio.",
    a: "It is the change in anion gap divided by the change in bicarbonate, calculated as the anion gap minus 12 over 24 minus the bicarbonate. Below 1 means a combined high anion gap and normal anion gap metabolic acidosis. Between 1 and 2 means pure high anion gap metabolic acidosis. Above 2 means combined high anion gap metabolic acidosis with metabolic alkalosis." },
  { q: "How are the causes of respiratory acidosis divided?",
    a: "Into causes that decrease carbon dioxide elimination and causes that increase carbon dioxide production. Decreased elimination is airway obstruction, COPD, asthma and neuromuscular disorder, and increased production is sepsis, overfeeding and hyperthyroidism." },
  { q: "How is metabolic alkalosis classified?",
    a: "It is associated with either gastrointestinal or renal loss of hydrogen ion, and is classified into chloride responsive and non-responsive. Intravenous fluid rich in chloride corrects the chloride responsive type. Gastrointestinal loss is vomiting, nasogastric drainage, and diuretics act on the renal side, with hypokalemia, correction and alkali as other causes." },
  { q: "How is respiratory alkalosis divided?",
    a: "Into central and peripheral causes. Central causes are central nervous system disease, trauma, tumor and liver disease, and peripheral causes are pulmonary embolism and sepsis." },
  { q: "Who compensates for whom, and how fast?",
    a: "The respiratory system compensates for a metabolic process within minutes, and the renal system compensates for a respiratory process within hours or days." },
  { q: "What does Winter's formula predict in metabolic acidosis and in metabolic alkalosis?",
    a: "In metabolic acidosis the predicted PCO2 is 1.5 times the bicarbonate plus 8, plus or minus 2. In metabolic alkalosis the predicted PCO2 is 0.7 times the bicarbonate plus 21, plus or minus 2." },
  { q: "What is the metabolic compensation in acute and chronic respiratory acidosis?",
    a: "In acute respiratory acidosis the bicarbonate rises by 1 mEq/L for every 10 mmHg rise in carbon dioxide, calculated as 24 plus PCO2 minus 40 over 10. In chronic respiratory acidosis it rises by 4 mEq/L for every 10 mmHg, calculated as 24 plus PCO2 minus 40 over 10 times 4." },
  { q: "What is the metabolic compensation in acute and chronic respiratory alkalosis?",
    a: "In acute respiratory alkalosis the bicarbonate falls by 2 mEq/L for every 10 mmHg fall in carbon dioxide, calculated as 24 minus 40 minus PCO2 over 10 times 2. In chronic respiratory alkalosis it also falls by 2 mEq/L for every 10 mmHg, calculated as 24 minus 40 minus PCO2 over 10 times 5." },
  { q: "Walk through Figure 17-2, the approach to interpretation.",
    a: "Step one establishes the primary disorder from the pH: acidemia below 7.35 with PCO2 above 45 is respiratory acidosis and with HCO3 below 22 is metabolic acidosis; alkalemia above 7.45 with PCO2 below 36 is respiratory alkalosis and with HCO3 above 26 is metabolic alkalosis. Step two assesses the adequacy of compensation, using the expected PCO2 of 1.5 times HCO3 plus 8 for metabolic acidosis and 0.7 times HCO3 plus 21 for metabolic alkalosis, and the acute and chronic bicarbonate formulas for the respiratory disorders. Step three calculates the anion gap, where a gap of 12 or less with bicarbonate below 22 is a normal anion gap metabolic acidosis and leads to the urinary anion gap, and a gap above 12 leads to the delta ratio: below 1 combined, 1 to 2 pure high anion gap acidosis, above 2 with metabolic alkalosis. Lactate above 2 points to tissue hypoxia such as shock, anemia or seizure, and other branches are sepsis, liver disease, linezolid and B1 deficiency for lactate, ketones for diabetic ketoacidosis, starvation and alcoholic ketoacidosis, renal failure, and the osmolal gap." }
];

window.CH17S_MCQS = [
  { q: "What pH defines acidemia?",
    o: ["Below 7.35", "Below 7.45", "Below 7.30", "Below 7.25"], a: 0,
    why: "Acidemia below 7.35 and alkalemia above 7.45." },
  { q: "Acidemia with a PCO2 of 50 mmHg. What is the primary process?",
    o: ["Respiratory acidosis", "Metabolic acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], a: 0,
    why: "Acidemia with PCO2 above 44 mmHg is respiratory acidosis." },
  { q: "Alkalemia with a bicarbonate of 30 mmol/L. What is it?",
    o: ["Metabolic alkalosis", "Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis"], a: 0,
    why: "Alkalemia with HCO3 above 26 mmol/L is metabolic alkalosis." },
  { q: "Which gap is calculated in every patient?",
    o: ["The anion gap", "The osmolal gap only", "The urinary anion gap only", "None"], a: 0,
    why: "Calculate the anion gap for all patients, regardless of the primary process." },
  { q: "How is the anion gap calculated?",
    o: ["Na minus (Cl plus HCO3)", "Na plus K minus Cl", "(Na plus K) minus Cl", "2 times Na plus glucose"], a: 0,
    why: "Sodium minus the sum of chloride and bicarbonate; sodium plus potassium minus chloride is the urinary anion gap." },
  { q: "What does the corrected anion gap add?",
    o: ["0.25 times (normal albumin minus measured albumin)", "2.5 times the albumin", "The phosphate", "Nothing, it is the same value"], a: 0,
    why: "That is the correction in Table 17-1." },
  { q: "A high anion gap metabolic acidosis with normal lactate, ketones and renal function. What next?",
    o: ["Check the osmolal gap", "Check the urinary anion gap", "Calculate the delta ratio only", "Nothing further"], a: 0,
    why: "If all are normal, check the osmolal gap; above 10 indicates toxin ingestion." },
  { q: "What osmolal gap indicates toxin ingestion?",
    o: ["More than 10", "More than 5", "More than 20", "More than 2"], a: 0,
    why: "An osmolal gap above 10." },
  { q: "A positive urinary anion gap in a normal anion gap acidosis means what?",
    o: ["Renal loss of bicarbonate", "Bowel loss of bicarbonate", "Toxin ingestion", "Metabolic alkalosis"], a: 0,
    why: "Positive is renal loss, negative is gastrointestinal loss." },
  { q: "A delta ratio below 1 means what?",
    o: ["Combined high and normal anion gap metabolic acidosis", "Pure high anion gap acidosis", "With metabolic alkalosis", "Normal values"], a: 0,
    why: "Below 1 combined, 1 to 2 pure high anion gap acidosis, above 2 with metabolic alkalosis." },
  { q: "A delta ratio above 2 means what?",
    o: ["High anion gap acidosis with metabolic alkalosis", "Pure high anion gap acidosis", "Combined with normal anion gap acidosis", "Respiratory alkalosis"], a: 0,
    why: "Above 2, an associated metabolic alkalosis is present." },
  { q: "Which is a cause of increased carbon dioxide production?",
    o: ["Sepsis", "COPD", "Airway obstruction", "Neuromuscular disorder"], a: 0,
    why: "Sepsis, overfeeding and hyperthyroidism raise production; the others reduce elimination." },
  { q: "Which metabolic alkalosis is corrected by chloride rich fluid?",
    o: ["The chloride responsive type", "The chloride resistant type", "Both types", "Neither type"], a: 0,
    why: "Intravenous fluid rich in chloride corrects chloride responsive metabolic alkalosis." },
  { q: "Which is a peripheral cause of respiratory alkalosis?",
    o: ["Pulmonary embolism", "Central nervous system tumor", "Head trauma", "Liver disease"], a: 0,
    why: "Peripheral causes are pulmonary embolism and sepsis; the others are central." },
  { q: "How fast does the respiratory system compensate for a metabolic process?",
    o: ["Within minutes", "Within hours", "Within days", "Within a week"], a: 0,
    why: "Minutes for respiratory compensation, hours or days for renal compensation." },
  { q: "What does Winter's formula predict in metabolic acidosis?",
    o: ["PCO2 equals 1.5 times HCO3 plus 8, plus or minus 2", "PCO2 equals 0.7 times HCO3 plus 21", "PCO2 equals 1.5 times HCO3 plus 21", "HCO3 equals 24 plus PCO2"], a: 0,
    why: "1.5 times HCO3 plus 8; the 0.7 formula is for metabolic alkalosis." },
  { q: "What does Winter's formula predict in metabolic alkalosis?",
    o: ["PCO2 equals 0.7 times HCO3 plus 21, plus or minus 2", "PCO2 equals 1.5 times HCO3 plus 8", "PCO2 equals 0.7 times HCO3 plus 8", "HCO3 equals 24 plus PCO2"], a: 0,
    why: "0.7 times HCO3 plus 21, plus or minus 2." },
  { q: "In acute respiratory acidosis, how much does bicarbonate rise per 10 mmHg of carbon dioxide?",
    o: ["1 mEq/L", "4 mEq/L", "2 mEq/L", "5 mEq/L"], a: 0,
    why: "1 mEq/L acutely and 4 mEq/L chronically, calculated as 24 plus PCO2 minus 40 over 10." },
  { q: "In chronic respiratory acidosis, how much does bicarbonate rise per 10 mmHg?",
    o: ["4 mEq/L", "1 mEq/L", "2 mEq/L", "10 mEq/L"], a: 0,
    why: "4 mEq/L chronically, using the same formula multiplied by 4." },
  { q: "In acute respiratory alkalosis, how much does bicarbonate fall per 10 mmHg of carbon dioxide?",
    o: ["2 mEq/L", "4 mEq/L", "5 mEq/L", "1 mEq/L"], a: 0,
    why: "2 mEq/L acutely, and 2 mEq/L per 10 mmHg in the chronic formula multiplied by 5." },
  { q: "In Figure 17-2, what follows an anion gap of 12 or less with bicarbonate below 22?",
    o: ["Calculate the urinary anion gap", "Calculate the delta ratio", "Check the osmolal gap first", "Nothing"], a: 0,
    why: "A gap of 12 or less with bicarbonate below 22 is a normal anion gap acidosis, and the urinary anion gap follows; the delta ratio follows a gap above 12." },
  { q: "In Figure 17-2, a lactate above 2 points to what?",
    o: ["Tissue hypoxia such as shock, anemia or seizure", "Diabetic ketoacidosis", "Renal failure", "Toxin ingestion"], a: 0,
    why: "Lactate above 2 means tissue hypoxia, with sepsis, liver disease, linezolid and B1 deficiency also on that branch." }
];

window.CH17S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 54-year-old woman with type 1 diabetes is admitted drowsy and breathing deeply. Arterial blood gas: pH 7.14, PCO2 22 mmHg, HCO3 9 mmol/L. Sodium 134, chloride 96, potassium 5.1. Glucose 28 mmol/L. Ketones are positive in the urine.",
    "Her anion gap and the question of a second disorder are what the team is arguing about."
  ],
  steps: [
    { q: "Step 1. What is the primary disorder?",
      o: [
        {"t": "Metabolic acidosis: acidemia with a bicarbonate of 9, below 22", "ok": true, "why": "Correct. Acidemia with HCO3 below 22 mmol/L is metabolic acidosis."},
        {"t": "Respiratory acidosis, because the PCO2 is abnormal", "why": "Wrong. A PCO2 of 22 is low, and respiratory acidosis needs a PCO2 above 44 with acidemia."},
        {"t": "Respiratory alkalosis", "why": "Wrong. The pH is acidemic, and the low PCO2 here is compensation."},
        {"t": "Metabolic alkalosis", "why": "Wrong. That needs alkalemia with a bicarbonate above 26."}
      ]},
    { q: "Step 2. Is the compensation adequate?",
      o: [
        {"t": "Yes: Winter's formula predicts 1.5 times 9 plus 8, which is about 21.5, and her PCO2 is 22", "ok": true, "why": "Correct. The predicted PCO2 is 21.5 plus or minus 2, and 22 sits inside that."},
        {"t": "No, she needs a higher PCO2", "why": "Wrong. 22 matches the predicted value for a bicarbonate of 9."},
        {"t": "No, the PCO2 should be normal at 40", "why": "Wrong. In metabolic acidosis the respiratory system compensates within minutes by lowering the PCO2."},
        {"t": "Winter's formula applies only to metabolic alkalosis", "why": "Wrong. It applies to metabolic acidosis too, with 0.7 times HCO3 plus 21 for alkalosis."}
      ]},
    { q: "Step 3. What is her anion gap, and is it high?",
      o: [
        {"t": "29, which is high", "ok": true, "why": "Correct. Sodium 134 minus the sum of chloride 96 and bicarbonate 9 is 29, well above the normal 12."},
        {"t": "38, which is high", "why": "Wrong number. 134 minus 96 is 38, but the bicarbonate has to come off as well, so the gap is 29."},
        {"t": "12, which is normal", "why": "Wrong. 12 is the normal reference, and her value is far above it."},
        {"t": "It cannot be calculated without the albumin", "why": "Wrong. The gap is calculated from sodium, chloride and bicarbonate; albumin only corrects it."}
      ]},
    { q: "Step 4. Which two findings on the delta ratio question apply here?",
      o: [
        {"t": "Delta ratio is 29 minus 12 over 24 minus 9, which is 1.13, so this is a pure high anion gap metabolic acidosis", "ok": true, "why": "Correct. Between 1 and 2 means pure high anion gap acidosis."},
        {"t": "The ratio is below 1, so there is a combined normal anion gap acidosis", "why": "Wrong. Below 1 is the combined picture, and her ratio is above 1."},
        {"t": "The ratio is above 2, so there is a metabolic alkalosis", "why": "Wrong. Above 2 would mean that; her ratio is 1.13."},
        {"t": "The delta ratio is not needed when ketones are positive", "why": "Wrong. The delta ratio is how a second disorder is found."}
      ]},
    { q: "Step 5. What cause does her picture point to?",
      o: [
        {"t": "Diabetic ketoacidosis, since the ketones are positive", "ok": true, "why": "Correct. In Figure 17-2 the ketone branch leads to diabetic ketoacidosis, starvation and alcoholic ketoacidosis."},
        {"t": "Lactic acidosis from tissue hypoxia", "why": "Wrong. That branch is taken when lactate is above 2, and her ketones are positive."},
        {"t": "Renal failure", "why": "Wrong. Her renal function is not the branch the ketones point to."},
        {"t": "Toxin ingestion", "why": "Wrong. That is the osmolal gap branch, used when the gap is high and lactate, ketones and renal function are normal."}
      ]},
    { q: "Step 6. Her potassium is 5.1. What does the chapter tell you about it?",
      o: [
        {"t": "It fits the acidosis picture; the chapter lists hypokalemia under the alkalosis causes, not here", "ok": true, "why": "Correct. Hypokalemia is listed with the metabolic alkalosis causes, and this is an acidosis."},
        {"t": "It rules out ketoacidosis", "why": "Wrong. Nothing in the chapter uses potassium to rule ketoacidosis out."},
        {"t": "It means she has a metabolic alkalosis as well", "why": "Wrong. The delta ratio already answered the second disorder."},
        {"t": "It means the sample is invalid", "why": "Wrong. Nothing in the chapter says that."}
      ]},
    { q: "Step 7. The team asks whether she needs bicarbonate. What does the chapter support?",
      o: [
        {"t": "The chapter does not give a bicarbonate treatment rule for this case; it treats the cause, and the pH is not the below 7.1 threshold it names for renal replacement therapy in the kidney chapter", "ok": true, "why": "Correct. Chapter 17 is an interpretation chapter with no bicarbonate dosing rule, and the only pH threshold in this section is the one for renal replacement therapy."},
        {"t": "Bicarbonate is recommended for every pH below 7.2", "why": "Wrong. That rule is not in this chapter."},
        {"t": "Bicarbonate should be added to the diuretic in every patient", "why": "Wrong. That belongs to the diuretic section of the kidney chapter and a different situation."},
        {"t": "Give bicarbonate because the anion gap is high", "why": "Wrong. A high anion gap is not a bicarbonate indication in this chapter."}
      ]}
  ]
};

/* The same thresholds as the book's own Figure 17-2 on printed page 158, kept beside the
   text on page 155 rather than merged into it. */
window.CH17S_DEFS.push(
  { term: "The thresholds in Figure 17-2", page: "p158, Figure 17-2",
    text: "Acidemia pH < 7.35. PCO2 >45 mmHg. HCO3 <22 mmol/L. Alkalemia pH > 7.45. PCO2 <36 mmHg. HCO3 >26 mmol/L. Serum anion gap=Na-(Cl+HCO3)=12. Anion gap \u2264 12. Anion gap > 12." });
