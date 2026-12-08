/* Chapter 4 - Aspiration pneumonia.
   Everything here is taken from the chapter pages: p20 (general principles, diagnosis, prevention, treatment)
   and p21 (Figure 4, the algorithmic approach to antibiotic therapy).
   Definitions are the book's own sentences; the second one is marked as a statement because the chapter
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
  { old: true, q: "Older edition: when are antibiotics given in aspiration pneumonia?", a: "With a history of aspiration and an abnormal chest X-ray, or with a history of aspiration and a normal chest X-ray but severe illness such as shock or intubation." },
  { old: true, q: "Older edition: what dictates the choice of antibiotic?", a: "The site of acquisition, community or hospital, and cover for multidrug resistant organisms when the risk is present." },
  { old: true, q: "Older edition: when is clindamycin recommended?", a: "In a patient with poor oral or dental hygiene who develops necrotizing pneumonia or lung abscess." },
  { old: true, q: "Older edition: what is the prevention before elective surgery with general anaesthesia?", a: "No food for 8 hours and no clear liquids for 2 hours. Antibiotics for 24 hours are for the patient in coma after emergency intubation." },
  { old: true, q: "Older edition: what is the prevention in a patient after stroke?", a: "Swallowing assessment, ACE inhibitors for blood pressure control, and feeding in a semi recumbent position." },
  { old: true, q: "Older edition: what does the chapter say about feeding tubes?", a: "The role of the nasogastric tube is uncertain, and postpyloric feeding is not better than gastric feeding." }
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
  { old: true, q: "In Figure 4, a community acquired aspiration with a clear chest X-ray and a patient who is intubated: what is the branch?",
    o: ["Withhold antibiotics and observe", "Treat as severe illness and give antibiotics", "Discharge home", "Repeat the X-ray in one week"], a: 1,
    why: "A clear X-ray with severe illness, meaning shock and/or intubation, is treated with antibiotics; withholding applies only to mild to moderate illness." }
];

window.CH4_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 71-year-old man had a stroke 5 days ago. He has a nasogastric tube and is fed in a semi-recumbent position. Today the nurse witnessed him coughing and choking during a feed.",
    "Temperature 37.4 C, respiratory rate 22 per minute, blood pressure 132/78 mmHg, SpO2 94% on room air. He is awake and not in shock, and he is not intubated.",
    "Chest X-ray on the same day: no infiltrate. He has poor dental hygiene and several badly maintained teeth."
  ],
  steps: [
    { q: "Step 1. What has happened, and what is the working diagnosis?",
      o: [
        { t: "A witnessed macroaspiration, so aspiration pneumonia is the working diagnosis", ok: true, why: "Correct. Witnessed macroaspiration is one of the two diagnostic findings in the chapter." },
        { t: "Hospital acquired pneumonia, because he is in hospital", why: "Wrong. The chapter places aspiration pneumonia on a continuum with community and hospital acquired pneumonia, and this event is an aspiration, not a new hospital acquired infection." },
        { t: "Nothing, a normal X-ray excludes it", why: "Wrong. The chapter states the chest X-ray may be negative early in the course of the disease." },
        { t: "Chemical pneumonitis only, so no follow-up is needed", why: "Wrong. Figure 4 begins with aspiration events including both aspiration pneumonia and chemical pneumonitis, and both need assessment." }
      ]},
    { q: "Step 2. Which segment would you expect to be affected if he had aspirated while lying flat?",
      o: [
        { t: "Superior lower lobe or posterior upper lobe", ok: true, why: "Correct. That is the gravity dependent segment in the supine position." },
        { t: "Basal segments of the lower lobe", why: "Wrong. Those are the segments affected in the upright position." },
        { t: "Right middle lobe only", why: "Wrong. The chapter describes gravity dependent segments, not the middle lobe specifically." },
        { t: "Apical segment of the upper lobe", why: "Wrong. That is not a gravity dependent segment in either position." }
      ]},
    { q: "Step 3. He has a clear X-ray, is not in shock and is not intubated. What does Figure 4 advise?",
      o: [
        { t: "Withhold antibiotics and observe, then reassess at 48 to 72 hours", ok: true, why: "Correct. A clear X-ray with mild to moderate illness goes to observation, with reassessment at 48 to 72 hours." },
        { t: "Start ampicillin-sulbactam now", why: "Wrong. That belongs to the abnormal X-ray branch of the algorithm." },
        { t: "Start vancomycin and cefepime", why: "Wrong. Those are for MDR risk in the hospital acquired branch, and he has neither the risk nor the abnormal X-ray." },
        { t: "Do nothing at all and stop following him", why: "Wrong. Observation still means reassessment at 48 to 72 hours, and if he deteriorates the branch changes." }
      ]},
    { q: "Step 4. Two days later he is febrile with a new infiltrate in the right lower lobe. Where was this acquired, and what does Figure 4 do first?",
      o: [
        { t: "Hospital acquired, so go down the hospital or long term care branch, then abnormal X-ray", ok: true, why: "Correct. He aspirated in hospital, and Figure 4 splits first on site of acquisition, then on the X-ray." },
        { t: "Community acquired, because he aspirated at home originally", why: "Wrong. The event happened in hospital, so the hospital branch applies." },
        { t: "Skip the branch and use Table 3 from chapter 3", why: "Wrong. Chapter 4 has its own algorithm for aspiration, and Table 3 is for community acquired pneumonia." },
        { t: "Repeat the X-ray and wait another week", why: "Wrong. He is now febrile with a new infiltrate, so treatment decisions start now." }
      ]},
    { q: "Step 5. In the hospital branch with an abnormal X-ray and no MDR risk, which choice fits the algorithm?",
      o: [
        { t: "Ampicillin-sulbactam, amoxicillin-clavulanate, cefepime, levofloxacin, piperacillin-tazobactam, meropenem or imipenem", ok: true, why: "Correct. That is the no MDR risk list in the hospital branch of Figure 4." },
        { t: "Ertapenem 1 g every 24 hours plus azithromycin", why: "Wrong. That is the chapter 3 no risk regimen for community acquired pneumonia, not the aspiration algorithm." },
        { t: "Vancomycin alone", why: "Wrong. Vancomycin covers MRSA, and there is no MDR risk here." },
        { t: "Clindamycin alone, because he has bad teeth", why: "Wrong. Clindamycin is for poor oral or dental hygiene with necrotizing pneumonia or lung abscess, and neither is present yet." }
      ]},
    { q: "Step 6. What else in his care does the chapter say should change?",
      o: [
        { t: "Oral care with brushing and removal of poorly maintained teeth, and keep feeding semi-recumbent", ok: true, why: "Correct. Both are in the prevention list, and the chapter notes the role of nasogastric tubes is uncertain and postpyloric feeding is not superior." },
        { t: "Switch him to postpyloric feeding because it is clearly better", why: "Wrong. The chapter states postpyloric feeding is not superior to gastric feeding." },
        { t: "Remove the nasogastric tube because it prevents aspiration", why: "Wrong. The chapter says the role of nasogastric tubes in preventing aspiration is uncertain, not that removal prevents it." },
        { t: "Stop oral care until the infection settles", why: "Wrong. Oral care with brushing and removal of poorly maintained teeth is part of prevention." }
      ]}
  ]
};
