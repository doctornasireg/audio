/* Chapter 6 - Acute pulmonary embolism protocol, built from the book pages 63 to 75 (printed page numbers).
   Pages 72 and 74 are absent from the scanned PDF and are not filled in by inference; the page list skips them.
   The chapter runs 63 to 71, then 73, then 75, and the scan is not in page order in places.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH6S_DEFS = [
  { term: "Where pulmonary embolism sits", page: "p63",
    text: "Pulmonary embolism (PE), is globally the third most frequent acute cardiovascular syndrome behind myocardial infarction and stroke" },
  { term: "What management covers", page: "p63",
    text: "Management of PE encompasses diagnosis, risk stratifications, and treatment." },
  { term: "How severity is stratified", page: "p63",
    text: "The stratification of severity of Pulmonary embolism is based on the patient's clinical status at presentation" },
  { term: "High risk pulmonary embolism", page: "p63",
    text: "High risk pulmonary embolism; Patient presented with hemodynamic instability" },
  { term: "Not-high risk pulmonary embolism", page: "p63",
    text: "Not-high risk pulmonary embolism: patient is hemodynamically stable" },
  { term: "When PE can be ruled out", page: "p63",
    text: "Pulmonary embolism can be ruled out if the patient has BOTH low clinical probability score AND low cutoff level of D-dimer" },
  { term: "Compression ultrasound", page: "p64",
    text: "if a CUS shows a proximal DVT in a patient with clinical suspicion of PE, the diagnosis of PE is confirmed" },
  { term: "How long anticoagulation lasts", page: "p70",
    text: "The standard duration of anticoagulation should cover at least 3 months." },
  { term: "Right ventricular perfusion pressure", page: "p73",
    text: "Right ventricular perfusion = systolic blood pressure- pulmonary artery systolic pressure" },
  { term: "Systemic perfusion pressure", page: "p73",
    text: "Systemic pefusion pressure= Mean arterial pressure- Central venous pressure" }
];

window.CH6S_RECALL = [
  { q: "Where does pulmonary embolism sit among the acute cardiovascular syndromes?",
    a: "Pulmonary embolism is globally the third most frequent acute cardiovascular syndrome behind myocardial infarction and stroke, and its management covers diagnosis, risk stratification and treatment." },
  { q: "On what is the severity of pulmonary embolism stratified, and what two groups come out of it?",
    a: "Stratification is based on the patient's clinical status at presentation. High risk pulmonary embolism is a patient presenting with hemodynamic instability, and not-high risk pulmonary embolism is a patient who is hemodynamically stable." },
  { q: "Walk through the three columns of Table 6-1, the definition of hemodynamic instability.",
    a: "Cardiac arrest means the need for cardiopulmonary resuscitation. Obstructive shock means a systolic blood pressure below 90 mm Hg, or vasopressors required to achieve a blood pressure of 90 mm Hg or more despite adequate filling status, AND end-organ hypoperfusion, which is altered mental status, cold clammy skin, oliguria or anuria, and increased serum lactate. Persistent hypotension means a systolic blood pressure below 90 mm Hg, or a systolic blood pressure drop of 40 mm Hg or more, lasting longer than 15 minutes and not caused by new-onset arrhythmia, hypovolemia or sepsis." },
  { q: "How is a hemodynamically stable patient with suspected pulmonary embolism investigated?",
    a: "The diagnosis is based on a combination of clinical probability scores and D-dimer. Pulmonary embolism can be ruled out if the patient has BOTH a low clinical probability score AND a low cutoff level of D-dimer." },
  { q: "Which score values count as low probability?",
    a: "A Wells score of 4 or less, a revised Geneva score of 10 or less, or a simplified Geneva score of 4 or less indicate low probability of pulmonary embolism." },
  { q: "What makes a D-dimer negative, and how is the cutoff adjusted for age?",
    a: "A D-dimer below the manufacturer recommendation cutoff value, or below the age adjusted cutoff value, is considered a negative test, and a highly sensitive D-dimer test should be used. The age adjusted cutoff applies in patients above 50 years, at age times 10 mg/L." },
  { q: "When are CT pulmonary angiography and the ventilation perfusion scan used, and what does a non-diagnostic scan mean?",
    a: "CT pulmonary angiography or a ventilation perfusion scan should be used if the patient has a clinical probability score above the recommended cutoff value OR a D-dimer above the recommended cutoff value. A non-diagnostic ventilation perfusion scan should be considered as exclusion of pulmonary embolism when combined with a negative proximal compression ultrasound in patients with low clinical probability, or who are PE-unlikely." },
  { q: "What does compression ultrasound do in a patient with suspected pulmonary embolism?",
    a: "If compression ultrasound shows a proximal deep vein thrombosis in a patient with clinical suspicion of pulmonary embolism, the diagnosis of pulmonary embolism is confirmed. If it shows only a distal deep vein thrombosis, further testing should be considered." },
  { q: "How is the hemodynamically unstable patient investigated, and what does normal right ventricular function mean?",
    a: "Bedside echocardiography or emergency CT pulmonary angiography, depending on availability and clinical circumstances, is recommended. Patients with hemodynamic instability and suspected pulmonary embolism with normal right ventricular function excludes pulmonary embolism as a cause of shock. The pathway runs from bedside transthoracic echocardiography to right ventricular dysfunction, then CT pulmonary angiography if it is immediately available and feasible, and a positive result confirms high risk pulmonary embolism." },
  { q: "Name the signs of right ventricular dysfunction on echocardiography.",
    a: "A dilated right ventricle with a basal right ventricular to left ventricular ratio above 1.0 and the McConnell sign, a flattened interventricular septum, a distended inferior vena cava with diminished inspiratory collapse, a right heart mobile thrombus, decreased tricuspid annular plane systolic excursion below 16 mm, and decreased peak systolic velocity of the tricuspid annulus below 9.5 cm/s." },
  { q: "How is the high risk patient managed?",
    a: "A patient with hemodynamic instability is considered at high risk of mortality, should be admitted to the intensive care unit, and intravenous heparin with primary reperfusion is the mainstay of management. Primary reperfusion is done through systemic thrombolysis, and surgical embolectomy or catheter directed thrombolysis are recommended when thrombolysis is contraindicated." },
  { q: "How is risk assessed in patients without shock, and what separates the intermediate groups from the low risk group?",
    a: "Risk assessment begins with a validated clinical score, preferably the simplified pulmonary embolism severity index, sPESI, with assessment of right ventricular function and cardiac biomarkers, troponin or BNP. Intermediate high risk is sPESI of 1 or more AND both right ventricular dysfunction AND positive cardiac biomarkers; intermediate low risk is sPESI of 1 or more AND either right ventricular dysfunction OR positive cardiac biomarkers; low risk is sPESI of 0 AND normal right ventricular function AND normal cardiac biomarkers." },
  { q: "What is the management of each of those three groups?",
    a: "Intermediate high risk is admitted to the intensive care unit with full anticoagulation with low molecular weight heparin or fondaparinux, and reperfusion therapy is indicated if the patient becomes unstable, or with increased right ventricular dysfunction, increased cardiac biomarkers or increased oxygen desaturation. Intermediate low risk is admitted to hospital with full anticoagulation, and reperfusion therapy is not indicated. Low risk can be discharged home if the patient has no intravenous medication AND sufficient home support AND is not at risk of imminent bleeding, with full anticoagulation with a direct oral anticoagulant or a vitamin K antagonist." },
  { q: "What are the points of the simplified PESI score?",
    a: "One point each for age above 80 years, history of cancer, heart rate above 110 per minute, history of chronic cardiopulmonary disease, systolic blood pressure below 100 mm Hg, and oxygen saturation below 90%." },
  { q: "Give the anticoagulation rules of the chapter.",
    a: "Low molecular weight heparin or fondaparinux is given subcutaneously at weight-adjusted doses without monitoring, and is the treatment of choice unless there is severe renal dysfunction. The standard duration should cover at least 3 months. The acute phase is parenteral anticoagulation with unfractionated heparin, low molecular weight heparin or fondaparinux over the first 5 to 10 days, and low molecular weight heparin and fondaparinux are preferred over unfractionated heparin. Unfractionated heparin is used when primary reperfusion is considered, and with severe renal impairment, creatinine clearance below 30 mL/min, or severe obesity. When oral anticoagulation starts in a patient eligible for a direct oral anticoagulant, apixaban, dabigatran, edoxaban or rivaroxaban, the direct oral anticoagulant is preferred to a vitamin K antagonist, and with a vitamin K antagonist, parenteral anticoagulation is overlapped until an INR of 2.5, range 2.0 to 3.0, is reached." },
  { q: "When is an inferior vena cava filter used?",
    a: "Adults with confirmed acute pulmonary embolism, or proximal deep vein thrombosis, with contraindications to anticoagulation or with active bleeding should receive an inferior vena cava filter, and so should patients with recurrent acute pulmonary embolism despite therapeutic anticoagulation. It may be considered with very poor cardiopulmonary reserve including massive pulmonary embolism. It should not be used routinely as an adjuvant to anticoagulation and systemic fibrinolysis, and anticoagulation should be resumed once contraindications or active bleeding resolve." },
  { q: "List the absolute contraindications to thrombolytic therapy.",
    a: "Any prior intracranial hemorrhage; known structural intracranial cerebrovascular disease such as an arteriovenous malformation; known malignant intracranial neoplasm; ischemic stroke within 3 months; suspected aortic dissection; bleeding or bleeding diathesis; and recent surgery encroaching on the spinal canal or brain, or recent significant closed-head or facial trauma with radiographic evidence of bony fracture or brain injury." },
  { q: "List the relative contraindications to thrombolytic therapy.",
    a: "Age above 75 years; current use of anticoagulation; pregnancy; noncompressible vascular punctures; prolonged cardiopulmonary resuscitation of more than 10 minutes; recent internal bleeding within 2 to 4 weeks; history of chronic, severe and poorly controlled hypertension, or severe uncontrolled hypertension on presentation with systolic blood pressure above 180 mm Hg or diastolic above 110 mm Hg; remote ischemic stroke of more than 3 months; and major surgery within 3 weeks." },
  { q: "Walk through the hemodynamic and respiratory management of shock induced by pulmonary embolism.",
    a: "Vasopressors are used to restore right ventricular myocardial perfusion and systemic perfusion pressure, with right ventricular perfusion being systolic blood pressure minus pulmonary artery systolic pressure, and systemic perfusion pressure being mean arterial pressure minus central venous pressure; the vasopressors of choice are norepinephrine, vasopressin and epinephrine. Volume status is assessed and preload optimized: if the CVP is below 10 mm Hg a 250 to 500 cc fluid bolus can be given, and if the CVP is above 12 mm Hg with other signs of systemic congestion, such as a dilated inferior vena cava and an S wave reversal in the hepatic vein, diuretics and or ultrafiltration should be started. Right ventricular afterload is optimized with a right ventricular lung protective strategy in the ventilated patient, plateau pressure 27 cm H2O or less, driving pressure 18 cm H2O or less, and optimized PEEP, and in the non-ventilated patient mechanical ventilation is avoided in favour of high flow nasal oxygen. Right ventricular contractility is supported with inotropes when there is right ventricular systolic dysfunction AND persistent tissue hypoperfusion, with dobutamine, milrinone or levosimendan, and extracorporeal support is indicated if the patient is unresponsive to previous measures with refractory shock." }
];

window.CH6S_MCQS = [
  { q: "Where does pulmonary embolism rank among acute cardiovascular syndromes?",
    o: ["First", "Second", "Third, behind myocardial infarction and stroke", "Fifth"], a: 2,
    why: "It is globally the third most frequent acute cardiovascular syndrome behind myocardial infarction and stroke." },
  { q: "What is the basis of severity stratification in pulmonary embolism?",
    o: ["The patient's clinical status at presentation", "The size of the clot on CT", "The D-dimer level", "The platelet count"], a: 0,
    why: "The stratification of severity is based on the patient's clinical status at presentation: hemodynamic instability or hemodynamic stability." },
  { q: "Which blood pressure defines obstructive shock in Table 6-1?",
    o: ["Systolic below 100 mm Hg", "Systolic below 90 mm Hg", "Mean arterial pressure below 70 mm Hg", "Diastolic below 60 mm Hg"], a: 1,
    why: "Obstructive shock is a systolic blood pressure below 90 mm Hg, or vasopressors required to achieve a blood pressure of 90 mm Hg or more despite adequate filling status, plus end-organ hypoperfusion." },
  { q: "How long must persistent hypotension last to meet the definition?",
    o: ["Longer than 5 minutes", "Longer than 15 minutes", "Longer than 1 hour", "Longer than 24 hours"], a: 1,
    why: "Persistent hypotension is a systolic below 90 mm Hg, or a drop of 40 mm Hg or more, lasting longer than 15 minutes and not caused by new-onset arrhythmia, hypovolemia or sepsis." },
  { q: "Which Wells score indicates low probability?",
    o: ["4 or less", "5 or less", "6 or less", "10 or less"], a: 0,
    why: "A Wells score of 4 or less, a revised Geneva score of 10 or less, or a simplified Geneva score of 4 or less indicate low probability." },
  { q: "How is the age adjusted D-dimer cutoff written?",
    o: ["Age times 5 mg/L", "Age times 10 mg/L", "Age divided by 2", "A fixed 500 mg/L"], a: 1,
    why: "The age adjusted cutoff applies above 50 years at age times 10 mg/L." },
  { q: "What confirms pulmonary embolism on compression ultrasound?",
    o: ["A proximal deep vein thrombosis", "A distal deep vein thrombosis", "Any vein that does not compress", "A normal study"], a: 0,
    why: "A proximal deep vein thrombosis in a patient with clinical suspicion of pulmonary embolism confirms the diagnosis; a distal one calls for further testing." },
  { q: "In the unstable patient, what does normal right ventricular function on bedside echocardiography mean?",
    o: ["It excludes pulmonary embolism as a cause of shock", "It confirms high risk pulmonary embolism", "It means CT angiography is mandatory", "It means thrombolysis is indicated"], a: 0,
    why: "Hemodynamic instability with suspected pulmonary embolism and normal right ventricular function excludes pulmonary embolism as a cause of shock." },
  { q: "Which basal right ventricular to left ventricular ratio indicates a dilated right ventricle?",
    o: ["Above 0.5", "Above 1.0", "Above 1.5", "Above 2.0"], a: 1,
    why: "A dilated right ventricle with a basal RV/LV ratio above 1.0 and the McConnell sign is a sign of right ventricular dysfunction." },
  { q: "What tricuspid annular plane systolic excursion indicates right ventricular dysfunction?",
    o: ["Below 16 mm", "Below 25 mm", "Above 16 mm", "Above 25 mm"], a: 0,
    why: "Decreased tricuspid annular plane systolic excursion, TAPSE, below 16 mm, and peak systolic velocity of the tricuspid annulus below 9.5 cm/s." },
  { q: "What is the mainstay of management in high risk pulmonary embolism?",
    o: ["Intravenous heparin with primary reperfusion", "Oral anticoagulation alone", "An inferior vena cava filter alone", "Observation"], a: 0,
    why: "Intravenous heparin and primary reperfusion is the mainstay, with systemic thrombolysis, or surgical embolectomy or catheter directed thrombolysis when thrombolysis is contraindicated." },
  { q: "Which combination defines intermediate high risk pulmonary embolism?",
    o: ["sPESI of 1 or more AND both right ventricular dysfunction AND positive cardiac biomarkers", "sPESI of 0 with normal right ventricular function", "sPESI of 1 or more with either dysfunction or positive biomarkers", "Hemodynamic instability"], a: 0,
    why: "Intermediate high risk needs all three: sPESI of 1 or more, right ventricular dysfunction and positive cardiac biomarkers." },
  { q: "Which patient with low risk pulmonary embolism can be discharged home?",
    o: ["No intravenous medication AND sufficient home support AND not at risk of imminent bleeding", "Any patient with sPESI of 0", "Any patient who refuses admission", "Only after thrombolysis"], a: 0,
    why: "Discharge home needs sPESI of 0 with normal right ventricular function and normal biomarkers, plus no intravenous medication, sufficient home support and no risk of imminent bleeding." },
  { q: "What INR is the target when a vitamin K antagonist is used?",
    o: ["1.5, range 1.2 to 1.8", "2.5, range 2.0 to 3.0", "3.5, range 3.0 to 4.0", "4.0, range 3.5 to 4.5"], a: 1,
    why: "Parenteral anticoagulation is overlapped until an INR of 2.5, range 2.0 to 3.0, is reached." },
  { q: "For how long should anticoagulation last at minimum?",
    o: ["2 weeks", "1 month", "At least 3 months", "At least 2 years"], a: 2,
    why: "The standard duration of anticoagulation should cover at least 3 months, with parenteral anticoagulation over the first 5 to 10 days." },
  { q: "Which is an absolute contraindication to thrombolytic therapy?",
    o: ["Age above 75 years", "Pregnancy", "Ischemic stroke within 3 months", "Major surgery within 3 weeks"], a: 2,
    why: "Ischemic stroke within 3 months is absolute; age above 75 years, pregnancy and major surgery within 3 weeks are relative contraindications." },
  { q: "What fluid bolus is given when the CVP is below 10 mm Hg in pulmonary embolism shock?",
    o: ["100 to 200 cc", "250 to 500 cc", "1000 cc", "No fluid at all"], a: 1,
    why: "If the CVP is below 10 mm Hg, 250 to 500 cc fluid bolus can be given; above 12 mm Hg with congestion, diuretics and or ultrafiltration are started." },
  { q: "Which plateau pressure is used in the right ventricular lung protective strategy?",
    o: ["27 cm H2O or less", "30 cm H2O or less", "35 cm H2O or less", "No limit"], a: 0,
    why: "Plateau pressure 27 cm H2O or less, driving pressure 18 cm H2O or less, and optimized PEEP." }
];

window.CH6S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 68-year-old woman is brought to the emergency department with sudden breathlessness. Her heart rate is 118 per minute, her blood pressure is 84/52 mm Hg, and she is cold and clammy with altered mental status.",
    "Her oxygen saturation is 88% on a reservoir mask. Her lactate is 4.6 mmol/L, and the urine output has been 10 mL in the last two hours.",
    "She has no chest pain and no fever, and her electrocardiogram shows sinus tachycardia without ischemic changes."
  ],
  steps: [
    { q: "Step 1. Where does she sit in the chapter's clinical classification?",
      o: [
        {"t": "High risk pulmonary embolism, because she presented with hemodynamic instability", "ok": true, "why": "Correct. High risk pulmonary embolism is a patient presenting with hemodynamic instability, and she has a systolic of 84 mm Hg with end-organ hypoperfusion."},
        {"t": "Not-high risk pulmonary embolism, because she is not in cardiac arrest", "why": "Wrong. Cardiac arrest is only one column of Table 6-1; obstructive shock and persistent hypotension are also instability."},
        {"t": "Low risk, because her electrocardiogram has no ischemic changes", "why": "Wrong. The classification rests on clinical status at presentation, not on the electrocardiogram."},
        {"t": "Intermediate high risk, because she has tachycardia", "why": "Wrong. Intermediate groups are for patients without shock."}
      ]},
    { q: "Step 2. Does she meet the definition of obstructive shock in Table 6-1?",
      o: [
        {"t": "Yes: systolic below 90 mm Hg AND end-organ hypoperfusion with altered mental status, cold clammy skin, oliguria and a raised lactate", "ok": true, "why": "Correct. Obstructive shock is a systolic below 90 mm Hg, or vasopressors to achieve 90 mm Hg or more despite adequate filling, AND end-organ hypoperfusion with altered mental status, cold clammy skin, oliguria or anuria and increased serum lactate."},
        {"t": "No, because she is not yet on vasopressors", "why": "Wrong. The systolic below 90 mm Hg alone satisfies the first half; vasopressors are the alternative route into the definition."},
        {"t": "No, because her hypotension has not lasted 15 minutes yet", "why": "Wrong. The 15 minute rule belongs to the persistent hypotension column."},
        {"t": "Yes, because her heart rate is above 110 per minute", "why": "Wrong. Heart rate is not part of the definition of instability."}
      ]},
    { q: "Step 3. How is she investigated at the bedside?",
      o: [
        {"t": "Bedside echocardiography, or emergency CT pulmonary angiography depending on availability and clinical circumstances", "ok": true, "why": "Correct. In the unstable patient, bedside echocardiography or emergency CT pulmonary angiography is recommended for diagnosis."},
        {"t": "D-dimer first, and only image if it is raised", "why": "Wrong. The D-dimer pathway belongs to the hemodynamically stable patient."},
        {"t": "Compression ultrasound of the legs as the first test", "why": "Wrong. A proximal deep vein thrombosis confirms the diagnosis, but in shock the bedside test is echocardiography."},
        {"t": "Wait for a ventilation perfusion scan in the morning", "why": "Wrong. The unstable patient needs an immediate bedside or CT diagnosis."}
      ]},
    { q: "Step 4. The echocardiogram shows a dilated right ventricle with a basal RV/LV ratio of 1.4 and a flattened interventricular septum. What does that mean, and what follows?",
      o: [
        {"t": "Right ventricular dysfunction, which with instability confirms high risk pulmonary embolism; CT pulmonary angiography follows if immediately available and feasible", "ok": true, "why": "Correct. Dilated right ventricle with a basal RV/LV ratio above 1.0 and a flattened interventricular septum are signs of right ventricular dysfunction, and in the unstable patient the pathway runs from right ventricular dysfunction to CT pulmonary angiography, whose positive result confirms high risk pulmonary embolism."},
        {"t": "Normal right ventricular function, which excludes pulmonary embolism as the cause of shock", "why": "Wrong. Normal function would exclude it; these are signs of dysfunction."},
        {"t": "That the diagnosis needs a D-dimer to confirm it", "why": "Wrong. The D-dimer belongs to the stable patient pathway."},
        {"t": "That she has had a myocardial infarction", "why": "Wrong. The echocardiogram signs here are the chapter's signs of right ventricular dysfunction."}
      ]},
    { q: "Step 5. She is admitted to the intensive care unit. What is the mainstay of management?",
      o: [
        {"t": "Intravenous heparin with primary reperfusion, through systemic thrombolysis", "ok": true, "why": "Correct. Intravenous heparin and primary reperfusion is the mainstay in high risk pulmonary embolism; surgical embolectomy or catheter directed thrombolysis are used when thrombolysis is contraindicated."},
        {"t": "Full anticoagulation with low molecular weight heparin and no reperfusion", "why": "Wrong. That is the intermediate and low risk pathway; reperfusion therapy is not indicated there."},
        {"t": "An inferior vena cava filter as the first treatment", "why": "Wrong. A filter is for contraindications to anticoagulation or active bleeding, not the mainstay here."},
        {"t": "Discharge home with a direct oral anticoagulant", "why": "Wrong. That is the low risk pathway."}
      ]},
    { q: "Step 6. Before thrombolysis, what must be checked, and which of these would stop it?",
      o: [
        {"t": "The contraindications: a prior intracranial hemorrhage, a recent ischemic stroke within 3 months, suspected aortic dissection, active bleeding or a bleeding diathesis", "ok": true, "why": "Correct. Those are absolute contraindications; relative ones include age above 75 years, current anticoagulation, pregnancy, recent internal bleeding and major surgery within 3 weeks."},
        {"t": "Only the platelet count", "why": "Wrong. The chapter lists absolute and relative contraindications, not a single laboratory value."},
        {"t": "Nothing; thrombolysis is given in every high risk patient", "why": "Wrong. When thrombolysis is contraindicated, surgical embolectomy or catheter directed thrombolysis is recommended."},
        {"t": "Only the blood pressure", "why": "Wrong. Severe uncontrolled hypertension is one relative contraindication among many."}
      ]},
    { q: "Step 7. Her blood pressure stays low. The CVP reads 8 mm Hg. What do you do next, and what is her right ventricular perfusion pressure if the systolic is 84 mm Hg and the pulmonary artery systolic pressure is estimated at 55 mm Hg?",
      o: [
        {"t": "Give a 250 to 500 cc fluid bolus, and her right ventricular perfusion pressure is 29 mm Hg, because it is systolic blood pressure minus pulmonary artery systolic pressure", "ok": true, "why": "Correct. If the CVP is below 10 mm Hg a 250 to 500 cc bolus can be given, and right ventricular perfusion is systolic blood pressure minus pulmonary artery systolic pressure, 84 minus 55, which is 29 mm Hg."},
        {"t": "Start diuretics, and the perfusion pressure is 139 mm Hg", "why": "Wrong. Diuretics belong to a CVP above 12 mm Hg with congestion, and the pressures are subtracted, not added."},
        {"t": "Give a 250 to 500 cc fluid bolus, and the perfusion pressure is 29 mm Hg only if the CVP is subtracted too", "why": "Wrong. The CVP is subtracted in the systemic perfusion pressure, not in the right ventricular one."},
        {"t": "Do nothing, because the CVP of 8 mm Hg is normal and no perfusion pressure can be calculated", "why": "Wrong. Both steps are written in the chapter: the bolus below 10 mm Hg, and the right ventricular perfusion pressure from the two systolic pressures."}
      ]}
  ]
};
