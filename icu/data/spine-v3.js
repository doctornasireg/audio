/* ICU for Study book spine, read from the chapter's own table of contents (front matter pages 6 to 9).
   16 sections, 63 chapters, chapter numbers and start pages exactly as the chapter prints them,
   plus section 17, added by his ruling: the six topics this edition does not print, kept as they are and starred as old only.
   This is the spine the app runs on: window.SPINE_V3_ON at the foot of this file is true, and
   app.js reads these sections instead of window.SECTIONS. Chapter titles, numbers and start pages
   on screen come from here; the written content for each chapter still comes from window.CONTENT.
   id is permanent: content, audio and stars hang off it, never off the chapter number. */
window.SPINE_V3 = {
  sections: [
  { n: 1, title: "Admission and discharge protocol", page: 11, chapters: [
    { num: 1, id: "admission-discharge", title: "Admission and discharge protocol", page: 12 },
  ] },
  { n: 2, title: "Acute circulatory failure", page: 19, chapters: [
    { num: 2, id: "hemodynamic-oxygenation", title: "Hemodynamic determinants of tissue oxygenation", page: 20 },
    { num: 3, id: "shock", title: "Shock causes and management", page: 25 },
    { num: 4, id: "fluid-resuscitation", title: "Fluid resuscitation", page: 36 },
    { num: 5, id: "sepsis", title: "Sepsis management", page: 51 },
    { num: 6, id: "pe-protocol", title: "Acute pulmonary embolism protocol", page: 63 },
    { num: 7, id: "cardiogenic-shock", title: "Cardiogenic shock", page: 76 },
    { num: 8, id: "hemorrhagic-shock", title: "Resuscitation protocol in traumatic hemorrhagic shock", page: 81 },
    { num: 9, id: "anaphylactic-shock", title: "Anaphylactic shock", page: 86 },
  ] },
  { n: 3, title: "Respiratory failure and management", page: 89, chapters: [
    { num: 10, id: "dyspnea-hypoxemia", title: "Acute dyspnea and hypoxemia", page: 90 },
    { num: 11, id: "respiratory-failure", title: "Acute respiratory failure management", page: 100 },
    { num: 12, id: "mechanical-ventilation", title: "Invasive mechanical ventilation", page: 109 },
    { num: 13, id: "ards", title: "Acute Respiratory Distress Syndrome (ARDS)", page: 118 },
    { num: 14, id: "copd", title: "COPD management", page: 128 },
    { num: 15, id: "weaning", title: "Weaning/liberation from mechanical ventilation", page: 134 },
    /* Two topics the printed respiratory chapter carries and this spine had no home for.
       page is the printed page of the pages they were built from, kept as provenance only. */
    { num: 70, id: "asthma", title: "Acute severe asthma", page: 138 },
    { num: 71, id: "bronchopleural-fistula", title: "Bronchopleural fistula", page: 141 },
  ] },
  { n: 4, title: "Acute kidney injury and acid base balance", page: 141, chapters: [
    { num: 16, id: "aki", title: "Acute kidney injury protocol", page: 142 },
    { num: 17, id: "acid-base", title: "Acid-base disturbance", page: 155 },
  ] },
  { n: 5, title: "Hepatic and gastrointestinal disorder", page: 161, chapters: [
    { num: 18, id: "acute-liver-failure", title: "Acute liver failure", page: 162 },
    { num: 19, id: "chronic-liver-decompensation", title: "Chronic liver decompensation management", page: 170 },
    { num: 20, id: "gi-hemorrhage", title: "Gastro-intestinal hemorrhage protocol", page: 182 },
    { num: 21, id: "pancreatitis", title: "Acute pancreatitis", page: 186 },
  ] },
  { n: 6, title: "Infection in critically ill patients", page: 193, chapters: [
    { num: 22, id: "fever", title: "Fever in critically ill patients", page: 194 },
    { num: 23, id: "bacterial-classification", title: "Bacterial classification and antibacterial drugs", page: 199 },
    { num: 24, id: "bacterial-resistance", title: "Bacterial resistance: mechanism and management", page: 212 },
    { num: 25, id: "cap", title: "Community Acquired Pneumonia", page: 226 },
    { num: 26, id: "hap-vap", title: "Hospital-acquired and ventilator associated pneumonia", page: 234 },
    { num: 27, id: "aspiration-pneumonia", title: "Aspiration pneumonia", page: 240 },
    { num: 28, id: "crbsi", title: "Catheter Related Blood Stream Infection (CRBSI)", page: 243 },
    { num: 29, id: "abdominal-infection", title: "Abdominal infection", page: 249 },
    { num: 30, id: "fungal-classification", title: "Fungal classification and antifungal therapy", page: 253 },
    { num: 31, id: "fungal-infection", title: "Fungal infection in critically ill patients", page: 257 },
    { num: 32, id: "viral-infection", title: "Respiratory viral infection in critically ill patients", page: 266 },
    { num: 33, id: "specific-infections", title: "Specific types of infections", page: 271 },
  ] },
  { n: 7, title: "Endocrine disorder", page: 279, chapters: [
    { num: 34, id: "diabetes", title: "Management of critically ill patients with diabetes", page: 280 },
    { num: 35, id: "dka-hhs", title: "Management of diabetic keto-acidosis (DKA) and hyperosmolar hyperglycemic state (HHS)", page: 289 },
    { num: 36, id: "thyroid", title: "Management of thyroid dysfunction", page: 294 },
  ] },
  { n: 8, title: "Thromboprophylaxis, venous thromboembolism, and anticoagulation", page: 299, chapters: [
    { num: 37, id: "vte-prophylaxis", title: "Prophylaxis of venous thromboembolism", page: 300 },
    { num: 38, id: "dvt", title: "Management of deep venous thrombosis and anticoagulation", page: 309 },
  ] },
  { n: 9, title: "Coagulopathy and anemia", page: 327, chapters: [
    { num: 39, id: "thrombocytopenia", title: "Thrombocytopenia", page: 328 },
    { num: 40, id: "coagulopathy", title: "Coagulopathy in critically ill", page: 337 },
    { num: 41, id: "anemia", title: "Anemia", page: 341 },
  ] },
  { n: 10, title: "Fluid, Electrolytes and Nutrition protocols", page: 349, chapters: [
    { num: 42, id: "fluid-electrolyte", title: "Fluid therapy and electrolyte replacement protocol", page: 350 },
    { num: 43, id: "sodium", title: "Sodium imbalance", page: 357 },
    { num: 44, id: "potassium-calcium-phosphate", title: "High K, Ca, PO4 serum level", page: 371 },
    { num: 45, id: "nutrition", title: "Nutrition protocol", page: 378 },
  ] },
  { n: 11, title: "Cardiovascular pathophysiology in critically ill patients", page: 391, chapters: [
    { num: 46, id: "arrhythmias", title: "Tachyarrhythmia & Bradyarrhythmia", page: 392 },
    { num: 47, id: "af", title: "Atrial fibrillation (AF)", page: 402 },
    { num: 48, id: "acs", title: "Acute coronary syndrome", page: 414 },
    { num: 49, id: "hypertensive-emergencies", title: "Hypertensive emergencies", page: 431 },
    { num: 50, id: "heart-failure", title: "Acute and chronic heart failure", page: 435 },
  ] },
  { n: 12, title: "Neurological disorders", page: 445, chapters: [
    { num: 51, id: "tbi", title: "Traumatic brain injury", page: 446 },
    { num: 52, id: "sci", title: "Acute spinal cord injury (SCI)", page: 456 },
    { num: 53, id: "stroke-tia", title: "Acute ischemic stroke and transient ischemic attack", page: 460 },
    { num: 54, id: "sah", title: "Management of patients with aneurysmal subarachnoid hemorrhage", page: 471 },
    { num: 55, id: "ich", title: "Management of patients with intracerebral hemorrhage", page: 480 },
    { num: 56, id: "status-epilepticus", title: "Status epilepticus", page: 487 },
    { num: 57, id: "psa", title: "Paroxysmal sympathetic activity", page: 494 },
    { num: 58, id: "neuromuscular", title: "Neuromuscular disorder in critically ill patients", page: 497 },
    { num: 59, id: "post-resuscitation", title: "Post resuscitation care", page: 501 },
  ] },
  { n: 13, title: "Management of Burn", page: 507, chapters: [
    { num: 60, id: "burns", title: "Critical care of burn patient", page: 508 },
  ] },
  { n: 14, title: "Pain, Sedation, and Delirium", page: 523, chapters: [
    { num: 61, id: "pain-agitation-delirium", title: "Pain, agitation, and delirium", page: 524 },
  ] },
  { n: 15, title: "Critical care oncology", page: 537, chapters: [
    { num: 62, id: "oncology", title: "Critical care oncology", page: 538 },
  ] },
  { n: 16, title: "Critical care ultrasound", page: 547, chapters: [
    { num: 63, id: "ultrasound", title: "Critical care ultrasound", page: 548 },
  ] },
  { n: 17, title: "Topics not in the 3rd edition", page: null, chapters: [
    { num: 64, id: "cpr", title: "Cardiopulmonary resuscitation", page: null, oldOnly: true },
    { num: 65, id: "stress-ulcer-prophylaxis", title: "Stress ulcer prophylaxis", page: null, oldOnly: true },
    { num: 66, id: "intra-abdominal-hypertension", title: "Intra-abdominal hypertension", page: null, oldOnly: true },
    { num: 67, id: "obstetric-critical-care", title: "Obstetric critical care", page: null, oldOnly: true },
    { num: 68, id: "pediatric-critical-care", title: "Pediatric critical care", page: null, oldOnly: true },
    { num: 69, id: "pharmacotherapy", title: "Pharmacotherapy", page: null, oldOnly: true },
  ] },
  ]
};
window.SPINE_V3_ON = true;    // flipped on: the app now runs on the chapter's own chapter numbering
