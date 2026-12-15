/* Chapter 4 - Aspiration pneumonia.
   Everything here is taken from the chapter pages: p20 (general principles, diagnosis, prevention, treatment)
   and p21 (the figure, the algorithmic approach to antibiotic therapy).
   Definitions are the chapter's own sentences; the second one is marked as a statement because the chapter
   states it as a fact rather than defining a term. */

window.CH4_DEFS = [
  { term: "Aspiration pneumonia", page: "p240",
    text: "Aspiration pneumonia results from inhalation of oropharyngeal contents into the lower airways that leads to a chemical pneumonitis, lung injury, and resultant bacterial infection" },
  { term: "Typical pneumonia from microaspiration", page: "p240",
    text: "Typical pneumonia can also occur from microaspiration of oronasopharyngeal contents, and can present with similar microbiology and clinical course as aspiration pneumonia" },
  { term: "Aspiration pneumonia is not a separate entity", page: "p240",
    text: "Aspiration pneumonia should not be considered as distinct entity but as part of a continuum that also includes community- and hospital-acquired pneumonias" },
  { term: "How common it is", page: "p240", note: "The chapter states this as a fact, not as a definition.",
    text: "It constitutes 5-15% of cases of community acquired pneumonia" }
];

window.CH4_RECALL = [
  { q: "What is aspiration pneumonia, and what does it lead to?", a: "It results from inhalation of oropharyngeal contents into the lower airways, which leads to a chemical pneumonitis, lung injury, and resultant bacterial infection." },
  { q: "How does typical pneumonia relate to aspiration?", a: "Typical pneumonia can also occur from microaspiration of oronasopharyngeal contents, and can present with similar microbiology and clinical course as aspiration pneumonia." },
  { q: "Why is aspiration pneumonia not a separate disease?", a: "It should not be considered as a distinct entity but as part of a continuum that also includes community- and hospital-acquired pneumonias." },
  { q: "How much of community acquired pneumonia does aspiration account for?", a: "5-15% of cases." },
  { q: "Name the six risk factors for aspiration pneumonia.", a: "Swallowing dysfunction such as stroke, dementia, epilepsy, multiple sclerosis, Parkinson's disease or motor neurone disease; impaired conscious level; general anesthetic or oropharyngeal procedures; gastrointestinal disease such as upper GI surgery or hiatal hernia, and conditions that affect gastric emptying such as obesity or pregnancy; older age, frailty and sarcopenia; and poor cough, from upper airway problems such as pharyngeal pouches and vocal cord palsies, or neuromuscular disease." },
  { q: "What are the two diagnostic findings of aspiration pneumonia?", a: "A witnessed macroaspiration, and a chest infiltrate in a gravity-dependent lung segment." },
  { q: "Which segments are affected when the aspiration happens supine?", a: "The superior lower-lobe or posterior upper-lobe segments." },
  { q: "Which segments are affected when the aspiration happens upright?", a: "The basal segments of the lower lobe." },
  { q: "Can the chest X-ray be normal at the start?", a: "Yes. The chest X-ray may be negative early in the course of the disease." },
  { q: "Which investigations are listed?", a: "Chest X-ray, CBC, arterial blood gases, sputum gram stain and sputum culture, and bronchoscopy in a large volume particulate aspirate." },
  { old: true, q: "When are antibiotics given in aspiration pneumonia?", a: "With a history of aspiration and an abnormal chest X-ray, or with a history of aspiration and a normal chest X-ray but severe illness such as shock or intubation." },
  { old: true, q: "What dictates the choice of antibiotic?", a: "The site of acquisition, community or hospital, and cover for multidrug resistant organisms when the risk is present." },
  { old: true, q: "When is clindamycin recommended?", a: "In a patient with poor oral or dental hygiene who develops necrotizing pneumonia or lung abscess." },
  { old: true, q: "What is the prevention before elective surgery with general anaesthesia?", a: "No food for 8 hours and no clear liquids for 2 hours. Antibiotics for 24 hours are for the patient in coma after emergency intubation." },
  { old: true, q: "What is the prevention in a patient after stroke?", a: "Swallowing assessment, ACE inhibitors for blood pressure control, and feeding in a semi recumbent position." },
  { old: true, q: "What does the chapter say about feeding tubes?", a: "The role of the nasogastric tube is uncertain, and postpyloric feeding is not better than gastric feeding." }
];

window.CH4_MCQS = [
  { q: "How does the chapter describe aspiration pneumonia?",
    o: ["A distinct entity separate from other pneumonias", "Part of a continuum that includes community- and hospital-acquired pneumonias", "A complication of mechanical ventilation only", "A form of chemical injury with no infection ever"], a: 1,
    why: "The chapter states it should not be considered a distinct entity but part of a continuum with community- and hospital-acquired pneumonias." },
  { q: "A patient aspirates while lying supine. Where is the infiltrate expected?",
    o: ["Basal segments of the lower lobe", "Superior lower lobe or posterior upper lobe", "Anterior segment of the upper lobe", "Right middle lobe"], a: 1,
    why: "In the supine position the affected segment is the superior lower lobe or the posterior upper lobe." },
  { q: "A patient aspirates while sitting upright. Where is the infiltrate expected?",
    o: ["Superior lower lobe", "Posterior upper lobe", "Basal segments of the lower lobe", "Apical segment"], a: 2,
    why: "In the upright position the affected segments are the basal segments of the lower lobe." },
  { q: "The chest X-ray is normal 6 hours after a witnessed aspiration in a patient who is not shocked and not intubated. What does the chapter say?",
    o: ["A normal X-ray excludes aspiration pneumonia at any stage", "The X-ray may be negative early in the course of the disease", "A normal X-ray means antibiotics are always needed", "A normal X-ray means the event was not an aspiration"], a: 1,
    why: "The chapter states the chest X-ray may be negative early in the course of the disease." },
  { old: true, q: "When does the chapter advise giving antibiotics in aspiration pneumonia?",
    o: ["After every witnessed aspiration", "Only when the patient is intubated", "With a history of aspiration and an abnormal X-ray, or a normal X-ray with severe illness", "Only when the culture is positive"], a: 2,
    why: "Antibiotics are given with a history of aspiration and an abnormal chest X-ray, or with a normal X-ray in the presence of severe illness such as shock and/or intubation." },
  { old: true, q: "What decides which antibiotic is used?",
    o: ["The patient's temperature", "The site of acquisition, community or hospital", "The patient's age", "The number of lobes involved"], a: 1,
    why: "The chapter says the choice is dictated by the site of acquisition, community or hospital, and MDR is covered if there is a risk factor." },
  { old: true, q: "Which patient should receive clindamycin according to the chapter?",
    o: ["Every patient with aspiration", "A patient with poor oral or dental hygiene who develops necrotizing pneumonia or lung abscess", "A patient with a normal chest X-ray", "A patient who is not intubated"], a: 1,
    why: "Clindamycin is recommended in a patient with poor oral or dental hygiene and the development of necrotizing pneumonia or lung abscess." },
  { old: true, q: "Which statement about prevention is correct?",
    o: ["Postpyloric feeding is superior to gastric feeding", "The role of nasogastric tubes in preventing aspiration pneumonia is uncertain", "Oral care does not matter", "No fasting is needed before elective surgery"], a: 1,
    why: "The chapter says the role of nasogastric tubes is uncertain and postpyloric feeding is not superior to gastric feeding. Oral care and fasting are both advised." },
  { old: true, q: "In the figure, a community acquired aspiration with a clear chest X-ray and a patient who is intubated: what is the branch?",
    o: ["Withhold antibiotics and observe", "Treat as severe illness and give antibiotics", "Discharge home", "Repeat the X-ray in one week"], a: 1,
    why: "A clear X-ray with severe illness, meaning shock and/or intubation, is treated with antibiotics; withholding applies only to mild to moderate illness." }
];

window.CH4_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 71-year-old man had a stroke 5 days ago. He has a nasogastric tube and is fed in a semi-recumbent position. Today the nurse witnessed him coughing and choking during a feed while he was lying flat on his back.",
    "Temperature 37.4 C, respiratory rate 22 per minute, blood pressure 132/78 mmHg, SpO2 94% on room air. He is awake, not in shock, and not intubated.",
    "Chest X-ray on the same day: no infiltrate. He has poor dental hygiene and several badly maintained teeth."
  ],
  steps: [
    { q: "Step 1. What has happened, and what is the working diagnosis?",
      o: [
        {"t": "Aspiration pneumonia: oropharyngeal contents reached the lower airways, causing a chemical pneumonitis, lung injury and then bacterial infection", "ok": true, "why": "Correct. That is the mechanism the chapter gives for aspiration pneumonia."},
        {"t": "Community acquired pneumonia acquired in the street", "why": "Wrong. The event is a witnessed aspiration, which is the mechanism the chapter describes for aspiration pneumonia."},
        {"t": "Ventilator-associated pneumonia", "why": "Wrong. He is not intubated, and VAP needs more than 48 to 72 hours of ventilation."},
        {"t": "Pulmonary embolism", "why": "Wrong. There is a witnessed choking episode during a feed, which points to aspiration, not to a clot."}
      ]},
    { q: "Step 2. If an infiltrate appears, which segment would you expect, given that he was lying flat?",
      o: [
        {"t": "The basal segments of the lower lobe", "why": "Wrong. Those are affected when the aspiration happens in the upright position."},
        {"t": "The superior lower lobe or the posterior upper lobe", "ok": true, "why": "Correct. If the aspiration happens in the supine position, the affected segments are the superior lower-lobe or posterior upper-lobe segments."},
        {"t": "The apical segment of the upper lobe", "why": "Wrong. That is not a gravity-dependent segment and it is not what the chapter lists."},
        {"t": "Any segment equally", "why": "Wrong. The chapter ties the segment to the position at the time of the event."}
      ]},
    { q: "Step 3. What are the two diagnostic findings of aspiration pneumonia?",
      o: [
        {"t": "Fever and a raised white cell count", "why": "Wrong. Those are supportive but not the two diagnostic findings."},
        {"t": "A positive blood culture and a pleural effusion", "why": "Wrong. Neither is part of the diagnostic pair in this chapter."},
        {"t": "A witnessed macroaspiration, and a chest infiltrate in a gravity-dependent segment", "ok": true, "why": "Correct. Those are the two findings the chapter prints."},
        {"t": "A witnessed aspiration and a normal chest X-ray", "why": "Wrong. A normal X-ray does not confirm the infiltrate. The second finding is a gravity-dependent infiltrate."}
      ]},
    { q: "Step 4. The chest X-ray today shows no infiltrate. What does that mean?",
      o: [
        {"t": "Aspiration pneumonia is excluded", "why": "Wrong. The chapter states the X-ray may be negative early in the disease."},
        {"t": "It must be something other than aspiration", "why": "Wrong. The witnessed event stands, and the film can be negative at the start."},
        {"t": "He needs an immediate CT chest to exclude pneumonia", "why": "Wrong. A CT is not the first step here, and it would not change the early-film caveat."},
        {"t": "Nothing reassuring: the chest X-ray may be negative early in the course of the disease", "ok": true, "why": "Correct. The chapter says the chest X-ray may be negative early, so a clear film today does not rule the process out."}
      ]},
    { q: "Step 5. Which investigations does the chapter list?",
      o: [
        {"t": "Chest X-ray, CBC, arterial blood gases, sputum gram stain and culture, and bronchoscopy for a large volume particulate aspirate", "ok": true, "why": "Correct. That is the list the chapter prints."},
        {"t": "Sputum culture only", "why": "Wrong. The chapter lists the chest X-ray, CBC, arterial blood gases, sputum gram stain and culture, and bronchoscopy in a large volume particulate aspirate."},
        {"t": "Bronchoscopy in every patient", "why": "Wrong. Bronchoscopy is for a large volume particulate aspirate, not for everyone."},
        {"t": "No investigations until he is febrile", "why": "Wrong. The investigations are listed for the diagnosis, and the film can be negative early."}
      ]},
    { old: true, q: "Step 6. He is not in shock and not intubated, and the X-ray is clear. The treatment part of this chapter gives antibiotics for a history of aspiration with an abnormal chest X-ray, or with a normal X-ray and severe illness such as shock or intubation. What does it advise now?",
      o: [
        {"t": "Start meropenem now", "why": "Wrong. That is not what the treatment algorithm does for a clear film in a mild to moderate illness."},
        {"t": "Withhold antibiotics and reassess in 48 to 72 hours", "ok": true, "why": "Correct. Antibiotics are for a history of aspiration with an abnormal chest X-ray, or with a normal X-ray but severe illness such as shock or intubation. He has neither, and the figure withholds antibiotics and reassesses at 48 to 72 hours."},
        {"t": "Start clindamycin now", "why": "Wrong. Clindamycin is for poor oral hygiene with necrotizing pneumonia or lung abscess, which he does not have yet."},
        {"t": "Start antibiotics and repeat the X-ray in a month", "why": "Wrong. The reassessment window in the treatment algorithm is 48 to 72 hours."}
      ]},
    { old: true, q: "Step 7. Two days later he is febrile with a new right basal infiltrate. He is still in hospital. What decides the antibiotic now?",
      o: [
        {"t": "Clindamycin in every patient", "why": "Wrong. Clindamycin is for poor oral or dental hygiene with necrotizing pneumonia or lung abscess. His dental hygiene is poor, so it is a possibility only if that picture develops."},
        {"t": "Nothing, because the first X-ray was clear", "why": "Wrong. The film can be negative early, and he now has a new infiltrate with fever."},
        {"t": "The site of acquisition, community or hospital, and cover for multidrug resistant organisms when the risk is present", "ok": true, "why": "Correct. The choice is tied to the site of acquisition and to MDR cover when the risk is there. He acquired it in hospital, so the hospital branch applies."},
        {"t": "Only the fever height matters", "why": "Wrong. The choice is driven by the site of acquisition and the MDR risk, not by the temperature alone."}
      ]}
  ]
};
