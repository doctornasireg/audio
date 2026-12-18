/* Chapter summaries: one mind map of the chapter, then a condensed summary written as a study sheet.
   English, visual, mind map first. Content condensed from the chapter's own pages. */
window.SUMMARIES = {

24: {
  style: 'flow',
  map: { c: 'Bacterial resistance: mechanism and management', b: [
    { t: 'The three definitions', l: ['MDR: non-susceptible to one agent in at least three categories', 'XDR: all but two or fewer categories', 'PDR: every agent in every category'] },
    { t: 'Combination therapy', l: ['The mainstay in XDR and PDR', 'Kill more, block resistance, shorter therapy, better outcome', 'No beta-lactam adjustment in the first 48 hours, even with acute kidney injury'] },
    { t: 'CRE', l: ['E. coli, Klebsiella pneumoniae, Enterobacter, Citrobacter, Proteus', 'Known colonisation or prior CRE, or CRE and ESBL above 20 to 25 per cent', 'Plus carbapenem or colistin before, ICU or long ward stay, septic shock, immunosuppression'] },
    { t: 'MDR Pseudomonas', l: ['Neutropenia, severe immunosuppression, structural lung disease, solid tumour', 'Previous colonisation, or an anti-pseudomonal beta-lactam in three months', 'Hospital prevalence above 15 to 20 per cent'] },
    { t: 'Acinetobacter baumannii', l: ['Colistin plus imipenem or meropenem', 'Or tigecycline plus sulbactam, plus or minus rifampicin', 'Sulbactam 9 to 12 g a day, over 3 to 4 hours'] },
    { t: 'The definitive step', l: ['Identification and susceptibility', 'Resistance mechanism: KPC, OXA, MBL, NDM, VIM', 'MIC for carbapenem, colistin, aminoglycoside and the new agents'] },
    { t: 'Colistin outside the blood', l: ['Intrathecal for meningitis', 'Intrapleural for infected pleural fluid', 'Inhaled in VAP', 'Always with the intravenous dose'] }
  ] },
  blocks: [
    { h: 'The three definitions', 
      groups: [
        { t: 'MDR', chips: ['Non-susceptible to at least one agent in at least three categories'] },
        { t: 'XDR', chips: ['Non-susceptible to at least one agent in all but two or fewer categories'] },
        { t: 'PDR', chips: ['Non-susceptible to all agents in all categories'] }
      ] },
    { h: 'Combination therapy', p: ['It is the mainstay of treatment of XDR and PDR gram negative bacteria, and the chapter gives its four aims.'],
      groups: [
        { t: 'Four aims', chips: ['Maximizing bacterial killing', 'Minimizing emergence of resistance', 'Enabling a shorter therapy duration', 'Improving the clinical and microbiological outcome'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'Do not adjust beta-lactams in the first 48 hours', d: 'Even in the presence of acute kidney injury.' },
        { t: 'The algorithm starts with susceptibility', d: 'Identification, the resistance mechanism KPC, OXA, MBL, NDM or VIM, and the MIC for carbapenems, colistin, aminoglycosides and the new antibiotics, before the organism splits into CRE, MDR Pseudomonas or MDR Acinetobacter.' }
      ] },
    { h: 'Carbapenem-resistant Enterobacteriaceae', p: ['The bacterial pathogens are Escherichia coli, Klebsiella pneumoniae, Enterobacter, Citrobacter and Proteus.'],
      groups: [
        { t: 'Empiric risk', chips: ['Known colonization or prior CRE infection', 'CRE and ESBL prevalence above 20 to 25 per cent', 'Prior carbapenem or colistin', 'ICU admission or long ward admission', 'Septic shock', 'Immunosuppression', 'Multiple comorbidities'] }
      ] },
    { h: 'MDR Pseudomonas aeruginosa', p: ['First agent: meropenem, imipenem-cilastatin, piperacillin-tazobactam, cefepime, ceftolozane-tazobactam or meropenem-vaborbactam. Plus one of colistin, amikacin, ciprofloxacin or levofloxacin, with or without rifampicin. Inhaled colistin or an inhaled aminoglycoside is added to the intravenous therapy in hospital-acquired or ventilator-associated pneumonia.'],
      groups: [
        { t: 'Risk factors', chips: ['Neutropenia', 'Severe immunosuppression', 'Structural lung disease', 'Solid tumour', 'Previous MDR Pseudomonas colonization', 'Anti-pseudomonal beta-lactam within three months', 'Hospital prevalence above 15 to 20 per cent'] }
      ] },
    { h: 'Acinetobacter baumannii', p: ['Colistin plus imipenem or meropenem, or tigecycline plus sulbactam, plus or minus rifampicin.'],
      stats: [
        { n: '9 to 12 g', l: 'sulbactam a day, every 6 to 8 hours over 3 to 4 hours' },
        { n: 'MIC 16 mg/l', l: 'high-dose extended infusion may be considered' }
      ] },
    { h: 'Colistin outside the blood',
      groups: [
        { t: 'Intrathecal, MDR meningitis', chips: ['125,000 to 250,000 IU once daily'] },
        { t: 'Intrapleural, infected pleural fluid', chips: ['0.5 million units in 50 mL sodium chloride', 'every 12 hours through the drain', 'clamped 2 hours before drainage'] },
        { t: 'Inhalational, VAP', chips: ['2 million IU every 8 to 12 hours'] },
        { t: 'Every route', chips: ['combined with the intravenous colistin dose'] }
      ] }
  ]
},

25: {
  style: 'flow',
  map: { c: 'Community-acquired pneumonia', b: [
    { t: 'What it is', l: ['Pneumonia caught outside hospital', 'Cough and more sputum, a new infiltrate, one systemic feature', 'Not in hospital or long-term care for more than 14 days before onset'] },
    { t: 'Patterns on the film', l: ['Interstitial infiltrates', 'Lobar or multilobar consolidation', 'Lung cavity'] },
    { t: 'Organisms', l: ['Gram positive: Streptococcus pneumoniae, Staphylococcus aureus', 'Gram negative: Haemophilus influenzae, Moraxella catarrhalis', 'Atypical: Mycoplasma, Legionella, Chlamydia', 'Viruses: COVID-19, influenza', 'MRSA and Pseudomonas aeruginosa in the high-risk patient'] },
    { t: 'How ill is he', l: ['Pneumonia severity index (PSI): five classes, I to V', 'CURB-65: 0 to 5 points', 'PSI I and II outpatient, III to V inpatient', 'CURB-65 0 to 2 outpatient, 3 to 5 inpatient', 'American Thoracic Society (ATS) criteria: one major or three minor means severe'] },
    { t: 'Risk of a resistant organism', l: ['MRSA or Pseudomonas grown or colonised within the past year', 'PES score 5 or more', 'Antibiotics in the last three months, recent hospital, structural lung disease, immunosuppression'] },
    { t: 'Treatment', l: ['No risk: ertapenem plus a macrolide or a quinolone', 'Pseudomonas risk: cefepime, piperacillin-tazobactam, meropenem or imipenem-cilastatin plus a macrolide or a quinolone', 'MRSA risk: add vancomycin, teicoplanin or linezolid'] }
  ] },
  blocks: [
    { h: 'What it is', p: ['Community-acquired pneumonia is pneumonia picked up outside hospital. Four things fit together: symptoms of an acute lower respiratory infection such as cough and more sputum, a new or changed infiltrate on the chest x-ray, one systemic feature such as fever, chills or shivering, and a patient who was not in hospital or a long-term care facility for more than 14 days before the symptoms began.'],
      stats: [{ n: '14 days', l: 'in hospital or long-term care before onset takes it out of this group' }] },
    { h: 'Who is in front of you', p: ['The usual picture is fever, cough, pleurisy, dyspnea and more sputum, with an infiltrate on the film. The atypical picture leaves the chest out and shows malaise, myalgia, confusion or diarrhea instead, so the pneumonia can hide behind a confused elderly patient.'] },
    { h: 'Organisms, group by group',
      groups: [
        { t: 'Gram positive', chips: ['Streptococcus pneumoniae', 'Staphylococcus aureus'] },
        { t: 'Gram negative', chips: ['Haemophilus influenzae', 'Moraxella catarrhalis'] },
        { t: 'Atypical', chips: ['Mycoplasma', 'Legionella', 'Chlamydia'] },
        { t: 'Viruses', chips: ['COVID-19', 'Influenza'] },
        { t: 'Resistant, in the high-risk patient', chips: ['MRSA', 'Pseudomonas aeruginosa'] }
      ] },
    { h: 'The scores answer two different questions',
      p: ['The pneumonia severity index and CURB-65 decide whether he goes home or is admitted; the American Thoracic Society criteria decide whether he is severe enough for the ICU.'],
      groups: [
        { t: 'Pneumonia severity index', chips: ['Five classes, I to V', 'I and II outpatient', 'III to V inpatient'] },
        { t: 'CURB-65', chips: ['0 to 2 outpatient', '3 to 5 inpatient'] },
        { t: 'ATS severity', chips: ['One major criterion', 'Or three of the nine minor criteria'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'Which score for which decision', d: 'The guideline prefers the pneumonia severity index over CURB-65 to decide admission, and the ATS criteria to decide ICU admission.' },
        { t: 'Severe CAP', d: 'One major criterion, septic shock needing vasopressors or respiratory failure needing mechanical ventilation, or three of the nine minor criteria.' }
      ] },
    { h: 'Who may carry a resistant organism',
      groups: [
        { t: 'MRSA or Pseudomonas', chips: ['Grown or colonised within the past year', 'PES score of 5 or more', 'High risk by the local protocol'] },
        { t: 'Pseudomonas also follows', chips: ['Antibiotics in the last three months', 'Recent hospital or long-term care', 'COPD or cystic fibrosis', 'Immunosuppression', 'A previous respiratory isolate'] }
      ] },
    { h: 'The regimen follows that risk',
      groups: [
        { t: 'No risk', chips: ['ertapenem 1 g every 24 hours', 'plus a macrolide or a quinolone'] },
        { t: 'Pseudomonas risk', chips: ['cefepime', 'piperacillin-tazobactam', 'meropenem', 'imipenem-cilastatin', 'plus a macrolide or a quinolone'] },
        { t: 'MRSA risk', chips: ['add vancomycin, teicoplanin or linezolid'] }
      ],
      p: ['Add oseltamivir or zanamivir when the influenza test is positive.'] }
  ]
},

26: {
  style: 'flow',
  map: { c: 'Hospital-acquired and ventilator-associated pneumonia', b: [
    { t: 'Three names', l: ['Hospital-acquired pneumonia: 48 hours or more after admission', 'Ventilator-associated pneumonia: more than 48 to 72 hours after intubation', 'Ventilated hospital-acquired pneumonia: HAP that needed intubation'] },
    { t: 'Diagnosis', l: ['Fever 38.3 C, purulent sputum, white cells up or down, falling oxygenation, focal auscultation', 'New or worsening infiltrate on the film; CT or ultrasound if unclear', 'Ultrasound: shred sign, air bronchogram, lung hepatization'] },
    { t: 'Risk of a resistant gram-negative', l: ['Antibiotics in the last 90 days', 'More than five days in hospital before the ventilator', 'Previous colonisation with a resistant organism', 'Local ecology above 25 per cent resistant', 'ARDS or renal replacement before the pneumonia'] },
    { t: 'Risk of MRSA and of death', l: ['MRSA: antibiotics in 90 days, MRSA above 20 per cent of staphylococci, prior MRSA detection', 'Death: septic shock, ventilated hospital-acquired pneumonia'] },
    { t: 'Prevention', l: ['Daily sedation stop, daily extubation check, daily breathing trial', 'Head of the bed 30 to 45 degrees', 'Oral care with chlorhexidine, controversial', 'No routine closed suction'] },
    { t: 'Treatment', l: ['Start on the clinical criteria; CRP, procalcitonin and the infection score have no role', 'No risk: ertapenem, moxifloxacin, levofloxacin or a cephalosporin', 'Risk but stable: one broad agent covering more than 90 per cent of the likely gram-negatives', 'Risk with septic shock: two antipseudomonal agents, with Acinetobacter and ESBL cover where prevalent', 'De-escalate after 72 hours; 7 to 10 days, 10 to 14 when the risk is high'] }
  ] },
  blocks: [
    { h: 'What the three names mean',
      groups: [
        { t: 'Hospital-acquired', chips: ['48 hours or more after admission', 'Not incubating on admission'] },
        { t: 'Ventilator-associated', chips: ['More than 48 to 72 hours after endotracheal intubation'] },
        { t: 'Ventilated hospital-acquired', chips: ['HAP that needed endotracheal intubation'] }
      ] },
    { h: 'How it is diagnosed', p: ['The diagnosis rests on clinical and radiological criteria, not on a laboratory number. When the film is inconclusive, take a CT or use chest ultrasound.'],
      groups: [
        { t: 'Five clinical criteria', chips: ['Fever 38.3 C or more', 'Purulent or changed sputum', 'Leukocytosis or leukopenia', 'Fall in oxygenation', 'Focal abnormal auscultation'] },
        { t: 'Ultrasound signs', chips: ['Shred sign', 'Air bronchogram', 'Lung hepatization'] }
      ] },
    { h: 'Who is at risk',
      groups: [
        { t: 'Resistant gram-negative', chips: ['Antibiotics in the last 90 days', 'More than five days in hospital before the ventilator', 'Previous colonisation', 'Local ecology above 25 per cent resistant', 'ARDS before the pneumonia', 'Renal replacement before it'] },
        { t: 'MRSA', chips: ['Antibiotics in the last 90 days', 'MRSA above 20 per cent of staphylococci, or unknown', 'Prior MRSA detection'] },
        { t: 'Risk of death', chips: ['Septic shock', 'Ventilated hospital-acquired pneumonia'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'No role for CRP, procalcitonin or the infection score', d: 'Treatment starts on the clinical criteria for the diagnosis.' },
        { t: 'De-escalate after 72 hours', d: 'Change the broad empirical regimen to a narrower one once the results are back.' }
      ] },
    { h: 'What you give, and for how long',
      groups: [
        { t: 'No risk factor', chips: ['ertapenem', 'moxifloxacin', 'levofloxacin', 'a beta-lactam cephalosporin'] },
        { t: 'Risk factor, no high risk of death', chips: ['one broad-spectrum agent', 'covering more than 90 per cent of the likely gram-negatives', 'MRSA cover where staphylococci are more than 25 per cent MRSA'] },
        { t: 'Risk factor with septic shock', chips: ['two antipseudomonal agents', 'Acinetobacter cover where prevalent', 'ESBL Enterobacteriaceae cover where prevalent', 'MRSA cover where staphylococci are more than 25 per cent MRSA'] }
      ],
      stats: [
        { n: '7 to 10 days', l: 'low risk of MDR' },
        { n: '10 to 14 days', l: 'high risk of MDR' }
      ] },
    { h: 'Prevention is part of the chapter',
      groups: [
        { t: 'Do', chips: ['Daily interruption of sedation', 'Daily extubation check', 'Daily spontaneous breathing trial', 'Head of bed 30 to 45 degrees', 'Oral care with chlorhexidine, controversial'] },
        { t: 'Do not', chips: ['Closed or in-line suction'] }
      ] }
  ]
},
27: {
  style: 'flow',
  map: { c: 'Aspiration pneumonia', b: [
    { t: 'What happens', l: ['Oropharyngeal contents reach the lower airway', 'Chemical pneumonitis, lung injury, then bacterial infection', '5 to 15 per cent of community-acquired pneumonia'] },
    { t: 'Not a separate disease', l: ['Microaspiration also causes ordinary pneumonia', 'Same organisms, same course', 'One continuum with community- and hospital-acquired pneumonia'] },
    { t: 'Who aspirates', l: ['Swallowing trouble: stroke, dementia, epilepsy, multiple sclerosis, Parkinson disease, motor neurone disease', 'Lowered consciousness; general anaesthetic or throat procedures', 'Gastrointestinal disease and delayed gastric emptying', 'Older age, frailty, sarcopenia', 'Poor cough'] },
    { t: 'Where the infiltrate sits', l: ['Witnessed macroaspiration plus a gravity-dependent infiltrate', 'Supine: superior lower lobe or posterior upper lobe', 'Upright: basal segments of the lower lobe', 'The film can be normal early'] },
    { t: 'Antibiotics', l: ['Aspiration with an abnormal film', 'Aspiration with a normal film but shock or intubation', 'Choice follows where it was caught and the resistant risk', 'Clindamycin for necrotising pneumonia or abscess with poor dental hygiene'] },
    { t: 'Prevention', l: ['No food for 8 hours and no clear fluids for 2 hours before elective anaesthesia', 'After stroke: swallowing assessment, blood pressure control, semi-recumbent feeding', 'Feeding tube role uncertain; postpyloric feeding is no better than gastric'] }
  ] },
  blocks: [
    { h: 'What it is', p: ['Aspiration pneumonia comes from inhalation of oropharyngeal contents into the lower airways, which gives a chemical pneumonitis, lung injury, and then bacterial infection. It is not a separate disease: microaspiration causes ordinary pneumonia too, with the same organisms and the same course, so it belongs on one continuum with community- and hospital-acquired pneumonia.'],
      stats: [{ n: '5 to 15 per cent', l: 'of community-acquired pneumonia' }] },
    { h: 'Who it happens to',
      groups: [
        { t: 'Swallowing dysfunction', chips: ['Stroke', 'Dementia', 'Epilepsy', 'Multiple sclerosis', 'Parkinson disease', 'Motor neurone disease'] },
        { t: 'Other routes', chips: ['Lowered level of consciousness', 'General anaesthetic or throat procedure', 'Gastrointestinal disease', 'Delayed gastric emptying such as obesity or pregnancy'] },
        { t: 'General', chips: ['Older age', 'Frailty', 'Sarcopenia', 'Poor cough from upper airway or neuromuscular disease'] }
      ] },
    { h: 'Diagnosis is two findings',
      groups: [
        { t: 'The two findings', chips: ['A witnessed macroaspiration', 'An infiltrate in a gravity-dependent segment'] },
        { t: 'Supine event', chips: ['Superior lower lobe', 'Posterior upper lobe'] },
        { t: 'Upright event', chips: ['Basal segments of the lower lobe'] }
      ],
      p: ['The chest x-ray can be normal early in the course of the disease.'] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'When antibiotics go in', d: 'With a history of aspiration and an abnormal chest x-ray, or with a history of aspiration and a normal chest x-ray but severe illness such as shock or intubation.' },
        { t: 'What decides the choice', d: 'The site of acquisition, community or hospital, plus cover for resistant organisms when the risk is present.' }
      ] },
    { h: 'Prevention',
      groups: [
        { t: 'Before elective anaesthesia', chips: ['No food for 8 hours', 'No clear fluids for 2 hours'] },
        { t: 'After stroke', chips: ['Swallowing assessment', 'Blood pressure control with ACE inhibitors', 'Feeding semi-recumbent'] },
        { t: 'Feeding tubes', chips: ['Nasogastric role uncertain', 'Postpyloric no better than gastric'] }
      ],
      p: ['Antibiotics for 24 hours are for the patient in coma after emergency intubation. Clindamycin is kept for necrotising pneumonia or lung abscess in a patient with poor oral or dental hygiene.'] }
  ]
},

28: {
  style: 'flow',
  map: { c: 'Catheter-related blood stream infection', b: [
    { t: 'Two definitions', l: ['CRBSI: the line is the source, same organism in the line and in the blood, needs microbiology', 'CLABSI: line in place more than 48 hours, no other source, surveillance only'] },
    { t: 'When to suspect it', l: ['A local sign at the site', 'Metastatic infection such as lung abscess or endocarditis', 'Fever or chills with no other source', 'Persistent infection with skin organisms such as coagulase-negative staphylococci'] },
    { t: 'Confirming with the line in', l: ['Paired quantitative cultures, central to peripheral 3 to 1', 'Differential time to positivity above 120 minutes', 'Skin culture plus peripheral blood culture'] },
    { t: 'Confirming after removal', l: ['Catheter tip culture above 15 colonies', 'Quantitative catheter culture above 1000 CFU', 'The same organism in the peripheral blood'] },
    { t: 'High risk of complications', l: ['Hemodynamic instability, neutropenia below 500', 'Organ transplant, intravascular device', 'Suppuration or erythema above 0.5 cm at the entry'] },
    { t: 'Treatment', l: ['Gram-positive cover for everyone, vancomycin first line', 'Gram-negative cover in neutropenia, transplant, femoral line, long ICU stay, heavy colonisation', 'Candida cover with an echinocandin in the unstable or previously azole-exposed', 'Complicated 4 to 6 weeks with echocardiography; uncomplicated 7 to 14 days by organism'] }
  ] },
  blocks: [
    { h: 'Two definitions that are not the same',
      groups: [
        { t: 'CRBSI', chips: ['The catheter is the source', 'Same organism in the line and in the blood', 'Needs microbiological data'] },
        { t: 'CLABSI', chips: ['Line in place more than 48 hours', 'No other source of infection', 'Surveillance definition, no microbiology needed'] }
      ] },
    { h: 'When to suspect it',
      groups: [
        { t: 'Four findings', chips: ['A local sign at the site', 'Metastatic infection such as lung abscess or endocarditis', 'Fever or chills with no other source', 'Persistent infection with skin organisms such as coagulase-negative staphylococci'] }
      ] },
    { h: 'How it is confirmed',
      groups: [
        { t: 'With the line in', chips: ['Paired quantitative cultures, central to peripheral 3 to 1', 'Differential time to positivity above 120 minutes', 'Skin culture around the entry plus peripheral blood culture'] },
        { t: 'After removal', chips: ['Catheter tip culture above 15 colonies', 'Quantitative catheter culture above 1000 CFU', 'The same organism in the peripheral blood'] }
      ] },
    { h: 'Which technique, and when the line comes out',
      flow: [
        'High risk of complications: remove the catheter tip and send a peripheral blood culture',
        'No high risk, and a differential time to positivity or a quantitative culture available: keep the line',
        'Neither available: remove the tip and send a peripheral blood culture',
        'A positive culture means adapt the antibiotic',
        'A negative culture means look for another diagnosis'
      ] },
    { h: 'High risk of complications',
      groups: [
        { t: 'Five findings', chips: ['Hemodynamic instability', 'Neutropenia below 500 per mm3', 'Organ transplantation', 'An intravascular device such as a pacemaker or prosthetic valve', 'Suppuration, induration or erythema above 0.5 cm at the entry'] }
      ] },
    { h: 'Treatment',
      groups: [
        { t: 'Everyone', chips: ['Gram-positive cover', 'vancomycin first line'] },
        { t: 'Daptomycin', chips: ['septic shock', 'acute kidney injury', 'recent vancomycin for more than a week'] },
        { t: 'Gram-negative cover', chips: ['neutropenia below 500', 'transplant', 'femoral line', 'long ICU stay', 'heavy colonisation'] },
        { t: 'Candida cover', chips: ['an echinocandin first line', 'unstable patient', 'after azole exposure', 'where non-albicans Candida is common'] }
      ] },
    { h: 'How long',
      stats: [
        { n: '4 to 6 weeks', l: 'complicated: endocarditis, septic thrombophlebitis, osteomyelitis, with echocardiography' },
        { n: '7 to 14 days', l: 'uncomplicated, by organism' }
      ],
      p: ['Linezolid is used only when the other agents are contraindicated.'] }
  ]
},

29: {
  style: 'flow',
  map: { c: 'Abdominal infection', b: [
    { t: 'What it covers', l: ['Infection of the intraperitoneal organs', 'A wide spectrum: clinical condition, anatomic derangement, organisms, risk factors, management'] },
    { t: 'Two ways to classify it', l: ['By place: community-acquired or healthcare associated', 'Clinically: uncomplicated or complicated', 'Uncomplicated stays inside one organ and does not reach the peritoneum', 'Complicated reaches the peritoneum, localised or diffuse'] },
    { t: 'Three types of peritonitis', l: ['Primary: diffuse bacterial infection, gut integrity intact, no source found at surgery', 'Secondary: the commonest, after loss of gut integrity or from infected viscera', 'Tertiary: recurrent infection after a primary or secondary episode'] },
    { t: 'Organisms by type', l: ['Primary: E coli, Enterococcus, Streptococcus, Klebsiella', 'Secondary: E coli, Bacteroides fragilis, Clostridium, other anaerobes, Klebsiella', 'Tertiary: Pseudomonas, Enterobacter, Acinetobacter, Klebsiella, Enterococcus, Staph aureus, Candida'] },
    { t: 'Who does badly', l: ['Age above 70, a medical comorbidity, an immunocompromising condition', 'Source control delayed beyond 24 hours', 'Inadequate debridement or drainage', 'APACHE II above 15'] },
    { t: 'Community-acquired: the regimen', l: ['No third generation cephalosporins, because ESBLs are common', 'Low to moderate risk: ertapenem, tigecycline, high dose cefepime plus metronidazole, ceftazidime-avibactam or ceftolozane-tazobactam plus metronidazole', 'High risk: meropenem or imipenem-cilastatin; piperacillin-tazobactam generally not recommended in severe cases', 'Plus or minus vancomycin, teicoplanin or linezolid'] },
    { t: 'Healthcare associated: the regimen', l: ['Start from the higher-risk community-acquired agents', 'The choice follows ICU resistance, comorbidity and prior broad spectrum antibiotics', 'Cover enterococci and/or MRSA, multidrug resistant gram negatives, plus or minus antifungal'] }
  ] },
  blocks: [
    { h: 'What it is, and the two ways it is split',
      p: ['An intra-abdominal infection is an infection of the intraperitoneal organs, and its spectrum is wide: the clinical condition, the extent of anatomic derangement, the organisms, the risk factors and the management all move.',
          'It is split by place into community-acquired and healthcare associated, and clinically into uncomplicated, which stays inside one organ and does not reach the peritoneum, and complicated, which passes the organ and gives localised or diffuse peritonitis.'] },
    { h: 'Three types of peritonitis',
      groups: [
        { t: 'Primary', chips: ['Diffuse bacterial infection', 'Gastrointestinal tract intact', 'No source found at surgery'] },
        { t: 'Secondary', chips: ['The commonest form', 'Loss of gut integrity', 'Perforated hollow viscus or anastomotic leak', 'Infected viscera'] },
        { t: 'Tertiary', chips: ['Recurrent after a primary or secondary episode', 'Persistent or recurrent after source control'] }
      ] },
    { h: 'Organisms by type',
      groups: [
        { t: 'Primary', chips: ['E coli', 'Enterococcus', 'Streptococcus', 'Klebsiella'] },
        { t: 'Secondary', chips: ['E coli', 'Bacteroides fragilis', 'Clostridium', 'Other anaerobes', 'Klebsiella'] },
        { t: 'Tertiary', chips: ['Pseudomonas', 'Enterobacter', 'Acinetobacter', 'Klebsiella', 'Enterococcus', 'Staph aureus', 'Candida'] }
      ] },
    { h: 'Who does badly',
      p: ['A medical comorbidity such as renal or liver disease, malignancy or chronic malnutrition, and an immunocompromising condition such as poorly controlled diabetes, long-term high dose corticosteroid, other immunosuppressive agents, neutropenia, advanced HIV or a B or T leukocyte deficiency.'],
      stats: [
        { n: 'above 70', l: 'age, in years' },
        { n: '24 hours', l: 'delay in source control beyond this' },
        { n: 'APACHE II above 15', l: 'severity score' }
      ] },
    { h: 'Before the antibiotic',
      flow: [
        'Routine history, physical examination and laboratory investigations',
        'Rapid restoration of intravascular volume',
        'Source control',
        'CT scan when the patient is not going to immediate laparotomy, the imaging modality of choice for the abdominal source',
        'Culture and gram stain of the peritoneal collection, with a blood culture',
        'Start empirical antibiotic coverage'
      ] },
    { h: 'Community-acquired: the regimens',
      groups: [
        { t: 'Low to moderate risk', chips: ['ertapenem', 'tigecycline', 'cefoperazone-sulbactam', 'high dose cefepime + metronidazole', 'ceftazidime-avibactam + metronidazole', 'ceftolozane-tazobactam + metronidazole'] },
        { t: 'High risk', chips: ['meropenem', 'imipenem-cilastatin', 'piperacillin-tazobactam', 'ceftazidime-avibactam + metronidazole', 'ceftolozane-tazobactam + metronidazole', 'plus or minus vancomycin, teicoplanin or linezolid'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'No third generation cephalosporins', d: 'They are not used in community-acquired intra-abdominal infection, because the prevalence of ESBLs in the population is high.' },
        { t: 'Piperacillin-tazobactam in severe cases', d: 'It is generally not recommended in severe cases, because of the high failure rate.' }
      ] },
    { h: 'Healthcare associated: the regimen',
      p: ['The broader-spectrum agents used for the higher-risk community-acquired patient become the starting point. The choice depends on the prevalence of multidrug resistance in the ICU, on other comorbidities, and on prior exposure to broad spectrum antibiotics.'],
      groups: [
        { t: 'Cover', chips: ['enterococci and/or MRSA: vancomycin, teicoplanin or linezolid', 'multidrug resistant gram negative bacteria', 'plus or minus antifungal therapy'] }
      ] }
  ]
},

30: {
  style: 'flow',
  map: { c: 'Fungal classification and antifungal therapy', b: [
    { t: 'Three shapes of fungus', l: ['Yeasts: Candida, Cryptococcus', 'Molds: Aspergillus, Mucorales', 'Dimorphic fungi: Histoplasma, Blastomyces, Coccidioides, Sporothrix'] },
    { t: 'Four drug classes', l: ['Echinocandins act on the cell wall', 'Azoles act on ergosterol synthesis in the membrane', 'Polyenes bind ergosterol in the membrane', 'Flucytosine acts on nucleic acid synthesis'] },
    { t: 'Echinocandins', l: ['Caspofungin 70 mg then 50 mg, raised to 70 mg above 80 kg', 'Micafungin and anidulafungin 100 mg', 'No central nervous system or urine penetration'] },
    { t: 'Azoles', l: ['Fluconazole, voriconazole, posaconazole, isavuconazole', 'Voriconazole needs level monitoring and causes visual disturbance', 'Posaconazole is given with a full fat meal', 'Azoles prolong the QT interval'] },
    { t: 'Polyenes and flucytosine', l: ['Amphotericin B deoxycholate: renal toxicity, reduced by saline loading', 'Liposomal amphotericin: a reaction follows the infusion', 'Flucytosine is never used alone'] }
  ] },
  blocks: [
    { h: 'How the fungi are classified',
      groups: [
        { t: 'Yeasts', chips: ['Candida', 'Cryptococcus'] },
        { t: 'Molds', chips: ['Aspergillus', 'Mucorales'] },
        { t: 'Dimorphic fungi', chips: ['Histoplasma', 'Blastomyces', 'Coccidioides', 'Sporothrix'] }
      ] },
    { h: 'The four drug classes and where each one hits',
      groups: [
        { t: 'Echinocandins', chips: ['act on the cell wall'] },
        { t: 'Azoles', chips: ['act on ergosterol synthesis in the membrane'] },
        { t: 'Polyenes', chips: ['bind the ergosterol already in the membrane'] },
        { t: 'Flucytosine', chips: ['acts on nucleic acid synthesis'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'Echinocandins do not reach the brain or the urine', d: 'That decides when they cannot be the drug.' },
        { t: 'Flucytosine is never used alone', d: 'It is always given with a second agent.' }
      ] },
    { h: 'What to watch with each group',
      groups: [
        { t: 'Azoles', chips: ['voriconazole needs level monitoring', 'voriconazole causes visual disturbance', 'posaconazole with a full fat meal', 'azoles prolong the QT interval'] },
        { t: 'Polyenes', chips: ['amphotericin B deoxycholate: renal toxicity, reduced by saline loading', 'liposomal amphotericin: a reaction follows the infusion'] }
      ] },
    { h: 'Echinocandin dosing',
      stats: [
        { n: '70 then 50 mg', l: 'caspofungin, raised to 70 mg above 80 kg' },
        { n: '100 mg', l: 'micafungin and anidulafungin' }
      ] }
  ]
},
  31: {
  "style": "flow",
  "map": {
    "c": "Fungal infection in critically ill patients",
    "b": [
      {
        "t": "The organisms",
        "l": [
          "Candida and Aspergillus are the commonest in the critically ill",
          "Less common: Zygomycetes, Histoplasma, Cryptococcus, Blastomyces, Coccidioides",
          "Candidiasis is the leading fungal infection in the ICU",
          "C. albicans first, then C. parapsilosis, C. glabrata, C. tropicalis"
        ]
      },
      {
        "t": "Risk factors",
        "l": [
          "Immunocompromise: HIV, hematological malignancy, stem cell transplant, neutropenia, chemotherapy, immunosuppressants, liver disease, diabetes, renal failure and dialysis, burns, malnutrition",
          "Respiratory compromise: cystic fibrosis, bronchiectasis, COPD, intubation and mechanical ventilation",
          "Invasive procedures: central venous catheters, parenteral nutrition, urinary catheter, peritoneal dialysis catheter, implanted devices"
        ]
      },
      {
        "t": "Diagnosis",
        "l": [
          "Microscopy and culture of blood, body fluid and tissue",
          "Beta-D glucan: below 60 negative, above 80 positive, 60 to 80 borderline",
          "Mannan antigen with anti-mannan antibody",
          "Galactomannan, specific for invasive aspergillosis",
          "Molecular: FilmArray from a positive blood culture, the 12 candida panel, multiplex PCR"
        ]
      },
      {
        "t": "Two scores for invasive candidiasis",
        "l": [
          "Colonization is a pre-requisite for invasion",
          "Colonization index: sites colonized divided by sites cultured, threshold 0.5, positive predictive value 66%, negative predictive value 100%",
          "Candida score: multifocal colonization 1, surgery 1, total parenteral nutrition 1, sepsis 2",
          "Threshold 2.5, positive predictive value 16%, negative predictive value 98%"
        ]
      },
      {
        "t": "Four prescribing strategies",
        "l": [
          "Prophylaxis: to prevent infection in at-risk hosts",
          "Empirical: for signs and symptoms in an at-risk ICU host",
          "Pre-emptive: for positive non-culture tests or radiology",
          "Targeted: for microbiological evidence of proven infection"
        ]
      },
      {
        "t": "When therapy starts",
        "l": [
          "Empirical: abdominal sepsis, or high risk by prediction scores",
          "Biomarkers modify the empirical decision",
          "Targeted: a positive blood culture",
          "Prophylaxis is not recommended in immunocompetent critically ill patients"
        ]
      },
      {
        "t": "A positive candida blood culture",
        "l": [
          "Remove all existing central venous catheters",
          "Blood cultures every other day until the candidemia clears",
          "Continue the antifungal 2 weeks after the first negative culture",
          "De-escalate to fluconazole if stable and the report is pending",
          "Eye examination before discharge, echocardiography if it persists",
          "Echinocandins are not used: poor CNS and vitreal penetration",
          "Amphotericin B 1 mg/kg, or AmBisome 5 mg/kg"
        ]
      },
      {
        "t": "Pulmonary aspergillosis",
        "l": [
          "Invasive: the severe form, mainly immunocompromised, neutropenia and stem cell transplant the main risks",
          "It still occurs without neutropenia in burns, chronic renal disease, liver failure and diabetes",
          "Symptoms look like pneumonia unresponsive to antibiotics, and it can reach the brain",
          "Aspergilloma: a fungus ball in the sinuses or an old cavity, hemoptysis the commonest symptom",
          "Allergic bronchopulmonary: asthma or cystic fibrosis",
          "Voriconazole is the primary regimen, an echinocandin is never monotherapy"
        ]
      },
      {
        "t": "The 72-hour decision",
        "l": [
          "An abdominal surgical case with anastomotic leakage goes straight to early therapy",
          "Without leakage the risk factors bring the patient in: multiple organ failure, sepsis of unknown origin, multisite colonization, ventilation beyond 7 days, broad-spectrum antibiotics",
          "Blood for beta-D glucans or mannan, plus a blood culture",
          "At 72 hours the Candida score is crossed with the beta-D glucan"
        ]
      },
      {
        "t": "The agents themselves",
        "l": [
          "Echinocandins: IV only, low CSF penetration, no renal adjustment",
          "Anidulafungin 200 mg then 100 mg daily, half-life 24 to 26 hours",
          "Caspofungin 70 mg then 50 mg daily, half-life 9 to 11 hours, 35 mg in Child-Pugh 7 to 8",
          "Micafungin 100 mg daily, no loading dose",
          "Flucytosine is never used alone",
          "Amphotericin B causes nephrotoxicity, voriconazole the CNS and visual effects, the azoles the QT"
        ]
      }
    ]
  },
  "blocks": [
    {
      "h": "What this chapter is about",
      "p": [
        "Fungal infection in the critically ill is mostly Candida and Aspergillus, and candidiasis is the leading fungal infection in intensive care units. The chapter walks the risk factors, the diagnostic techniques, the two scores that decide who gets treated, the four prescribing strategies, the steps after a positive candida blood culture, and pulmonary aspergillosis with its three syndromes.",
        "Candida colonization comes first: it is a pre-requisite for invasion, and a breach in the skin, gut or mucosa together with a suppressed immune response lets the organism in."
      ]
    },
    {
      "h": "Risk factors, in three groups",
      "groups": [
        {
          "t": "Immunocompromise",
          "chips": [
            "HIV",
            "Hematological malignancy",
            "Stem cell transplant",
            "Neutropenia",
            "Chemotherapy",
            "Immunosuppressants",
            "Solid organ transplant",
            "Long-term steroids",
            "Liver disease",
            "Diabetes",
            "Renal failure and hemodialysis",
            "Burns",
            "Malnutrition"
          ]
        },
        {
          "t": "Respiratory compromise",
          "chips": [
            "Cystic fibrosis",
            "Bronchiectasis",
            "COPD",
            "Tracheal intubation and ventilation"
          ]
        },
        {
          "t": "Invasive procedures",
          "chips": [
            "Central venous catheters",
            "Parenteral nutrition",
            "Urinary catheterization",
            "Peritoneal dialysis catheters",
            "Implanted prosthetics and devices"
          ]
        }
      ]
    },
    {
      "h": "How it is diagnosed",
      "groups": [
        {
          "t": "Microscopy and culture",
          "chips": [
            "Blood",
            "Body fluid",
            "Tissue"
          ]
        },
        {
          "t": "Biomarkers",
          "chips": [
            "Beta-D glucan",
            "Mannan antigen",
            "Anti-mannan antibody",
            "Galactomannan"
          ]
        },
        {
          "t": "Molecular",
          "chips": [
            "FilmArray from a positive blood culture",
            "12 candida panel",
            "Multiplex PCR from blood or BAL"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Beta-D glucan",
          "d": "Below 60 pg/ml negative, above 80 pg/ml positive, 60 to 80 borderline. False positives: renal replacement therapy, blood transfusions or blood products, beta-lactam antibiotics, albumin."
        },
        {
          "t": "Galactomannan",
          "d": "Specific for invasive aspergillosis. Cut-off 0.5 in serum, 0.5 to 1 in BAL, 0.5 to 2 in CSF. False positives: beta-lactam antibiotics, aspiration pneumonia, Plasmalyte."
        }
      ]
    },
    {
      "h": "The two scores that decide who is treated",
      "stats": [
        {
          "n": "0.5",
          "l": "colonization index threshold"
        },
        {
          "n": "66%",
          "l": "its positive predictive value"
        },
        {
          "n": "100%",
          "l": "its negative predictive value"
        },
        {
          "n": "2.5",
          "l": "Candida score threshold"
        }
      ],
      "groups": [
        {
          "t": "Colonization index",
          "chips": [
            "Non-blood sites colonized divided by sites cultured",
            "Threshold 0.5",
            "Positive predictive value 66%",
            "Negative predictive value 100%"
          ]
        },
        {
          "t": "Candida score",
          "chips": [
            "Multifocal colonization 1",
            "Surgery 1",
            "Total parenteral nutrition 1",
            "Sepsis 2",
            "Threshold 2.5",
            "Positive predictive value 16%",
            "Negative predictive value 98%"
          ]
        }
      ]
    },
    {
      "h": "Four prescribing strategies",
      "groups": [
        {
          "t": "Prophylaxis",
          "chips": [
            "To prevent fungal infection in at-risk hosts",
            "Not recommended in immunocompetent critically ill patients"
          ]
        },
        {
          "t": "Empirical",
          "chips": [
            "For signs and symptoms in an at-risk ICU host",
            "Indicated in abdominal sepsis",
            "Or without abdominal sepsis when prediction scores put the patient at high risk"
          ]
        },
        {
          "t": "Pre-emptive",
          "chips": [
            "For positive non-culture tests",
            "Or for radiology"
          ]
        },
        {
          "t": "Targeted",
          "chips": [
            "For microbiological evidence of proven infection",
            "Documented candidiasis with a positive blood culture"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Biomarkers",
          "d": "Beta-D glucan and the other biomarkers are used to modify the empirical antifungal treatment, not to start it on their own."
        }
      ]
    },
    {
      "h": "A positive candida blood culture, step by step",
      "flow": [
        "Remove all existing central venous catheters",
        "Take blood cultures every other day until the candidemia is cleared",
        "Continue the antifungal for 2 weeks after the first negative blood culture",
        "If the patient is stable and the susceptibility report is pending, de-escalate to fluconazole",
        "Examine the eye before discharge, preferably once the candidemia is controlled",
        "Consider echocardiography if the candidemia persists on appropriate therapy"
      ],
      "callouts": [
        {
          "t": "Echinocandins are not recommended",
          "d": "Because of poor CNS and vitreal penetration. Amphotericin B 1 mg/kg IV once daily, or AmBisome (liposomal amphotericin) 5 mg/kg IV once daily, is the preferred therapy."
        },
        {
          "t": "Localised infection",
          "d": "Endophthalmitis, CNS candidiasis, osteomyelitis, endocarditis, septic arthritis and pyelonephritis each carry their own regimen, and surgical intervention is part of several of them."
        }
      ]
    },
    {
      "h": "Pulmonary aspergillosis, three syndromes",
      "groups": [
        {
          "t": "Invasive (IPA)",
          "chips": [
            "The severe form",
            "Mainly immunocompromised",
            "Neutropenia and stem cell transplant the main risks",
            "Occurs without neutropenia in burns, chronic renal disease, liver failure, diabetes",
            "Looks like pneumonia unresponsive to antibiotics",
            "Can reach the brain: seizures, infarction, hemorrhage, meningitis"
          ]
        },
        {
          "t": "Aspergilloma",
          "chips": [
            "A ball of noninvasive Aspergillus",
            "Sinuses, maxillary the commonest",
            "Or a pre-existing cavity, usually the apex",
            "Bullous emphysema, TB, sarcoidosis",
            "Hemoptysis the commonest symptom"
          ]
        },
        {
          "t": "Allergic bronchopulmonary",
          "chips": [
            "Noninvasive",
            "Exaggerated immune response",
            "Preexisting asthma or cystic fibrosis"
          ]
        }
      ],
      "flow": [
        "Primary: voriconazole 6 mg/kg every 12 hours on day 1, then 4 mg/kg every 12 hours",
        "Alternative: isavuconazole 200 mg every 8 hours for 6 doses, then 200 mg daily",
        "Alternative: posaconazole as delayed-release tablets, suspension or intravenous",
        "Alternative: liposomal amphotericin B, 5 to 10 mg/kg in CNS infection",
        "Resistant cases: an echinocandin added to voriconazole, never as monotherapy"
      ],
      "callouts": [
        {
          "t": "CT chest",
          "d": "A nodule, the halo sign and the air crescent sign, but none of them is specific and they can appear in other lesions such as disseminated malignancy."
        }
      ]
    },
    {
      "h": "The 72-hour decision, and the line",
      "flow": [
        "An abdominal surgical case with anastomotic leakage starts early antifungal therapy straight away",
        "Without leakage, five risk factors decide: multiple organ failure, sepsis of unknown origin, multisite colonization, ventilation beyond 7 days, broad-spectrum antibiotics",
        "Withdraw blood for beta-D glucans or mannan with anti-mannan, and a blood culture",
        "Start early therapy, then assess at 72 hours",
        "Score below 3 with a beta-D glucan below 80 or negative: stop",
        "Score exactly 3 with a beta-D glucan of 80 or more or positive: continue",
        "Score above 3 with a beta-D glucan below 80 or negative: stop"
      ],
      "callouts": [
        {
          "t": "If the blood culture is positive",
          "d": "Remove the central line within 24 hours, de-escalate to fluconazole if stable and the susceptibility report is pending, continue 2 weeks after the first negative culture, ophthalmic consultation to rule out endophthalmitis, and echocardiography if the candidemia persists despite adequate therapy."
        }
      ]
    },
    {
      "h": "The agents themselves",
      "groups": [
        {
          "t": "Echinocandins",
          "chips": [
            "Anidulafungin 200 mg loading then 100 mg daily",
            "Half-life 24 to 26 hours",
            "Chemical degradation in serum",
            "Caspofungin 70 mg loading then 50 mg daily",
            "Half-life 9 to 11 hours",
            "35 mg after loading in Child-Pugh 7 to 8",
            "Micafungin 100 mg daily, no loading dose",
            "All intravenous, low CSF penetration, no renal adjustment"
          ]
        },
        {
          "t": "Where they fail",
          "chips": [
            "Fluconazole and C. krusei",
            "Amphotericin B and C. lusitaniae",
            "Echinocandins and Cryptococcus, Zygomycetes, Fusarium",
            "C. parapsilosis only weakly covered by the candins",
            "Flucytosine never alone",
            "Amphotericin B high dose for Zygomycetes, voriconazole high dose for Fusarium"
          ]
        },
        {
          "t": "Adverse effects",
          "chips": [
            "Nephrotoxicity: amphotericin B",
            "Also possible with intravenous itraconazole or voriconazole",
            "Abdominal discomfort: the azoles",
            "Rash and photosensitivity: the azoles, voriconazole in malignancy",
            "Infusion reactions: amphotericin B and the echinocandins",
            "CNS and visual disturbances: voriconazole",
            "Cardiomyopathy: itraconazole",
            "QT prolongation: the azoles"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Guideline first line",
          "d": "Candidemia: caspofungin, micafungin or anidulafungin, with fluconazole 800 mg loading then 400 mg daily as the alternative. Invasive aspergillosis: voriconazole 6 mg/kg every 12 hours for 2 doses then 4 mg/kg every 12 hours, with lipid amphotericin B, caspofungin, micafungin, posaconazole or itraconazole as alternatives."
        }
      ]
    }
  ]
},
  33: {
  "style": "flow",
  "map": {
    "c": "Specific types of infections",
    "b": [
      {
        "t": "Urinary tract infection",
        "l": [
          "Uncomplicated: local bladder signs, no systemic disease",
          "Complicated: extends beyond the bladder, fever, chills, rigors, sepsis",
          "Catheter-associated: symptomatic bacteriuria with a catheter within 48 hours",
          "Pyuria above 10 white cells, symptoms, and bacteriuria",
          "Above 1000/ml with a catheter, above 100000/ml without",
          "CAUTI pathogens: Klebsiella, E. coli, Proteus, Pseudomonas, Enterococcus, MRSA"
        ]
      },
      {
        "t": "Meningitis, the first hour",
        "l": [
          "Antibiotics as soon as the possibility is evident, ideally within 30 minutes",
          "Do not wait for CT or lumbar puncture",
          "If the lumbar puncture is delayed, take blood cultures and treat",
          "Dexamethasone in all adults with suspected pneumococcal meningitis",
          "0.15 mg/kg IV every 6 hours for 2 to 4 days",
          "First dose 10 to 20 minutes before, or with, the first antibiotic dose",
          "Not if antibiotics have already started, continued only for Gram-positive diplococci or S. pneumoniae"
        ]
      },
      {
        "t": "Regimens by host",
        "l": [
          "Under 50, immunocompetent: ceftriaxone with vancomycin",
          "Over 50: ceftriaxone with vancomycin and ampicillin",
          "Immunocompromised: the same three",
          "Skull base fracture, catheter or shunt: ceftazidime or cefepime with vancomycin",
          "Second line: meropenem with vancomycin",
          "Shunt removal with external drainage gives the highest cure rate"
        ]
      },
      {
        "t": "Brain abscess",
        "l": [
          "Aspiration and drainage for diagnosis and definitive therapy",
          "Drainage in most cases unless small or in a vital area",
          "Cerebritis, or under 2.5 cm in a stable conscious patient, may be treated medically",
          "Nocardia: immunocompromised, often with lung infection",
          "Toxoplasma: ring-enhancing lesions in HIV or AIDS"
        ]
      },
      {
        "t": "Encephalitis",
        "l": [
          "20 to 50% attributed to viruses",
          "Major criterion: altered mental status for 24 hours or more, no other cause",
          "Two minor criteria: possible; three or more: probable or confirmed",
          "Fever 38 C or more within 72 hours, seizures, focal findings, CSF white cells 5 or more",
          "Imaging abnormality, EEG abnormality"
        ]
      },
      {
        "t": "Cerebrospinal fluid patterns",
        "l": [
          "Bacterial: turbid, glucose below 40, neutrophils 10 to 2000",
          "Tuberculous: glucose below 40, lymphocytes under 100",
          "Viral: normal to high glucose, lymphocytes around 100",
          "Fungal: normal to high glucose, lymphocytes 10 to 50",
          "Aseptic: elevated protein, mildly elevated neutrophils"
        ]
      },
      {
        "t": "Necrotizing fasciitis",
        "l": [
          "Rapidly progressive, life-threatening soft tissue infection",
          "Group A Streptococcus, or mixed aerobic and anaerobic bacteria",
          "Type 1 polymicrobial: Meleney, Fournier",
          "Type 2 monomicrobial: S. pyogenes, Clostridia, S. aureus",
          "Surgical emergency: antibiotics are an adjunct to debridement",
          "Vancomycin or linezolid or daptomycin plus piperacillin-tazobactam or a carbapenem",
          "Add clindamycin if streptococcal toxic shock is suspected"
        ]
      },
      {
        "t": "Diabetic foot infection",
        "l": [
          "Moderate: more than 2 cm cellulitis, deep abscess, gangrene, bone or joint involved",
          "Ertapenem, or ciprofloxacin with clindamycin or metronidazole",
          "Severe: adds systemic toxicity or metabolic instability",
          "Piperacillin-tazobactam, a carbapenem, or ciprofloxacin with clindamycin",
          "Avoid fluoroquinolones if the patient was on them as an outpatient",
          "MRSA cover for prior MRSA, or hospital stay over 2 weeks"
        ]
      },
      {
        "t": "Febrile neutropenia",
        "l": [
          "Fever 38.3 C or more for an hour, or sustained over 38 C, with neutropenia",
          "Cefepime, or an anti-pseudomonal carbapenem",
          "Vancomycin for suspected line infection, mucositis, skin infection, pneumonia, instability",
          "Tobramycin with vancomycin and an echinocandin if unstable"
        ]
      },
      {
        "t": "Infective endocarditis",
        "l": [
          "Native valve: vancomycin with ceftriaxone or gentamicin",
          "Daptomycin 6 mg/kg as the vancomycin substitute",
          "Every 48 hours if creatinine clearance is under 30",
          "Prosthetic valve: vancomycin with gentamicin and rifampin",
          "Prosthetic presentation can be subtle, fever may not be prominent"
        ]
      },
      {
        "t": "Endocarditis, the Duke criteria",
        "l": [
          "Definite: 2 major, or 1 major with 3 minor, or 5 minor",
          "Possible: 1 major with 1 minor, or 3 minor",
          "Major microbiology: two separate positive cultures for a typical organism",
          "Persistent bacteremia, or positive Coxiella serology",
          "Echocardiographic vegetation, abscess, new prosthetic dehiscence",
          "New regurgitant murmur, a worse old murmur is not enough",
          "Prosthetic valve: rifampin after the cultures clear"
        ]
      }
    ]
  },
  "blocks": [
    {
      "h": "Urinary tract infection",
      "groups": [
        {
          "t": "Uncomplicated",
          "chips": [
            "Local bladder signs",
            "No systemic disease",
            "Dysuria, frequency, urgency",
            "Suprapubic pain",
            "Hematuria"
          ]
        },
        {
          "t": "Complicated",
          "chips": [
            "Extends beyond the bladder",
            "Fever",
            "Chills",
            "Rigors",
            "Sepsis"
          ]
        },
        {
          "t": "Catheter-associated",
          "chips": [
            "Symptomatic bacteriuria",
            "Catheter within the past 48 hours",
            "Enterobacteriaceae: Klebsiella, E. coli, Proteus",
            "Pseudomonas aeruginosa",
            "Enterococcus",
            "MRSA"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Bacteriuria",
          "d": "Above 1000/ml in a patient with a urinary catheter, and above 100000/ml without a catheter. Pyuria is a quantitative urine white cell count above 10."
        }
      ]
    },
    {
      "h": "Meningitis: the first thirty minutes",
      "flow": [
        "Start antibiotics as soon as the possibility becomes evident, ideally within 30 minutes",
        "Do not wait for CT or lumbar puncture",
        "If the lumbar puncture must be delayed, take blood cultures and start therapy",
        "Give dexamethasone 0.15 mg/kg IV every 6 hours for 2 to 4 days in all adults with suspected pneumococcal meningitis",
        "First dose 10 to 20 minutes before, or together with, the first antibiotic dose",
        "Not for a patient who has already started antibiotics",
        "Continue only if the CSF Gram stain shows Gram-positive diplococci, or blood or CSF grows S. pneumoniae"
      ],
      "callouts": [
        {
          "t": "Why the timing",
          "d": "The steroid has to be in before the first antibiotic dose does its work. Once antibiotics have started, dexamethasone is not given."
        }
      ]
    },
    {
      "h": "Meningitis regimens by host",
      "groups": [
        {
          "t": "Under 50, immunocompetent",
          "chips": [
            "Ceftriaxone 2 g every 12 hours",
            "Vancomycin 15 to 20 mg/kg every 8 to 12 hours"
          ]
        },
        {
          "t": "Over 50",
          "chips": [
            "Ceftriaxone 2 g every 12 hours",
            "Vancomycin 15 to 20 mg/kg every 8 to 12 hours",
            "Ampicillin 2 g every 4 hours"
          ]
        },
        {
          "t": "Immunocompromised",
          "chips": [
            "Ceftriaxone",
            "Vancomycin",
            "Ampicillin"
          ]
        },
        {
          "t": "Skull base fracture, catheter or shunt",
          "chips": [
            "Ceftazidime 2 g every 8 hours",
            "Or cefepime 2 g every 8 hours",
            "Vancomycin 15 to 20 mg/kg"
          ]
        },
        {
          "t": "Second line",
          "chips": [
            "Meropenem 2 g every 8 hours",
            "Vancomycin 15 to 20 mg/kg",
            "Dexamethasone 0.15 mg/kg every 6 hours for 2 to 4 days",
            "Stop the steroid if the pathogen is not S. pneumoniae"
          ]
        }
      ]
    },
    {
      "h": "Shunt infection and brain abscess",
      "groups": [
        {
          "t": "CNS shunt infection",
          "chips": [
            "CSF culture is the mainstay",
            "Symptoms may be mild or non-specific",
            "CSF chemistry and cells may be normal",
            "Remove all shunt components",
            "External ventricular drainage or ventricular taps",
            "Plus intravenous antibiotics",
            "Intraventricular antibiotics: controversial, refractory cases only"
          ]
        },
        {
          "t": "Brain abscess",
          "chips": [
            "Aspiration and drainage for diagnosis and definitive therapy",
            "Drainage in most cases",
            "Unless small or in a vital area",
            "Cerebritis or under 2.5 cm, stable and conscious: medical therapy may succeed",
            "Nocardia: immunocompromised host, lung infection",
            "Toxoplasma: ring-enhancing lesions in HIV or AIDS"
          ]
        }
      ]
    },
    {
      "h": "Encephalitis",
      "stats": [
        {
          "n": "24 h",
          "l": "altered mental status required"
        },
        {
          "n": "2",
          "l": "minor criteria: possible"
        },
        {
          "n": "3+",
          "l": "minor criteria: probable or confirmed"
        },
        {
          "n": "20-50%",
          "l": "attributed to viruses"
        }
      ],
      "groups": [
        {
          "t": "Major criterion",
          "chips": [
            "Altered mental status",
            "Decreased consciousness, lethargy or personality change",
            "Lasting 24 hours or more",
            "No alternative cause identified"
          ]
        },
        {
          "t": "Minor criteria",
          "chips": [
            "Fever 38 C or more within 72 hours",
            "Generalized or partial seizures",
            "New focal neurologic findings",
            "CSF white cells 5 per cubic mm or more",
            "New or acute parenchymal abnormality on imaging",
            "EEG abnormality consistent with encephalitis"
          ]
        }
      ]
    },
    {
      "h": "Cerebrospinal fluid, five patterns",
      "groups": [
        {
          "t": "Bacterial",
          "chips": [
            "Clear to turbid",
            "Glucose below 40 mg/dl",
            "Protein elevated",
            "White cells 10 to 2000",
            "Neutrophils"
          ]
        },
        {
          "t": "Tuberculous",
          "chips": [
            "Glucose below 40 mg/dl",
            "Protein elevated",
            "White cells under 100",
            "Lymphocytes"
          ]
        },
        {
          "t": "Viral",
          "chips": [
            "Normal to high glucose",
            "Normal to high protein",
            "White cells about 100",
            "Lymphocytes"
          ]
        },
        {
          "t": "Fungal",
          "chips": [
            "Normal to high glucose",
            "Normal to high protein",
            "White cells 10 to 50",
            "Lymphocytes"
          ]
        },
        {
          "t": "Aseptic",
          "chips": [
            "Normal to high glucose",
            "Protein elevated",
            "White cells mildly elevated",
            "Neutrophils"
          ]
        }
      ]
    },
    {
      "h": "Necrotizing fasciitis",
      "flow": [
        "Call surgery at once: antibiotics are only an adjunct to prompt debridement",
        "Tetanus toxoid if more than 10 years since the last dose",
        "Wound Gram stain and culture, and blood cultures",
        "Vancomycin or linezolid or daptomycin, plus piperacillin-tazobactam or a carbapenem or ceftriaxone with metronidazole",
        "Add clindamycin if streptococcal toxic shock is suspected"
      ],
      "callouts": [
        {
          "t": "Two types",
          "d": "Type 1 is polymicrobial, such as Meleney and Fournier. Type 2 is monomicrobial, such as S. pyogenes, Clostridia species and S. aureus."
        }
      ]
    },
    {
      "h": "Diabetic foot infection, by severity",
      "groups": [
        {
          "t": "Moderate",
          "chips": [
            "More than 2 cm of cellulitis",
            "Spread beneath the superficial fascia",
            "Deep tissue abscess",
            "Gangrene",
            "Muscle, tendon, joint or bone involved",
            "Ertapenem 1 g every 24 hours",
            "Or ciprofloxacin plus clindamycin or metronidazole"
          ]
        },
        {
          "t": "Severe",
          "chips": [
            "Moderate plus systemic toxicity",
            "Or metabolic instability",
            "Piperacillin-tazobactam 4.5 g every 6 hours",
            "Or a carbapenem",
            "Or ciprofloxacin with clindamycin"
          ]
        },
        {
          "t": "MRSA cover",
          "chips": [
            "History of MRSA colonization or infection",
            "Recent or current hospital stay over 2 weeks",
            "Add vancomycin when clindamycin is not in the regimen"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Fluoroquinolones",
          "d": "Avoid them in patients who were already on a fluoroquinolone as outpatients."
        }
      ]
    },
    {
      "h": "Febrile neutropenia and endocarditis",
      "groups": [
        {
          "t": "Febrile neutropenia",
          "chips": [
            "Fever 38.3 C or more for an hour, or sustained over 38 C",
            "Neutropenia below 500 to below 1000 cells/L",
            "Cefepime 2 g every 8 hours",
            "Or meropenem, imipenem or doripenem",
            "Vancomycin for line infection, mucositis, skin infection, pneumonia, instability",
            "Unstable: tobramycin with vancomycin and an echinocandin"
          ]
        },
        {
          "t": "Native valve endocarditis",
          "chips": [
            "Vancomycin 15 to 20 mg/kg every 8 to 12 hours",
            "Ceftriaxone 2 g every 24 hours",
            "Or gentamicin 1 mg/kg every 8 hours",
            "Daptomycin 6 mg/kg as the vancomycin substitute",
            "Every 48 hours if creatinine clearance is under 30"
          ]
        },
        {
          "t": "Prosthetic valve endocarditis",
          "chips": [
            "Vancomycin",
            "Gentamicin 1 mg/kg every 8 hours",
            "Rifampin 300 mg every 8 hours",
            "Fever may not be prominent",
            "Unexplained heart failure may be the presentation"
          ]
        }
      ]
    },
    {
      "h": "Endocarditis: the Duke criteria",
      "groups": [
        {
          "t": "Definite",
          "chips": [
            "2 major criteria",
            "Or 1 major with 3 minor",
            "Or 5 minor criteria"
          ]
        },
        {
          "t": "Possible",
          "chips": [
            "1 major with 1 minor",
            "Or 3 minor criteria"
          ]
        },
        {
          "t": "Major criteria",
          "chips": [
            "Two separate positive cultures for a typical organism: viridans streptococci, S. bovis, HACEK, S. aureus, Enterococcus",
            "Persistent bacteremia",
            "Positive Coxiella burnetii culture or serology",
            "Vegetation on echo",
            "Abscess or new prosthetic dehiscence",
            "New regurgitant murmur, worsening of an old one is not sufficient"
          ]
        },
        {
          "t": "Minor criteria",
          "chips": [
            "Predisposing condition: previous endocarditis, prosthetic valve, ventricular septal defect, coarctation, calcified valve, mitral prolapse with regurgitation",
            "Fever 38 C or more",
            "Embolic events: arterial or pulmonary emboli, conjunctival hemorrhage, retinal hemorrhage, splenic hemorrhage, intracranial hemorrhage, mycotic aneurysm",
            "Immunologic: Osler nodes, glomerulonephritis, positive rheumatoid factor",
            "Positive cultures that do not meet the major criteria, or serology of active infection"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Not a minor criterion",
          "d": "A single positive culture for coagulase-negative staphylococci does not count, even as a minor criterion."
        }
      ]
    },
    {
      "h": "The photographed regimens and the intraventricular doses",
      "groups": [
        {
          "t": "Necrotizing fasciitis, empiric",
          "chips": [
            "Vancomycin plus piperacillin-tazobactam 3.375 g every 6 hours",
            "Or cefepime 1 g every 8 hours",
            "Plus clindamycin 600 to 900 mg every 8 hours",
            "Penicillin allergy: vancomycin plus ciprofloxacin 400 mg plus clindamycin",
            "Antibiotics only as an adjunct to debridement"
          ]
        },
        {
          "t": "Meningitis, by host",
          "chips": [
            "Immunocompromised: HIV or AIDS, immunosuppressive therapy, after transplantation",
            "Vancomycin with ceftriaxone and ampicillin",
            "Alternative: chloramphenicol with vancomycin",
            "Over 50 alternative: chloramphenicol, vancomycin, TMP-SMX",
            "Shunt or post-neurosurgery: vancomycin with ciprofloxacin"
          ]
        },
        {
          "t": "Intraventricular doses",
          "chips": [
            "Amikacin 30 mg every 24 hours",
            "Gentamicin 5 mg every 24 hours",
            "Tobramycin 5 mg every 24 hours",
            "Vancomycin 20 mg every 24 hours",
            "Colistin 10 mg every 24 hours"
          ]
        }
      ]
    }
  ]
},
  32: {
  "style": "flow",
  "map": {
    "c": "Respiratory viral infection in critically ill patients",
    "b": [
      {
        "t": "The viruses",
        "l": [
          "Molecular assays detect more of them every year",
          "Severe respiratory viral infection is 17 to 50% of cases",
          "Influenza A and B",
          "Picornaviruses: rhinovirus, enterovirus D68",
          "Human coronaviruses",
          "Respiratory syncytial virus",
          "Parainfluenza",
          "Adenovirus"
        ]
      },
      {
        "t": "SARS-CoV-2: the first evaluation",
        "l": [
          "Date of onset of symptoms, not the date of the first positive test",
          "That date sets the duration and the timing of treatment",
          "Then disease severity",
          "Then the risk factors for severe disease",
          "Named risks: age above 65, diabetes, chronic kidney disease"
        ]
      },
      {
        "t": "SARS-CoV-2: the antivirals",
        "l": [
          "Molnupiravir 800 mg every 12 hours for 5 days",
          "For mild to moderate illness with one risk factor",
          "Nirmatrelvir 300 mg with ritonavir 100 mg twice daily for 5 days",
          "Ritonavir inhibits CYP 3A4: check interactions",
          "Remdesivir 200 mg IV on day 1 then 100 mg daily",
          "Infuse each remdesivir dose over 30 to 120 minutes"
        ]
      },
      {
        "t": "SARS-CoV-2: the immune drugs",
        "l": [
          "Baricitinib 4 mg daily up to 14 days with remdesivir and dexamethasone",
          "Not on mechanical ventilation or ECMO",
          "Ideally within 72 hours of admission",
          "Tocilizumab 8 mg/kg up to 800 mg, second dose at 12 to 24 hours",
          "Best within 48 hours of admission or 24 hours of ICU admission",
          "Dexamethasone 6 mg daily for 10 days on oxygen or ventilation",
          "Not recommended unless the patient is on supplemental oxygen"
        ]
      },
      {
        "t": "Influenza",
        "l": [
          "Oseltamivir 75 mg every 12 hours",
          "Zanamivir two inhalations every 12 hours",
          "Baloxavir 40 mg once for 20 to 80 kg, 80 mg above 80 kg",
          "Favipiravir 1600 mg every 12 hours on day 1, then 600 mg",
          "Beneficial even up to 5 days after onset in hospital",
          "Consider 10 or more days in the critically ill"
        ]
      },
      {
        "t": "Respiratory syncytial virus",
        "l": [
          "Ribavirin",
          "Indicated in lung transplant",
          "Indicated in hematopoietic stem cell transplant",
          "Weak recommendation in the non-transplanted patient",
          "IVIG 0.5 g/kg once"
        ]
      },
      {
        "t": "Adenovirus and cytomegalovirus",
        "l": [
          "Adenovirus: cidofovir 5 mg/kg weekly for 2 weeks, then every 2 weeks",
          "Probenecid 1.25 g/m2 three hours before and 3 and 9 hours after",
          "CMV: ganciclovir 5 mg/kg every 12 hours",
          "Then valganciclovir 900 mg every 12 hours",
          "Alternatives: foscarnet 90 mg/kg, cidofovir weekly",
          "CMV immune globulin in life-threatening pneumonitis"
        ]
      },
      {
        "t": "Herpes simplex and parainfluenza",
        "l": [
          "Acyclovir 5 to 10 mg/kg IV every 8 hours",
          "Or 400 mg by mouth every 8 hours",
          "Parainfluenza has no specific treatment",
          "IVIG 0.5 g/kg",
          "Ribavirin in severe or transplanted cases"
        ]
      }
    ]
  },
  "blocks": [
    {
      "h": "What it is, and who gets it",
      "p": [
        "With molecular assays in wider use, viral pathogens are increasingly found in critically ill adults, and severe respiratory viral infection runs between 17 and 50%. The commonest are influenza A and B, the picornaviruses including enterovirus D68, the human coronaviruses, respiratory syncytial virus, parainfluenza and adenovirus."
      ],
      "callouts": [
        {
          "t": "The date that matters",
          "d": "In SARS-CoV-2 the clock starts at the onset of symptoms, not at the first positive test, because that date sets the duration of illness and the timing of treatment."
        }
      ]
    },
    {
      "h": "SARS-CoV-2: antivirals",
      "groups": [
        {
          "t": "Molnupiravir",
          "chips": [
            "800 mg, four capsules",
            "Every 12 hours for 5 days",
            "With or without food",
            "Mild to moderate illness",
            "At least one risk factor for severe disease"
          ]
        },
        {
          "t": "Nirmatrelvir with ritonavir",
          "chips": [
            "300 mg with 100 mg",
            "Three tablets twice daily",
            "5 days",
            "12 years and older",
            "One risk factor for severe disease",
            "Ritonavir inhibits CYP 3A4: check interactions"
          ]
        },
        {
          "t": "Remdesivir",
          "chips": [
            "200 mg IV loading on day 1",
            "Then 100 mg IV daily",
            "Infuse over 30 to 120 minutes",
            "Hospitalized patients with severe disease",
            "Considered in severe and critical disease"
          ]
        }
      ]
    },
    {
      "h": "SARS-CoV-2: the immune drugs",
      "groups": [
        {
          "t": "Baricitinib",
          "chips": [
            "4 mg by mouth daily",
            "Up to 14 days",
            "With remdesivir and dexamethasone",
            "Not on mechanical ventilation or ECMO",
            "Severe and critical disease",
            "Within the first 72 hours of admission"
          ]
        },
        {
          "t": "Tocilizumab",
          "chips": [
            "8 mg/kg actual body weight",
            "Up to 800 mg",
            "Single IV infusion",
            "Second dose 12 to 24 hours later if no improvement",
            "Progressive severe or critical disease",
            "Best within 48 hours of admission or 24 hours of ICU admission"
          ]
        },
        {
          "t": "Dexamethasone",
          "chips": [
            "6 mg once daily",
            "IV or by mouth",
            "10 days",
            "On supplemental oxygen or ventilation",
            "Not recommended unless on supplemental oxygen"
          ]
        }
      ]
    },
    {
      "h": "Influenza",
      "groups": [
        {
          "t": "First line",
          "chips": [
            "Oseltamivir 75 mg every 12 hours",
            "Zanamivir two inhalations every 12 hours",
            "Baloxavir 40 mg once for 20 to 80 kg",
            "Baloxavir 80 mg once above 80 kg",
            "Favipiravir 1600 mg every 12 hours on day 1, then 600 mg every 12 hours on days 2 to 5"
          ]
        },
        {
          "t": "Timing and duration",
          "chips": [
            "In hospital, beneficial even up to 5 days after onset",
            "Consider 10 or more days of oseltamivir",
            "In the critically ill",
            "In the severely immunocompromised"
          ]
        }
      ]
    },
    {
      "h": "Respiratory syncytial virus",
      "flow": [
        "Ribavirin is indicated in lung transplant patients",
        "Ribavirin is indicated in hematopoietic stem cell transplant patients",
        "In the non-transplanted patient the recommendation is weak",
        "IVIG 0.5 g/kg once"
      ]
    },
    {
      "h": "Adenovirus and cytomegalovirus",
      "groups": [
        {
          "t": "Adenovirus",
          "chips": [
            "Cidofovir 5 mg/kg per week for 2 weeks",
            "Then every 2 weeks",
            "Probenecid 1.25 g/m2",
            "Three hours before cidofovir",
            "And 3 and 9 hours after each infusion"
          ]
        },
        {
          "t": "Cytomegalovirus",
          "chips": [
            "Ganciclovir 5 mg/kg IV every 12 hours",
            "Then valganciclovir 900 mg by mouth every 12 hours",
            "Foscarnet 90 mg/kg IV every 12 hours",
            "Cidofovir 5 mg/kg once weekly",
            "CMV immune globulin as an adjunct in life-threatening pneumonitis"
          ]
        }
      ]
    },
    {
      "h": "Herpes simplex and parainfluenza",
      "groups": [
        {
          "t": "Herpes simplex",
          "chips": [
            "Acyclovir 5 to 10 mg/kg IV every 8 hours",
            "Or 400 mg by mouth every 8 hours"
          ]
        },
        {
          "t": "Parainfluenza",
          "chips": [
            "No specific treatment",
            "IVIG 0.5 g/kg",
            "Ribavirin in severe or transplanted cases"
          ]
        }
      ]
    }
  ]
}
,
  34: {
  "style": "flow",
  "map": {
    "c": "Diabetes in the critically ill",
    "b": [
      { "t": "The insulins", "l": ["Ultra-short: lispro and aspart within 15 minutes, 3 to 5 hours", "Glulisine 0.25 to 0.5 hours, 4 hours", "Short: regular about 1 hour, 5 to 8 hours", "Intermediate: NPH 1 to 2 hours, 14 hours or more, cloudy", "Long: detemir 3 to 4 hours, glargine flat for 24 hours, degludec 42 hours", "Premixed combinations are cloudy"] },
      { "t": "The infusion", "l": ["1 mL rapid-acting insulin, 100 IU, in 99 mL of 0.9% saline", "That gives 1 IU per mL", "Regular is the commonest, aspart, glulisine and lispro also used", "Target under 180 mg/dl, 10 mmol/l", "Three scales: reduced, standard, increased"] },
      { "t": "The three scales", "l": ["Reduced: diet, oral agents, or under 24 daily IU", "Standard: most diabetic patients", "Increased: above 100 daily IU", "Under 144: 0 on all three", "217 to 288: 2, 4 and 6 ml/h", "Above 432: 6, 8 and 10 ml/h"] },
      { "t": "Who switches", "l": ["Yes: type 1, type 2 on home insulin, type 2 with mean rate 0.5 units/hour or more", "No: type 2 under 0.5 units/hour", "No: stress hyperglycemia", "No: newly found diabetes under 1 unit/hour"] },
      { "t": "When to switch", "l": ["Glucose under 180 for 6 to 8 hours consecutively", "Stable infusion rate", "Hemodynamically stable, no vasopressor, not intubated", "Stable nutrition or eating"] },
      { "t": "The three components", "l": ["Basal: needed even without food, for gluconeogenesis", "Nutritional: for meals, dextrose, tube feeds, total parenteral nutrition", "Correctional: target under 150 pre-meal, under 200 at bedtime or 2 am", "Basal: glargine, NPH, detemir or the infusion", "Nutritional and correctional: rapid or short acting"] },
      { "t": "The arithmetic", "l": ["Total daily dose from the mean rate times 24", "Use 80% of it for safety", "Eating over 50%: half as basal, 50 to 60% before meals", "Tube feeds over 50%: 60 to 70% every 6 hours", "Eating under 50%: 100% of the dose as glargine", "First basal 1 to 2 hours before the infusion stops"] },
      { "t": "Day by day", "l": ["Fasting under 140: no change", "141 to 160: add 2 to 3 units", "160 to 180: add 4 to 5 units", "180 to 200: add 6 to 7 units", "Above 200: add 8 units", "Nutritional dose judged by the next pre-meal glucose"] }
    ]
  },
  "blocks": [
    { "h": "The insulins, by speed",
      "groups": [
        { "t": "Ultra-short", "chips": ["Lispro: within 15 minutes, peak about 1 hour, 3 to 5 hours", "Aspart: within 15 minutes, peak 1 to 3 hours, 3 to 5 hours", "Glulisine: 0.25 to 0.5 hours, peak 0.5 to 1 hour, 4 hours", "All clear"] },
        { "t": "Short", "chips": ["Regular: about 1 hour, peak 2 to 4 hours, 5 to 8 hours", "Clear"] },
        { "t": "Intermediate", "chips": ["NPH: 1 to 2 hours, peak 4 to 10 hours, 14 hours or more", "Cloudy"] },
        { "t": "Long", "chips": ["Detemir: 3 to 4 hours, peak 6 to 8 hours, up to 20 to 24 hours", "Glargine: 1.5 hours, flat, 24 hours", "Degludec: 1 hour, peak 9 hours, 42 hours", "All clear"] }
      ] },
    { "h": "The infusion and its target",
      "stats": [ { "n": "1 IU/mL", "l": "concentration of the infusion" }, { "n": "180", "l": "mg/dl glucose target" }, { "n": "10", "l": "mmol/l, the same target" } ],
      "flow": ["Add 1 mL of rapid-acting insulin, 100 IU, to 99 mL of 0.9% saline", "Regular insulin is the commonest choice, aspart, glulisine and lispro also work", "Choose the scale: reduced, standard or increased", "Read the glucose band and set the ml per hour", "Titrate as the glucose moves"] },
    { "h": "The three scales, in ml per hour",
      "groups": [
        { "t": "Under 144 mg/dl", "chips": ["Reduced 0", "Standard 0", "Increased 0"] },
        { "t": "145 to 216 mg/dl", "chips": ["Reduced 1", "Standard 2", "Increased 4"] },
        { "t": "217 to 288 mg/dl", "chips": ["Reduced 2", "Standard 4", "Increased 6"] },
        { "t": "289 to 360 mg/dl", "chips": ["Reduced 3", "Standard 5", "Increased 7"] },
        { "t": "361 to 432 mg/dl", "chips": ["Reduced 4", "Standard 6", "Increased 8"] },
        { "t": "Above 432 mg/dl", "chips": ["Reduced 6", "Standard 8", "Increased 10"] }
      ],
      "callouts": [ { "t": "Which column", "d": "Reduced for diet, oral agents, or insulin under 24 daily IU. Standard for most diabetic patients. Increased for insulin above 100 daily IU." } ] },
    { "h": "Who switches, and when",
      "groups": [
        { "t": "Switch to scheduled subcutaneous insulin", "chips": ["Type 1 diabetes", "Type 2 on a home insulin regimen", "Type 2 with a mean intravenous rate of 0.5 units per hour or more"] },
        { "t": "Do not switch", "chips": ["Type 2 under 0.5 units per hour", "Stress hyperglycemia", "Newly found diabetes under 1 unit per hour"] },
        { "t": "Timing criteria", "chips": ["Glucose under 180 mg/dl for 6 to 8 hours", "Stable infusion rate", "No vasopressor", "Not intubated", "Stable nutrition or eating"] }
      ] },
    { "h": "Basal, nutritional, correctional",
      "groups": [
        { "t": "Basal", "chips": ["Needed even when not eating", "Controls gluconeogenesis", "Glargine once daily", "NPH at bedtime or twice daily", "Detemir once or every 12 hours"] },
        { "t": "Nutritional", "chips": ["Covers food, dextrose in fluid, tube feeds, total parenteral nutrition", "Rapid acting: aspart, lispro, glulisine", "Or short acting regular"] },
        { "t": "Correctional", "chips": ["Brings a high glucose to target", "Under 150 mg/dl pre-meal", "Under 200 mg/dl at bedtime or 2 am", "Four times daily scale, three pre-meals and bedtime", "Dose set by total insulin dose or BMI"] }
      ] },
    { "h": "The transition arithmetic",
      "flow": ["Take the mean infusion rate and multiply by 24 for the total daily dose", "Use 80% of that dose for safety", "Eating more than 50% or tube feeds more than 50% of goal: half of the 80% is the daily basal", "Eating: 50 to 60% of the total daily dose before meals", "Tube feeds: 60 to 70% of the total daily dose every 6 hours", "Eating under 50%, minimal, or clear fluids: 100% of the dose as glargine", "Give the first basal 1 to 2 hours before the infusion stops", "Morning transition: a one-time morning NPH, or a third of the daily glargine or detemir, bridges to bedtime"],
      "callouts": [ { "t": "Worked example", "d": "2 units per hour is 48 units a day, 80% is about 38 units, and about 19 units of that is the daily glargine." } ] },
    { "h": "Day by day adjustment",
      "groups": [
        { "t": "Basal, by fasting glucose", "chips": ["Under 140: no change", "141 to 160: add 2 to 3 units", "160 to 180: add 4 to 5 units", "180 to 200: add 6 to 7 units", "Above 200: add 8 units"] },
        { "t": "Nutritional, by the next pre-meal", "chips": ["Pre-lunch judges breakfast", "Bedtime judges dinner", "Yesterday's breakfast total becomes tomorrow's breakfast dose", "High before breakfast and at goal before lunch: no change", "Low after breakfast or before lunch: reduce the breakfast dose"] },
        { "t": "Perioperative", "chips": ["Long acting once daily: 80% of the dose on the morning of surgery", "Twice daily regimens: 80% of the morning dose", "Three-dose regimens: 50% of the morning dose, lunch-time dose omitted", "GLP-1 and SGLT-2: morning dose omitted on the day of surgery", "DPP-4 inhibitors: no adjustment either day"] }
      ] }
  ]
}
,
  3: {
  "style": "flow",
  "map": {
    "c": "Shock: causes and management",
    "b": [
      { "t": "What shock is", "l": ["Acute circulatory failure", "Oxygen not used by the cells", "Four types: hypovolemic, cardiogenic, obstructive, distributive", "Distributive is the most frequent"] },
      { "t": "Hypovolemic", "l": ["Loss of intravascular volume, usually acute", "Hemorrhagic: no soft tissue injury", "Traumatic hemorrhagic: soft tissue injury plus immune activators", "Narrower sense: vomiting, diarrhea, diabetes insipidus", "Traumatic hypovolemic: burns"] },
      { "t": "Distributive", "l": ["Relative hypovolemia by redistribution", "Septic: SOFA up by 2 points", "Septic shock: vasopressors, MAP above 65, lactate above 2", "Anaphylactic: histamine vasodilation, fluid to the extracellular space", "Neurogenic: sympathetic and parasympathetic imbalance"] },
      { "t": "Cardiogenic", "l": ["Pumping capacity critically reduced", "Systolic or diastolic dysfunction", "SBP under 90, or MAP 30 below baseline", "Cardiac index under 1.8 L/min/m2"] },
      { "t": "Obstructive", "l": ["Obstruction of the great vessels or the heart itself", "Pulmonary embolism", "Tension pneumothorax", "Cardiac tamponade"] },
      { "t": "Ultrasound by type", "l": ["Cardiac, lung, abdominal FAST, vascular", "Obstructive: dilated RV, paradoxical septum, loss of sliding, effusion", "Cardiogenic: hypodynamic LV, plethoric IVC, 3 or more B-lines", "Hypovolemic: hyperdynamic LV, collapsed IVC, FAST focus", "Distributive: hyperdynamic LV, variable IVC, Shred sign"] },
      { "t": "Management", "l": ["Point of care ultrasound first", "Overt blood or fluid loss: resuscitate", "No overt loss: fluid responsiveness", "Noradrenaline to MAP 65 or more", "Lactate and capillary refill", "Adequate: wean the vasopressor", "Inadequate: MAP 70 to 75, then inotropes", "Then treat the cause"] },
      { "t": "Why fluid responsiveness matters", "l": ["50% of ICU patients are non-responders", "Fluid overload raises mortality", "The lung decides how much fluid", "Ultrasound assesses cardiac function and lung water"] }
    ]
  },
  "blocks": [
    { "h": "The four types and their definitions",
      "groups": [
        { "t": "Circulatory shock", "chips": ["Acute, life-threatening, generalized", "Circulatory failure", "Inadequate oxygen utilization by the cells"] },
        { "t": "Hypovolemic", "chips": ["Inadequate organ perfusion", "Loss of intravascular volume", "Usually acute"] },
        { "t": "Distributive", "chips": ["Relative hypovolemia", "Pathological redistribution", "Most frequent form of shock"] },
        { "t": "Cardiogenic", "chips": ["Disorder of cardiac function", "Critical reduction of pumping capacity", "Systolic or diastolic dysfunction", "Reduced ejection fraction or impaired filling"] },
        { "t": "Obstructive", "chips": ["Obstruction of the great vessels", "Or of the heart itself"] }
      ] },
    { "h": "Hypovolemic shock, four ways",
      "flow": ["Hemorrhagic: acute hemorrhage without major soft tissue injury, such as gastro-intestinal or obstetric bleeding", "Traumatic hemorrhagic: hemorrhage with soft tissue injury plus release of immune system activators, such as polytrauma with diffuse bleeding", "Hypovolemic in the narrower sense: plasma volume lost without hemorrhage, such as persistent vomiting, diarrhea or diabetes insipidus", "Traumatic hypovolemic: plasma volume lost without hemorrhage from soft tissue injury and immune mediators, such as burns"] },
    { "h": "Distributive shock, three ways",
      "groups": [
        { "t": "Septic", "chips": ["Sepsis: dysregulated response to infection", "Life-threatening organ dysfunction", "SOFA up by 2 points or more", "Septic shock: vasopressors to keep MAP above 65", "Lactate above 2 mmol/L"] },
        { "t": "Anaphylactic", "chips": ["Massive histamine-mediated vasodilation", "Maldistribution of fluid", "Shift from intravascular to extracellular space"] },
        { "t": "Neurogenic", "chips": ["Sympathetic and parasympathetic imbalance", "Profound vasodilation", "Relative hypovolemia", "Blood volume unchanged, at least initially"] }
      ] },
    { "h": "Cardiogenic shock, the two numbers",
      "stats": [ { "n": "90", "l": "mmHg, systolic pressure below this" }, { "n": "30", "l": "mmHg below the baseline mean pressure" }, { "n": "1.8", "l": "L/min/m2, cardiac index below this" } ],
      "callouts": [ { "t": "Without support", "d": "The cardiac index of 1.8 L/min/m2 is measured without pharmacologic or mechanical support." } ] },
    { "h": "Ultrasound: what each type shows",
      "groups": [
        { "t": "Obstructive", "chips": ["Pulmonary embolism: dilated RV, paradoxical septal movement, DVT on vascular ultrasound", "Tension pneumothorax: dilated RV with paradoxical septum, loss of lung sliding", "Tamponade: pericardial effusion with signs of tamponade"] },
        { "t": "Cardiogenic", "chips": ["Hypodynamic left ventricle", "Plethoric IVC", "Bilateral 3 or more B-lines per intercostal space"] },
        { "t": "Hypovolemic", "chips": ["Hyperdynamic left ventricle", "Collapsed IVC", "FAST for a hemorrhagic focus"] },
        { "t": "Distributive", "chips": ["Hyperdynamic left ventricle", "May be hypodynamic with elevated cardiac output", "IVC size variable", "Shred sign and dynamic air bronchogram for pneumonia"] }
      ] },
    { "h": "The management pathway",
      "flow": ["Point of care ultrasound to differentiate the cause", "Overt fluid or blood loss, such as gastro-intestinal bleeding: blood and fluid resuscitation", "No overt loss: assess fluid responsiveness", "Titrate noradrenaline to MAP 65 mmHg or more", "Assess tissue perfusion with lactate and capillary refill time", "Adequate: start weaning the vasopressor", "Inadequate: consider a higher MAP of 70 to 75 mmHg", "Still inadequate at the higher pressure: inotropic support if contractility is poor", "Then treat the cause"],
      "callouts": [ { "t": "BIG LAWS", "d": "For the source of sepsis: bladder, IV line, lung and VAP, abdomen, wound swabs, bones as the last resort, then source control and antibiotics." } ] },
    { "h": "Fluid responsiveness in the shock picture",
      "groups": [
        { "t": "The problem", "chips": ["Fluid responsiveness: cardiac output rises with fluid", "50% of ICU patients are non-responders", "Fluid overload is associated with increased mortality"] },
        { "t": "What decides", "chips": ["Status of the lung", "Point of care ultrasound of cardiac function", "Extravascular lung water", "Ultrasound guides fluid therapy"] }
      ] }
  ]
}
,
  9: {
  "style": "flow",
  "map": {
    "c": "Anaphylactic shock",
    "b": [
      { "t": "Diagnosis, criterion 1", "l": ["Acute onset, minutes to hours", "Skin, mucosa or both", "Plus respiratory compromise", "Or reduced pressure with end-organ signs"] },
      { "t": "Diagnosis, criterion 2", "l": ["Two or more features", "Rapidly after a likely allergen", "Skin-mucosal, respiratory", "Reduced pressure, gut symptoms"] },
      { "t": "Diagnosis, criterion 3", "l": ["Reduced pressure after a known allergen", "Children: low pressure for age, or 30% drop", "Adults: under 90 mmHg, or 30% drop"] },
      { "t": "First moves", "l": ["Recognise the reaction", "Airway, breathing, circulation, disability, exposure", "Call for help", "Lie flat, raise the legs", "Adrenaline"] },
      { "t": "When skills allow", "l": ["Establish the airway", "High flow oxygen", "IV fluid challenge", "Chlorphenamine", "Hydrocortisone"] },
      { "t": "Monitoring", "l": ["Pulse oximetry", "ECG", "Blood pressure"] }
    ]
  },
  "blocks": [
    { "h": "The three criteria",
      "groups": [
        { "t": "Criterion 1", "chips": ["Acute onset, minutes to several hours", "Skin, mucosal tissue, or both", "Plus respiratory compromise", "Or reduced pressure with end-organ dysfunction"] },
        { "t": "Criterion 2", "chips": ["Two or more features", "Rapidly after a likely allergen", "Skin-mucosal, respiratory, reduced pressure, gut symptoms"] },
        { "t": "Criterion 3", "chips": ["Reduced pressure after a known allergen", "Infants and children: low for age, or over 30% drop", "Adults: under 90 mmHg, or over 30% drop from baseline"] }
      ] },
    { "h": "What counts inside each feature",
      "groups": [
        { "t": "Skin and mucosa", "chips": ["Generalized urticaria", "Itching or flushing", "Swollen lips, tongue, uvula"] },
        { "t": "Respiratory compromise", "chips": ["Dyspnea", "Wheeze or bronchospasm", "Stridor", "Reduced PEF", "Hypoxemia"] },
        { "t": "Reduced pressure", "chips": ["Hypotonia", "Collapse", "Syncope", "Incontinence"] },
        { "t": "Gut, in criterion 2 only", "chips": ["Crampy abdominal pain", "Vomiting"] }
      ] },
    { "h": "The algorithm, step by step",
      "flow": ["Anaphylactic reaction: airway, breathing, circulation, disability, exposure", "Diagnosis: acute onset, life-threatening airway or breathing or circulation problems, usually skin changes", "Call for help, lie the patient flat, raise the legs", "Adrenaline", "When skills and equipment are available: establish the airway, high flow oxygen, IV fluid challenge, chlorphenamine, hydrocortisone", "Monitor pulse oximetry, ECG and blood pressure"] },
    { "h": "Adrenaline",
      "stats": [ { "n": "500", "l": "micrograms IM, adult and over 12 years" }, { "n": "300", "l": "micrograms IM, 6 to 12 years" }, { "n": "150", "l": "micrograms IM, under 6 years" } ],
      "callouts": [ { "t": "Repeat and route", "d": "1:1000 adrenaline, repeated after 5 minutes if no better. Intravenous adrenaline only by experienced specialists, titrated at 50 micrograms in adults and 1 microgram/kg in children." } ] },
    { "h": "Fluid, chlorphenamine, hydrocortisone",
      "groups": [
        { "t": "IV fluid challenge", "chips": ["Adult 500 to 1000 mL", "Child crystalloid 20 mL/kg", "Stop IV colloid if it might be the cause"] },
        { "t": "Chlorphenamine", "chips": ["Adult and over 12 years 10 mg", "6 to 12 years 5 mg", "6 months to 6 years 2.5 mg", "Under 6 months 250 micrograms/kg"] },
        { "t": "Hydrocortisone", "chips": ["Adult and over 12 years 200 mg", "6 to 12 years 100 mg", "6 months to 6 years 50 mg", "Under 6 months 25 mg"] }
      ] },
    { "h": "Life-threatening problems to look for",
      "groups": [
        { "t": "Airway", "chips": ["Swelling", "Hoarseness", "Stridor"] },
        { "t": "Breathing", "chips": ["Rapid breathing", "Wheeze", "Fatigue", "Cyanosis", "SpO2 under 92%", "Confusion"] },
        { "t": "Circulation", "chips": ["Pale, clammy", "Low blood pressure", "Faintness", "Drowsy or coma"] }
      ] }
  ]
}
,
  7: {
  "style": "flow",
  "map": {
    "c": "Cardiogenic shock",
    "b": [
      { "t": "Definition and criteria", "l": ["Low cardiac output state", "End-organ hypoperfusion and hypoxia", "SBP under 90 for 30 minutes or more", "Or support to keep SBP at 90 or more"] },
      { "t": "End-organ hypoperfusion", "l": ["Altered mental status", "Cold clammy extremities", "Urine output under 30 mL/h", "Lactate 2 mmol/L or more"] },
      { "t": "The four boxes", "l": ["Wet and cold: classic", "Dry and cold: euvolemic", "Wet and warm: vasodilatory or mixed", "Dry and warm: vasodilatory, not cardiogenic"] },
      { "t": "Assessment", "l": ["Arterial line", "Central line", "Echocardiography and lung ultrasound", "LV and RV function", "VTI under 15 cm is low output", "Diffuse B lines are congestion"] },
      { "t": "Tissue perfusion", "l": ["Mental status", "Urine output", "Capillary refill time", "Serum lactate", "ScvO2"] },
      { "t": "Pressure target", "l": ["MAP 60 to 65 mmHg", "Excess lung water: noradrenaline", "No excess water: test preload first", "Then noradrenaline if still below"] },
      { "t": "After the target", "l": ["Assess perfusion", "Poor: dobutamine or levosimendan", "Persistent: V-A ECMO", "Always: treat the cause"] }
    ]
  },
  "blocks": [
    { "h": "Definition and clinical criteria",
      "groups": [
        { "t": "What it is", "chips": ["Low-cardiac-output state", "Life-threatening end-organ hypoperfusion", "Hypoxia"] },
        { "t": "Pressure criteria", "chips": ["SBP under 90 mmHg for 30 minutes or more", "Or support to maintain SBP at 90 mmHg or more"] },
        { "t": "Hypoperfusion", "chips": ["Altered mental status", "Cold clammy skin extremities", "Urine output under 30 mL/h", "Lactate 2 mmol/L or more"] }
      ] },
    { "h": "the figure: volume status against peripheral circulation",
      "groups": [
        { "t": "Wet and cold: classic cardiogenic", "chips": ["Cardiac index down", "SVR up", "PCWP up"] },
        { "t": "Dry and cold: euvolemic cardiogenic", "chips": ["Cardiac index down", "SVR up", "PCWP unchanged"] },
        { "t": "Wet and warm: vasodilatory cardiogenic or mixed", "chips": ["Cardiac index down", "SVR down or unchanged", "PCWP up"] },
        { "t": "Dry and warm: vasodilatory, not cardiogenic", "chips": ["Cardiac index up", "SVR down", "PCWP down"] }
      ] },
    { "h": "Assessment",
      "flow": ["Arterial line for invasive blood pressure", "Central line", "Echocardiography and lung ultrasound", "Left ventricular function, right ventricular function", "Cardiac output by velocity time integral: under 15 cm is low output", "Lung congestion by lung ultrasound or chest x-ray: diffuse B lines", "Tissue perfusion: mental status, urine output, capillary refill time, serum lactate, ScvO2"] },
    { "h": "Hemodynamic management",
      "stats": [ { "n": "60-65", "l": "mmHg, the MAP target" }, { "n": "300-500", "l": "mL, the fluid bolus" }, { "n": "15-30", "l": "minutes, over which it is given" } ],
      "flow": ["Keep MAP between 60 and 65 mmHg", "Excess lung water: titrate noradrenaline to the target", "No excess lung water: assess fluid responsiveness with dynamic measures or a fluid challenge", "Target not achieved: infuse noradrenaline", "After the target: assess tissue perfusion", "Hypoperfusion: dobutamine or levosimendan", "Persistent hypoperfusion despite inotropes: V-A ECMO"] },
    { "h": "the figure, the pathway",
      "flow": ["Cardiogenic shock, arterial and central lines, echocardiography", "Cardiac output by VTI and lung water by lung ultrasound", "VTI under 15 cm with no excess lung water: euvolemic cardiogenic shock", "Assess preload responsiveness", "Spontaneous breathing, arrhythmia, or tidal volume under 8 mL/kg: mini fluid challenge or passive leg raising", "Otherwise: pulse pressure variation, stroke volume variation, respiratory variation of IVC or SVC", "Positive: fluid bolus 300 to 500 mL over 15 to 30 minutes", "Negative: noradrenaline", "Both: target MAP 60 to 65 mmHg", "Low output with excess lung water: classic cardiogenic shock, straight to noradrenaline"] },
    { "h": "After the pressure target",
      "groups": [
        { "t": "Assess tissue perfusion", "chips": ["Urine output", "Capillary refill time", "Skin mottling score", "Lactate", "ScvO2"] },
        { "t": "Good perfusion", "chips": ["Observe"] },
        { "t": "Poor perfusion", "chips": ["Add inotropic support", "Dobutamine", "Levosimendan"] },
        { "t": "Persistent hypoperfusion", "chips": ["Mechanical support", "V-A ECMO"] }
      ] }
  ]
}
,
  4: {
  "style": "flow",
  "map": {
    "c": "Fluid responsiveness",
    "b": [
      { "t": "What it is", "l": ["Left ventricle raises stroke volume with fluid", "Assessed by dynamic markers", "Markers change preload, watch stroke volume"] },
      { "t": "Change preload by", "l": ["Positive pressure ventilation", "Or a fluid challenge"] },
      { "t": "Dynamic indices", "l": ["PPV 13% or more", "SVV 14% or more", "IVC distensibility over 18% or over 12%", "Aortic velocity variation over 12%"] },
      { "t": "LIMITS", "l": ["Low HR to RR ratio", "Irregular heart rate", "Tidal volume under 8 mL/kg", "Increased abdominal pressure", "Thorax open", "Spontaneous breathing"] },
      { "t": "Fluid challenge tests", "l": ["Passive leg raising", "Mini-fluid challenge 4 mL/kg", "Stroke volume before and 1 minute after", "10% means responsive"] },
      { "t": "Safety limit", "l": ["CVP is not a predictor", "Rise over 5 mmHg limits a second bolus", "CVP 15 mmHg limits it too"] },
      { "t": "When and whether", "l": ["Hypoperfusion with no obvious loss", "Positive test does not always mean fluid", "ARDS or cardiogenic edema: no fluid", "Also before dialysis and before a breathing trial"] }
    ]
  },
  "blocks": [
    { "h": "The definition and the two ways to test",
      "groups": [
        { "t": "Fluid responsiveness", "chips": ["Left ventricle increases stroke volume", "In response to fluid administration"] },
        { "t": "Dynamic markers", "chips": ["Change cardiac preload", "Watch stroke volume or cardiac output", "Two routes: positive pressure ventilation, or a fluid challenge"] }
      ] },
    { "h": "The dynamic indices and their cut-offs",
      "stats": [ { "n": "13%", "l": "pulse pressure variation" }, { "n": "14%", "l": "stroke volume variation" }, { "n": "18% / 12%", "l": "IVC distensibility, over minimum or mean diameter" }, { "n": "12%", "l": "aortic velocity variation" } ],
      "callouts": [ { "t": "How PPV is built", "d": "The difference between maximum and minimum pulse pressure, divided by their means, over a single mechanical breath. SVV is the same arithmetic on stroke volume." } ] },
    { "h": "LIMITS: when the indices cannot be used",
      "groups": [
        { "t": "L", "chips": ["Low HR to RR ratio", "Extreme bradycardia or high frequency oscillation", "PPV negligible below a ratio of 3.6"] },
        { "t": "I", "chips": ["Irregular heart rate", "Only the IVC distensibility index can be used"] },
        { "t": "M", "chips": ["Mechanical ventilation with tidal volume under 8 mL/kg"] },
        { "t": "I, T, S", "chips": ["Increased abdominal pressure", "Thorax open", "Spontaneous breathing"] }
      ] },
    { "h": "The fluid challenge tests",
      "flow": ["Passive leg raising: 45 degrees head up to 45 degrees leg up", "Stroke volume before and 1 minute after", "Increment of 10% suggests fluid responsiveness", "Cardiac output is also measured after the patient is moved back", "Pain, cough, discomfort and awakening can mislead", "Mini-fluid challenge: 4 mL/kg over 5 minutes, stroke volume before and 1 minute after", "Assessment: continuous cardiac output monitor, or velocity time integral by pulsed Doppler over the subaortic area"] },
    { "h": "Pulse pressure and CVP",
      "groups": [
        { "t": "Pulse pressure", "chips": ["A rise of 10% in the systolic minus diastolic difference", "May be falsely negative", "Low pulse pressure under 40 mmHg means low stroke volume", "Especially in the elderly"] },
        { "t": "CVP", "chips": ["A safety limit, not a predictor", "Rise over 5 mmHg after the challenge", "Or CVP reaching 15 mmHg", "May limit a second fluid bolus"] }
      ] },
    { "h": "How to apply it in intensive care",
      "groups": [
        { "t": "When", "chips": ["Sign of acute circulatory failure", "Or hypoperfusion with no obvious hypovolemia or bleeding"] },
        { "t": "Which test", "chips": ["The monitor available, such as continuous cardiac output", "Any contraindication to positive pressure tests", "Experience with echocardiography or ultrasound"] },
        { "t": "Does a positive test mean fluid", "chips": ["No, not automatically", "Severe hypoxemia, ARDS or cardiogenic pulmonary edema: risk exceeds benefit", "No sign of tissue hypoperfusion: no fluid"] },
        { "t": "Other uses", "chips": ["Before dialysis, if passive leg raising is positive", "Before a spontaneous breathing trial", "Before weaning in a high risk patient"] }
      ] }
  ]
}
,
  8: {
  "style": "flow",
  "map": {
    "c": "Traumatic hemorrhagic shock",
    "b": [
      { "t": "Why it matters", "l": ["Traumatic death is the main cause of life years lost", "Hemorrhage is almost 50% of deaths in 24 hours", "Fluid choice and targets remain open questions"] },
      { "t": "Airway", "l": ["Critical hypoxemia despite high flow oxygen", "Dynamic airway injury", "Blunt, penetrating or burn injury", "Head, neck or oropharynx"] },
      { "t": "Shock and occult shock", "l": ["Systolic under 110 mmHg", "Shock index above 1.0", "eFAST for pneumothorax and hemothorax", "Lactate 4 or more, base deficit -6", "Lost central pulses", "Poorly perfused extremities"] },
      { "t": "Coagulation", "l": ["Tranexamic acid within 3 hours", "Plasma when PT or PTT 1.5 times normal", "Fibrinogen 150 to 200 mg/dL", "Ionized calcium 1.1 to 1.3 mmol/L", "Idarucizumab for dabigatran"] },
      { "t": "Hemodynamics", "l": ["Systolic 80 to 90 without head injury", "Systolic 100 to 110 with head injury", "Lactate down 20% per 2 hours", "Lactated Ringer's first line", "No albumin with head injury"] },
      { "t": "Vasopressor", "l": ["Early norepinephrine", "Limits fluid and hemodilution", "Titrated to the target systolic pressure"] },
      { "t": "Treat the cause", "l": ["Chest decompression for tension pneumothorax", "Pericardiocentesis for tamponade", "Pelvic binder for pelvic fracture"] }
    ]
  },
  "blocks": [
    { "h": "Airway and the recognition of shock",
      "groups": [
        { "t": "Definitive airway", "chips": ["Critical hypoxemia despite high flow oxygen", "Dynamic airway: blunt, penetrating or burn injury", "Head, neck or oropharynx", "Compromised oxygenation, ventilation or airway"] },
        { "t": "Shock and occult shock", "chips": ["Systolic under 110 mmHg, isolated or persistent", "Shock index above 1.0, delta SI above 0.1", "eFAST for pneumothorax and hemothorax", "Lactate 4 mmol/L or more, base deficit -6 or more", "Loss of central pulses", "Poorly perfused extremities"] }
      ] },
    { "h": "Coagulation management",
      "stats": [ { "n": "3 h", "l": "window for tranexamic acid" }, { "n": "1.5x", "l": "PT or PTT for plasma" }, { "n": "150-200", "l": "mg/dL fibrinogen target" }, { "n": "1.1-1.3", "l": "mmol/L ionized calcium" } ],
      "flow": ["Tranexamic acid 1 g over 10 minutes, then 1 g over 8 hours, within 3 hours of injury", "Fresh frozen plasma 10 to 15 mL/kg when PT or PTT is 1.5 times normal or more", "That volume only raises fibrinogen to about 40 mg/dL; more than 30 mL/kg is needed to reach 100 mg/dL", "Ten single bags of cryoprecipitate raise fibrinogen by 100 mg/dL", "Initial fibrinogen 3 to 4 g, equal to 15 to 20 single donor units of cryoprecipitate", "Ionized calcium kept at 1.1 to 1.3 mmol/L", "Factor VIIa off-label only if bleeding and coagulopathy persist despite everything else", "Oral anticoagulants: early prothrombin complex concentrate", "Dabigatran: idarucizumab 5 g IV, or high-dose 25 to 50 U/kg PCC or aPCC with tranexamic acid"] },
    { "h": "the table: the coagulation targets",
      "groups": [
        { "t": "Without traumatic brain injury", "chips": ["Hemoglobin 7 to 9 g/dL", "PT and PTT under 1.5 times normal", "Platelets above 50000", "Fibrinogen 1.5 to 2.0 g/L", "Ionized calcium 1.1 to 1.3 mmol/l"] },
        { "t": "With traumatic brain injury", "chips": ["Hemoglobin 10 g/dL or more", "PT and PTT under 1.5 times normal", "Platelets above 100000", "Fibrinogen 1.5 to 2.0 g/L", "Ionized calcium 1.1 to 1.3 mmol/l"] }
      ] },
    { "h": "Hemodynamic management",
      "groups": [
        { "t": "Pressure targets", "chips": ["Without traumatic brain injury: systolic 80 to 90 mmHg", "With traumatic brain injury: systolic 100 to 110 mmHg"] },
        { "t": "Lactate", "chips": ["Decrease by 20% or more per 2 hours", "For the initial 8 hours of resuscitation"] },
        { "t": "Fluids", "chips": ["Crystalloids 1000 mL for adults", "20 mL/kg for pediatrics under 40 kg", "Lactated Ringer's first line", "No albumin with traumatic brain injury", "Isotonic saline over hypotonic fluids with head injury", "Base deficit -6 and lactate above 4 mean a large volume is needed"] },
        { "t": "Vasopressor", "chips": ["Early norepinephrine", "Limits fluid resuscitation and hemodilution", "Titrated to the target systolic pressure"] }
      ] },
    { "h": "Targeted intervention by etiology",
      "flow": ["Tension pneumothorax: chest decompression", "Tamponade: pericardiocentesis", "Pelvic fracture: pelvic binder"] }
  ]
},
  5: {
  "style": "flow",
  "map": {
    "c": "Sepsis management",
    "b": [
      { "t": "What it is", "l": ["Dysregulated host response to infection", "Septic shock: vasopressors for MAP 65 or more", "Lactate 2 or more despite volume"] },
      { "t": "Recognition", "l": ["SIRS no longer enough", "SOFA 2 or more means organ dysfunction", "Baseline SOFA presumed zero", "Shock mortality over 40%"] },
      { "t": "qSOFA", "l": ["Breathing 22 or more", "Altered mentation", "Systolic 100 or less", "Two or more: investigate"] },
      { "t": "First hour", "l": ["Blood cultures", "Antibiotics", "Serum lactate", "30 mL/kg crystalloid in 3 hours"] },
      { "t": "Fluids and pressors", "l": ["500 cc boluses over 15 to 30 min", "Norepinephrine 0.2 to 1.0", "Vasopressin or epinephrine added", "MAP 70 to 80 in chronic hypertension"] },
      { "t": "Perfusion", "l": ["Capillary refill time", "Mottling score", "Perfusion index", "ScvO2 and PCO2 gap"] },
      { "t": "The rest", "l": ["Combination antibiotics, then de-escalate", "Crystalloids, albumin, no starches", "Steroids when pressure fails", "Glucose below 180"] }
    ]
  },
  "blocks": [
    { "h": "The two definitions",
      "groups": [
        { "t": "Sepsis", "chips": ["Life-threatening organ dysfunction", "Caused by a dysregulated host response to infection"] },
        { "t": "Septic shock", "chips": ["A subset of sepsis", "Circulatory, cellular and metabolic abnormalities", "Greater risk of mortality than sepsis alone"] },
        { "t": "The shock criteria", "chips": ["Persisting hypotension", "Vasopressors to keep MAP 65 mm Hg or more", "Serum lactate 2 mmol/L or more", "Despite adequate volume resuscitation"] }
      ],
      "callouts": [ { "t": "Why the old criteria went", "d": "Two or more SIRS criteria plus infection did not fully identify the complexity of organ dysfunction." } ] },
    { "h": "Recognition: SOFA and qSOFA",
      "stats": [ { "n": "2", "l": "SOFA points or more means organ dysfunction" }, { "n": "10%", "l": "mortality when SOFA rises by 2" }, { "n": "40%+", "l": "hospital mortality of septic shock" } ],
      "groups": [
        { "t": "SOFA", "chips": ["Sequential Organ Failure Assessment", "Used to diagnose organ dysfunction", "Baseline presumed 0 unless known organ dysfunction", "A rise of 2 points predicts 10% mortality"] },
        { "t": "qSOFA", "chips": ["Quick bedside score", "Breathing 22 per minute or more", "Acute mental status change", "Systolic pressure 100 mm Hg or less", "Two or more: investigate further", "Emergency department and ward only, not the ICU"] }
      ] },
    { "h": "The pathway from suspected sepsis to septic shock",
      "flow": ["Patient with suspected sepsis", "qSOFA 2 or more: assess for evidence of organ dysfunction", "qSOFA under 2 but sepsis still suspected: assess organ dysfunction anyway", "qSOFA under 2 and sepsis not suspected: monitor and re-evaluate", "SOFA 2 or more: sepsis", "SOFA under 2: monitor and re-evaluate", "Despite adequate fluid resuscitation: vasopressor for MAP above 65 and lactate above 2", "Septic shock"] },
    { "h": "The first hour and the fluid",
      "stats": [ { "n": "30 mL/kg", "l": "crystalloid in the first 3 hours" }, { "n": "500 cc", "l": "each bolus" }, { "n": "15-30 min", "l": "for each bolus" } ],
      "flow": ["Withdraw blood cultures and start antibiotics", "Withdraw serum lactate", "At least 30 mL/kg of crystalloid within the first 3 hours, even in end stage renal disease and chronic heart failure", "Balance the fluid against worsening hypoxemia in pneumonia or acute lung injury", "Give it as 500 cc boluses, each over 15 to 30 minutes", "After the first two boluses assess the diastolic pressure and or the mean arterial pressure"] },
    { "h": "Vasopressors and the pressure target",
      "groups": [
        { "t": "When to start", "chips": ["Diastolic pressure under 50 mm Hg", "Or MAP under 65 mm Hg", "Norepinephrine within the first hour", "0.2 microgram/kg/min"] },
        { "t": "Titration", "chips": ["Consider echocardiography for cardiac function", "MAP still under 65: titrate up to 1.0 microgram/kg/min", "Vasopressin or terlipressin in a hyperdynamic heart", "Epinephrine in a heart with poor contractility"] },
        { "t": "The target", "chips": ["MAP 65 mm Hg or more", "70 to 80 mm Hg with chronic hypertension"] }
      ],
      "callouts": [ { "t": "When the pressure will not come", "d": "Minimise sedation and use midazolam instead of propofol; vitamin C 4.5 g daily; fludrocortisone 100 micrograms daily with hydrocortisone 50 mg every 6 hours; methylene blue 1 to 2 mg per kg over 20 minutes, repeated twice or three times." } ] },
    { "h": "Assessing tissue perfusion after the pressure is reached",
      "stats": [ { "n": "3 s / 5 s", "l": "capillary refill above this on finger or knee is prolonged" }, { "n": "0.7", "l": "perfusion index below this means hypoperfusion" }, { "n": "0.3", "l": "or less predicts the need of a vasopressor" }, { "n": "0.2", "l": "or less predicts mortality" } ],
      "groups": [
        { "t": "Capillary refill time", "chips": ["Time for the skin to return to baseline colour", "Pressure for 5 seconds on the nail bed or the knee", "Above 3 seconds on the index finger", "Above 5 seconds on the knee"] },
        { "t": "Mottling score", "chips": ["Purple patches from patella to periphery", "The higher the score, the higher the mortality"] },
        { "t": "Perfusion index", "chips": ["Below 0.7: hypoperfusion", "0.3 or less: vasopressor likely", "0.2 or less: mortality likely"] }
      ] },
    { "h": "The ScvO2 approach",
      "flow": ["Any sign of hypoperfusion: assess hemoglobin, ScvO2 and the CO2 gap", "ScvO2 under 70% and hemoglobin low: blood transfusion", "ScvO2 under 70% and hemoglobin normal: insufficient cardiac output, assess fluid responsiveness", "Responder: 500 cc crystalloid every 30 minutes, reassess the dynamic predictors", "CVP rises under 5 mm Hg and still fluid responsive: another bolus", "CVP rises 5 mm Hg or more, or fluid unresponsiveness: stop fluids", "Non-responder: inotrope test with dobutamine 5 micrograms/kg/min for two hours", "ScvO2 or PCO2 gap falls: continue; perfusion does not improve: stop", "ScvO2 70 to 80%: assess the PCO2 gap", "PCO2 gap above 6 mm Hg: insufficient cardiac output, treat as above", "PCO2 gap 6 mm Hg or less, or ScvO2 above 80%: no value in more oxygen delivery"] },
    { "h": "The rest of the protocol",
      "groups": [
        { "t": "Antimicrobials", "chips": ["Empiric combination of two classes", "Aimed at the most likely pathogens", "De-escalate within the first few days", "Procalcitonin guides discontinuation"] },
        { "t": "Fluid choice", "chips": ["Crystalloids are the fluid of choice", "Albumin added when large volumes are needed", "No hydroxyethyl starches", "No gelatins"] },
        { "t": "Steroids", "chips": ["When volume and vasopressors fail", "Hydrocortisone 50 mg every 6 hours", "With or without fludrocortisone 100 micrograms daily"] },
        { "t": "Blood products", "chips": ["Red cells below 7.0 g/dL", "9 to 10 g/dL in ischemia, hypoxemia or hemorrhage", "No routine plasma without bleeding or planned procedure", "Platelets under 10,000, or above 50,000 for procedures"] },
        { "t": "ARDS and immunoglobulins", "chips": ["Same ARDS recommendation as any patient", "No beta 2 agonists without bronchospasm, they raise mortality", "No value for intravenous immunoglobulins"] },
        { "t": "Glucose and nutrition", "chips": ["Glucose kept below 180 mg/dL", "Checked every 1 to 2 hours, then every 4", "Enteral feeding within 24 hours if stable", "No total parenteral nutrition in the first 7 days", "No omega 3 or selenium"] }
      ] }
  ]
},
  1: {
  "style": "flow",
  "map": {
    "c": "Admission and discharge",
    "b": [
      { "t": "Trauma: injuries", "l": ["Multisystem trauma", "Head injury, GCS below 8", "Flail chest, threatened airway", "Pelvic fracture, blunt cardiac trauma", "Burn 20% or facial", "Solid organ injury grade III or IV"] },
      { "t": "Trauma: problems", "l": ["Respiratory failure on ventilation", "Ongoing shock", "Massive blood or fluid", "Base deficit above 5", "Hypothermia, seizures", "Pregnancy"] },
      { "t": "Other routes in", "l": ["Perioperative support or monitoring", "Preoperative optimization", "Intermediate care: head injury GCS above 9", "Resolving sepsis, gas exchange"] },
      { "t": "Organ dysfunction", "l": ["Brain, cardiac, respiratory", "Gastro-intestinal, endocrine", "Sepsis or septic shock", "Trauma and postoperative columns"] },
      { "t": "Step 1 and 2", "l": ["Airway, breathing, circulation", "History and examination", "Laboratory and radiology", "APACHE or SOFA", "Confirm the diagnosis"] },
      { "t": "Step 3: the plan", "l": ["General: FASTHUG BID", "Specific: reason and goal", "Revise daily", "Speak with the family", "Plan the discharge"] },
      { "t": "Discharge", "l": ["No ward-impossible support", "Low deterioration risk 24 hours", "Oxygen below 50%", "Stable, rhythm controlled", "Cause under control"] }
    ]
  },
  "blocks": [
    { "h": "The two trauma lists",
      "groups": [
        { "t": "Injuries", "chips": ["Multisystem trauma", "Severe traumatic brain injury, GCS below 8", "Cervical spine cord injury", "Severe pulmonary contusion, flail chest", "Facial or neck trauma with threatened airway", "Repaired major vascular injuries", "Pelvic fracture with retroperitoneal hematoma", "Blunt cardiac trauma with hypotension or dysrhythmia", "Severe burn 20% total body surface area, facial burns", "Isolated solid organ injury grade III or IV"] },
        { "t": "Problems", "chips": ["Respiratory failure requiring mechanical ventilation", "Ongoing shock or hemodynamic instability", "Massive blood or fluid resuscitation", "Base deficit above 5", "Hypothermia", "Seizures", "Pregnancy"] }
      ] },
    { "h": "Perioperative and intermediate care",
      "groups": [
        { "t": "Perioperative", "chips": ["Need hemodynamic or ventilatory support", "Comorbidities needing close monitoring", "Preoperative optimization of instability", "Or major fluid and electrolyte disturbance"] },
        { "t": "Intermediate care", "chips": ["Head injury with GCS above 9, frequent neurologic checks", "Stable cervical spinal cord injury after major surgery", "Early sepsis resolving, no shock or organ failure", "Compromised gas exchange needing frequent observation"] }
      ],
      "callouts": [ { "t": "The line between the two units", "d": "A traumatic brain injury with a Glasgow Coma Scale below 8 is an intensive care criterion; above 9 with frequent neurologic monitoring it is intermediate care." } ] },
    { "h": "Admission criteria by organ system",
      "groups": [
        { "t": "Brain", "chips": ["Acute stroke with altered mental status", "Intracranial hemorrhage with potential for herniation", "Acute subarachnoid hemorrhage", "Meningitis, status epilepticus", "Severe traumatic brain injury"] },
        { "t": "Cardiac", "chips": ["Acute myocardial infarction", "Cardiogenic shock", "Congestive heart failure", "Hypertensive emergencies", "Cardiac arrest, tamponade", "Complex arrhythmia, heart block"] },
        { "t": "Respiratory", "chips": ["Acute respiratory failure needing ventilatory support", "Pulmonary embolism", "Massive hemoptysis"] },
        { "t": "Gastro-intestinal", "chips": ["Life-threatening bleeding", "Fulminant hepatic failure", "Chronic liver failure with grade III or IV encephalopathy", "Severe pancreatitis"] },
        { "t": "Endocrine", "chips": ["Diabetic ketoacidosis", "Thyroid storm or myxedema coma", "Severe hypercalcemia with altered mentation", "Sodium disorder with seizures", "Potassium disorder with dysrhythmia or weakness", "Hypophosphatemia with muscle weakness"] },
        { "t": "Sepsis", "chips": ["Sepsis or septic shock needing hemodynamic or ventilatory support"] }
      ] },
    { "h": "Step 1 and step 2: stabilize, then review",
      "flow": ["Step 1, stabilization: airway, breathing, circulation", "Intubated: check tube position, set the initial ventilatory setting", "Not intubated: check for obstruction, check the indication for intubation", "Breathing: auscultation, oxygen saturation, blood gases", "Circulation: blood pressure, capillary refill time, secure vascular access", "Step 2, systematic organ review: history and clinical examination, laboratory, radiological", "Confirm the admitting diagnosis", "Risk stratification by APACHE or SOFA", "Review the other systems affected"] },
    { "h": "Step 3: the plan of care",
      "stats": [ { "n": "30", "l": "degrees of head elevation or more" }, { "n": "10", "l": "general plan items, FASTHUG BID" }, { "n": "5", "l": "specific plan items" } ],
      "groups": [
        { "t": "General: FASTHUG BID", "chips": ["Feeding and fluid", "Analgesia", "Sedation minimized", "Thromboprophylaxis", "Head elevation 30 degrees or more", "Ulcer prophylaxis", "Glycemic control", "Bowel care", "Indwelling catheter: can the line or Foley go", "De-escalate the antibiotic"] },
        { "t": "Specific", "chips": ["Define the reason for admission", "Define the goal of care", "Revise the plan daily", "Communicate with the family", "Plan when to discharge"] }
      ] },
    { "h": "The seven discharge criteria",
      "flow": ["No support or intervention the ward cannot provide, in the next 24 hours", "Low likelihood of deterioration in the next 24 hours, or 48 hours or more for long-stay and low reserve patients", "Supplemental inspired oxygen below 50%", "Hemodynamically stable, fluid losses manageable in the ward", "Cardiac dysrhythmias controlled", "The admission etiological factor under control or no longer significant", "Treatment withdrawn, needing only basic nursing care and comfort drugs"] }
  ]
},
  2: {
  "style": "flow",
  "map": {
    "c": "Hemodynamic determinants of tissue oxygenation",
    "b": [
      {
        "t": "Oxygen delivery",
        "l": [
          "DO2 equals cardiac output multiplied by arterial oxygen content",
          "Cardiac output is stroke volume times heart rate",
          "Stroke volume is the blood pumped each beat, 60 to 80 mL",
          "CaO2 is SaO2 times hemoglobin times 1.38",
          "1.38 is the millilitres of oxygen bound to one gram of hemoglobin"
        ]
      },
      {
        "t": "The numbers",
        "l": [
          "CaO2 20 mL/dL",
          "DO2 1000 mL/min",
          "CvO2 15 mL/dL",
          "VO2 250 mL/min",
          "Oxygen extraction 25% to 30%"
        ]
      },
      {
        "t": "SvO2",
        "l": [
          "Hemoglobin saturation in the pulmonary artery",
          "The balance between oxygen delivery and oxygen consumption",
          "Normal 70%",
          "As DO2 falls, extraction rises and SvO2 falls while VO2 holds",
          "Low: low cardiac output, low hemoglobin, high VO2",
          "High: high DO2 or low VO2"
        ]
      },
      {
        "t": "ScvO2",
        "l": [
          "Hemoglobin saturation from a central venous line",
          "A surrogate for SvO2",
          "Generally 2% to 7% lower than SvO2"
        ]
      },
      {
        "t": "the table",
        "l": [
          "Above 80% low extraction, low cell metabolism",
          "65% to 80% normal oxygen delivery",
          "30% to 50% critical oxygen delivery",
          "Below 25% cell death"
        ]
      },
      {
        "t": "The CO2 gap",
        "l": [
          "Venous minus arterial partial pressure of CO2",
          "Normal below 6 mm Hg",
          "A marker of the adequacy of venous return and cardiac output",
          "Cannot detect hypoxia and anaerobic metabolism",
          "Did not change with anemia and hypoxemia"
        ]
      },
      {
        "t": "Lactate",
        "l": [
          "Critical oxygen delivery turns metabolism anaerobic, and lactate follows",
          "Lactate is the marker of anaerobic metabolism",
          "Aerobic: excessive beta-adrenergic stimulation in septic shock, convulsion, agitation",
          "Aerobic: decreased clearance in liver disease"
        ]
      },
      {
        "t": "Driving pressures",
        "l": [
          "CVP reflects preload and right ventricular function",
          "Pulse pressure 40 mm Hg or more, adequate stroke volume",
          "Pulse pressure below 25% of systolic, low stroke volume",
          "Diastolic below 50 mm Hg, vasodilatation",
          "Perfusion pressure is MAP minus CVP or intra-abdominal pressure"
        ]
      }
    ]
  },
  "blocks": [
    {
      "h": "What this chapter is about",
      "p": [
        "Tissue oxygenation is a balance with two sides: oxygen delivery on one side and oxygen consumption on the other. Everything in the chapter is the arithmetic of those two sides, and then the bedside markers that tell you which side has moved.",
        "The markers are the mixed venous oxygen saturation, the central venous oxygen saturation, the CO2 gap and lactate. The chapter closes with the driving pressures of the circulation and the perfusion pressure each organ needs."
      ]
    },
    {
      "h": "Oxygen delivery, step by step",
      "flow": [
        "Oxygen delivery equals cardiac output multiplied by arterial oxygen content",
        "Cardiac output equals stroke volume multiplied by heart rate",
        "Stroke volume is the volume of blood the heart pumps each beat, 60 to 80 mL",
        "Arterial oxygen content equals SaO2 multiplied by hemoglobin multiplied by 1.38",
        "1.38 is the millilitres of oxygen bound to one gram of hemoglobin",
        "SaO2 is the arterial hemoglobin saturation"
      ],
      "stats": [
        {
          "n": "1000 mL/min",
          "l": "normal oxygen delivery"
        },
        {
          "n": "20 mL/dL",
          "l": "normal arterial oxygen content"
        },
        {
          "n": "60 to 80 mL",
          "l": "normal stroke volume"
        }
      ]
    },
    {
      "h": "Consumption and extraction",
      "flow": [
        "Venous oxygen content equals SvO2 multiplied by hemoglobin multiplied by 1.38",
        "Oxygen consumption equals cardiac output multiplied by the difference between arterial and venous content",
        "Which is cardiac output times hemoglobin times 1.38 times the difference between SaO2 and SvO2",
        "Oxygen extraction is SaO2 minus SvO2"
      ],
      "stats": [
        {
          "n": "15 mL/dL",
          "l": "normal venous oxygen content"
        },
        {
          "n": "250 mL/min",
          "l": "normal oxygen consumption"
        },
        {
          "n": "25% to 30%",
          "l": "normal oxygen extraction"
        }
      ]
    },
    {
      "h": "The two venous saturations",
      "groups": [
        {
          "t": "SvO2, from the pulmonary artery",
          "chips": [
            "Normal 70%",
            "Balance of delivery and consumption",
            "Low: low cardiac output, low hemoglobin, high VO2",
            "High: high DO2 or low VO2"
          ]
        },
        {
          "t": "ScvO2, from a central line",
          "chips": [
            "Surrogate for SvO2",
            "2% to 7% lower",
            "Internal jugular or subclavian catheter"
          ]
        }
      ],
      "callouts": [
        {
          "t": "Why SvO2 falls",
          "d": "As oxygen delivery falls, the body extracts more oxygen, so consumption stays constant while the mixed venous saturation drops."
        },
        {
          "t": "Written as an equation",
          "d": "SvO2 equals SaO2 minus VO2 divided by cardiac output times 1.38 times hemoglobin."
        }
      ]
    },
    {
      "h": "Reading the mixed venous saturation",
      "flow": [
        "Above 80%: low oxygen extraction, low cell metabolism",
        "65% to 80%: normal oxygen delivery",
        "30% to 50%: critical oxygen delivery",
        "Below 25%: cell death"
      ]
    },
    {
      "h": "The CO2 gap and lactate",
      "groups": [
        {
          "t": "The CO2 gap",
          "chips": [
            "Venous minus arterial CO2",
            "Normal below 6 mm Hg",
            "Marks venous return and cardiac output",
            "Cannot detect hypoxia",
            "Unchanged by anemia and hypoxemia"
          ]
        },
        {
          "t": "Lactate",
          "chips": [
            "Anaerobic when critical delivery is met",
            "Marker of anaerobic metabolism",
            "Beta-adrenergic drive in septic shock",
            "Convulsion and agitation",
            "Decreased clearance in liver disease"
          ]
        }
      ],
      "callouts": [
        {
          "t": "A high lactate with normal markers",
          "d": "A high lactate with a normal SvO2 and a normal CO2 gap points to an aerobic cause of hyperlactatemia."
        }
      ]
    },
    {
      "h": "Driving pressures and organ perfusion",
      "flow": [
        "CVP reflects cardiac preload and the function of the right ventricle",
        "Pulse pressure is systolic minus diastolic",
        "Diastolic pressure is a marker of arterial tone",
        "Perfusion pressure is mean arterial pressure minus CVP or intra-abdominal pressure",
        "The perfusion pressure is the main determinant of organ perfusion"
      ],
      "stats": [
        {
          "n": "40 mm Hg or more",
          "l": "pulse pressure that indicates an adequate stroke volume"
        },
        {
          "n": "Below 25% of systolic",
          "l": "pulse pressure that indicates a low stroke volume"
        },
        {
          "n": "Below 50 mm Hg",
          "l": "diastolic pressure that indicates vasodilatation"
        }
      ],
      "callouts": [
        {
          "t": "Per organ",
          "d": "Brain: MAP minus CVP or ICP. Heart: diastolic arterial pressure minus CVP. Kidney and liver: MAP minus CVP or intra-abdominal pressure, whichever pressure is higher."
        }
      ]
    }
  ]
},
  6: {
  "style": "flow",
  "map": {
    "c": "Acute pulmonary embolism protocol",
    "b": [
      {
        "t": "Where it sits",
        "l": [
          "Third most frequent acute cardiovascular syndrome",
          "Behind myocardial infarction and stroke",
          "Management is diagnosis, risk stratification, treatment"
        ]
      },
      {
        "t": "Clinical classification",
        "l": [
          "Stratified by the clinical status at presentation",
          "High risk: hemodynamic instability",
          "Not-high risk: hemodynamically stable"
        ]
      },
      {
        "t": "Hemodynamic instability",
        "l": [
          "Cardiac arrest, needing cardiopulmonary resuscitation",
          "Obstructive shock: systolic below 90 mm Hg or vasopressors, plus end-organ hypoperfusion",
          "Persistent hypotension: below 90 mm Hg or a drop of 40 mm Hg, longer than 15 minutes"
        ]
      },
      {
        "t": "Diagnosis when stable",
        "l": [
          "Clinical probability score plus D-dimer",
          "Ruled out with BOTH a low score and a low D-dimer",
          "Wells 4 or less, revised Geneva 10 or less, simplified Geneva 4 or less",
          "Age adjusted cutoff above 50 years: age times 10 mg/L",
          "CT pulmonary angiography or ventilation perfusion scan above cutoff",
          "Proximal DVT on compression ultrasound confirms it"
        ]
      },
      {
        "t": "Diagnosis when unstable",
        "l": [
          "Bedside echocardiography or emergency CT angiography",
          "Normal right ventricular function excludes it as the cause of shock",
          "RV dysfunction: RV/LV ratio above 1.0, McConnell sign, flat septum",
          "Distended inferior vena cava, mobile right heart thrombus",
          "TAPSE below 16 mm, tricuspid annulus velocity below 9.5 cm/s"
        ]
      },
      {
        "t": "Risk stratification",
        "l": [
          "sPESI, right ventricular function, cardiac biomarkers",
          "Intermediate high: sPESI 1 or more AND dysfunction AND positive biomarkers",
          "Intermediate low: sPESI 1 or more AND either dysfunction OR positive biomarkers",
          "Low: sPESI 0 AND normal function AND normal biomarkers"
        ]
      },
      {
        "t": "Anticoagulation",
        "l": [
          "Low molecular weight heparin or fondaparinux, weight adjusted, no monitoring",
          "At least 3 months",
          "Parenteral for the first 5 to 10 days",
          "Unfractionated heparin for reperfusion, clearance below 30 mL/min, severe obesity",
          "Direct oral anticoagulant preferred to a vitamin K antagonist",
          "Vitamin K antagonist overlapped until INR 2.5, range 2.0 to 3.0"
        ]
      },
      {
        "t": "Thrombolysis and the filter",
        "l": [
          "Absolute contraindications include prior intracranial hemorrhage, stroke within 3 months, suspected aortic dissection",
          "Relative: age above 75, anticoagulation, pregnancy, major surgery within 3 weeks",
          "Filter with contraindications to anticoagulation or active bleeding",
          "Filter with recurrence despite therapeutic anticoagulation"
        ]
      },
      {
        "t": "Shock from pulmonary embolism",
        "l": [
          "Norepinephrine, vasopressin, epinephrine",
          "RV perfusion is systolic minus pulmonary artery systolic pressure",
          "Systemic perfusion is mean arterial minus central venous pressure",
          "CVP below 10 mm Hg: 250 to 500 cc bolus",
          "CVP above 12 mm Hg with congestion: diuretics or ultrafiltration",
          "Plateau 27 cm H2O or less, driving pressure 18 cm H2O or less",
          "Dobutamine, milrinone or levosimendan for dysfunction with hypoperfusion",
          "Extracorporeal support in refractory shock"
        ]
      }
    ]
  },
  "blocks": [
    {
      "h": "What this chapter is about",
      "p": [
        "Pulmonary embolism is the third most frequent acute cardiovascular syndrome behind myocardial infarction and stroke. The chapter moves from the clinical classification and the definition of hemodynamic instability, through the diagnostic route in the stable patient and the unstable patient, to risk stratification and then treatment.",
        "The two halves of the diagnostic chapter are separated by one question: is the patient hemodynamically stable? The stable patient is worked up with a clinical probability score and a D-dimer; the unstable patient goes straight to bedside echocardiography or emergency CT angiography."
      ]
    },
    {
      "h": "Hemodynamic instability, in three columns",
      "flow": [
        "Cardiac arrest: the need for cardiopulmonary resuscitation",
        "Obstructive shock: systolic below 90 mm Hg, or vasopressors to reach 90 mm Hg or more despite adequate filling",
        "Plus end-organ hypoperfusion: altered mental status, cold clammy skin, oliguria or anuria, increased lactate",
        "Persistent hypotension: systolic below 90 mm Hg, or a systolic drop of 40 mm Hg or more",
        "Lasting longer than 15 minutes, and not caused by new-onset arrhythmia, hypovolemia or sepsis"
      ],
      "stats": [
        {
          "n": "90 mm Hg",
          "l": "the systolic that defines obstructive shock and persistent hypotension"
        },
        {
          "n": "40 mm Hg",
          "l": "the systolic drop that counts"
        },
        {
          "n": "15 minutes",
          "l": "the duration persistent hypotension must last"
        }
      ]
    },
    {
      "h": "The stable patient",
      "groups": [
        {
          "t": "Low probability scores",
          "chips": [
            "Wells 4 or less",
            "Revised Geneva 10 or less",
            "Simplified Geneva 4 or less"
          ]
        },
        {
          "t": "D-dimer",
          "chips": [
            "Highly sensitive test",
            "Below manufacturer cutoff is negative",
            "Below age adjusted cutoff is negative",
            "Above 50 years: age times 10 mg/L"
          ]
        },
        {
          "t": "Imaging",
          "chips": [
            "CT pulmonary angiography",
            "Ventilation perfusion scan",
            "Non-diagnostic scan plus negative proximal compression ultrasound excludes it in low probability"
          ]
        }
      ],
      "callouts": [
        {
          "t": "The rule out",
          "d": "Pulmonary embolism can be ruled out if the patient has BOTH a low clinical probability score AND a low cutoff level of D-dimer."
        },
        {
          "t": "Compression ultrasound",
          "d": "A proximal deep vein thrombosis with clinical suspicion confirms the diagnosis; a distal one calls for further testing."
        }
      ]
    },
    {
      "h": "The unstable patient",
      "flow": [
        "Bedside echocardiography, or emergency CT angiography depending on availability",
        "Right ventricular dysfunction sends the patient on to CT angiography if it is immediately available and feasible",
        "A positive CT angiography confirms high risk pulmonary embolism",
        "Normal right ventricular function excludes pulmonary embolism as the cause of shock"
      ],
      "groups": [
        {
          "t": "Signs of right ventricular dysfunction",
          "chips": [
            "Dilated RV, basal RV/LV ratio above 1.0",
            "McConnell sign",
            "Flattened interventricular septum",
            "Distended inferior vena cava, diminished inspiratory collapse",
            "Right heart mobile thrombus",
            "TAPSE below 16 mm",
            "Tricuspid annulus velocity below 9.5 cm/s"
          ]
        }
      ]
    },
    {
      "h": "Risk stratification and where each patient goes",
      "flow": [
        "In patients without shock: a validated score, preferably sPESI, plus right ventricular function and cardiac biomarkers",
        "High risk: instability, intensive care, intravenous heparin with primary reperfusion",
        "Intermediate high risk: sPESI 1 or more AND dysfunction AND positive biomarkers, intensive care, full anticoagulation, reperfusion if unstable or worsening",
        "Intermediate low risk: sPESI 1 or more AND either dysfunction OR positive biomarkers, hospital, full anticoagulation, no reperfusion",
        "Low risk: sPESI 0 AND normal function AND normal biomarkers, home if no intravenous medication, enough support and no imminent bleeding risk"
      ],
      "stats": [
        {
          "n": "6 items",
          "l": "sPESI: age above 80, cancer, heart rate above 110, chronic cardiopulmonary disease, systolic below 100, saturation below 90"
        },
        {
          "n": "1 point",
          "l": "each sPESI item"
        }
      ]
    },
    {
      "h": "Anticoagulation and the filter",
      "groups": [
        {
          "t": "Anticoagulation",
          "chips": [
            "LMWH or fondaparinux, weight adjusted",
            "No monitoring unless severe renal dysfunction",
            "At least 3 months",
            "Parenteral over the first 5 to 10 days",
            "UFH when reperfusion is considered",
            "UFH if clearance below 30 mL/min or severe obesity",
            "DOAC preferred over VKA",
            "INR 2.5, range 2.0 to 3.0"
          ]
        },
        {
          "t": "Inferior vena cava filter",
          "chips": [
            "Contraindication to anticoagulation",
            "Active bleeding complication",
            "Recurrence despite therapeutic anticoagulation",
            "Very poor cardiopulmonary reserve",
            "Not routine with anticoagulation and fibrinolysis"
          ]
        }
      ],
      "callouts": [
        {
          "t": "When the filter goes in",
          "d": "Anticoagulation should be resumed once contraindications to anticoagulation or active bleeding resolve."
        }
      ]
    },
    {
      "h": "Thrombolysis, absolute and relative contraindications",
      "groups": [
        {
          "t": "Absolute",
          "chips": [
            "Any prior intracranial hemorrhage",
            "Structural intracranial cerebrovascular disease",
            "Malignant intracranial neoplasm",
            "Ischemic stroke within 3 months",
            "Suspected aortic dissection",
            "Bleeding or bleeding diathesis",
            "Recent spinal or brain surgery, significant head trauma"
          ]
        },
        {
          "t": "Relative",
          "chips": [
            "Age above 75 years",
            "Current anticoagulation",
            "Pregnancy",
            "Noncompressible vascular punctures",
            "Prolonged resuscitation over 10 minutes",
            "Recent internal bleeding, 2 to 4 weeks",
            "Severe uncontrolled hypertension",
            "Remote ischemic stroke over 3 months",
            "Major surgery within 3 weeks"
          ]
        }
      ],
      "callouts": [
        {
          "t": "When lysis is contraindicated",
          "d": "Surgical embolectomy or catheter directed thrombolysis are recommended."
        }
      ]
    },
    {
      "h": "Shock induced by pulmonary embolism",
      "flow": [
        "Vasopressors restore right ventricular myocardial perfusion and systemic perfusion pressure",
        "Right ventricular perfusion is systolic blood pressure minus pulmonary artery systolic pressure",
        "Systemic perfusion pressure is mean arterial pressure minus central venous pressure",
        "Preload: CVP below 10 mm Hg, a 250 to 500 cc bolus",
        "CVP above 12 mm Hg with congestion, diuretics and or ultrafiltration",
        "Right ventricular afterload: plateau 27 cm H2O or less, driving pressure 18 cm H2O or less, optimized PEEP",
        "Non-ventilated patient: avoid mechanical ventilation, use high flow nasal oxygen",
        "Contractility: dobutamine, milrinone or levosimendan for systolic dysfunction with persistent hypoperfusion",
        "Extracorporeal support for refractory shock"
      ],
      "stats": [
        {
          "n": "Norepinephrine",
          "l": "first of the three vasopressors, with vasopressin and epinephrine"
        },
        {
          "n": "27 cm H2O",
          "l": "plateau pressure ceiling"
        },
        {
          "n": "18 cm H2O",
          "l": "driving pressure ceiling"
        }
      ]
    }
  ]
},

10: {
 "style": "flow",
 "map": {
  "c": "Acute dyspnea and hypoxemia",
  "b": [
   {
    "t": "The two words",
    "l": [
     "Hypoxemia: PaO2 below normal, normal 90 to 110 mm Hg",
     "Hypercapnia: PaCO2 above 45 mm Hg",
     "Dyspnea and hypoxia are frequent in hospital",
     "Cause may be respiratory, cardiac, or outside the chest"
    ]
   },
   {
    "t": "Where the cause can be",
    "l": [
     "Airways, alveoli, vessels",
     "Musculoskeletal and cardiac",
     "The three As: anxiety, acidosis, anemia"
    ]
   },
   {
    "t": "The alveolar gas equation",
    "l": [
     "PAO2 = FiO2 x (760 minus 47) minus PaCO2 divided by 0.8",
     "A-a gradient = PAO2 minus PaO2",
     "Expected: age/4 + 4 + 7 per 10% rise of FiO2 above 21%"
    ]
   },
   {
    "t": "What the gradient tells you",
    "l": [
     "High in V/Q mismatch, diffusion limitation, shunt",
     "Normal in hypoventilation and low FiO2",
     "P/F ratio normal 400 to 500",
     "P/F alone cannot separate hypoventilation from shunt"
    ]
   },
   {
    "t": "At the bedside",
    "l": [
     "Airway patent, then hypoxic or not",
     "PCO2 low: pneumonia, ARDS, embolism, edema, pneumothorax",
     "Normal or high: A-a gradient decides",
     "Breathing hard: asthma, COPD, embolism",
     "Not breathing hard: primary hypoventilation"
    ]
   },
   {
    "t": "Examination, x-ray, saturation",
    "l": [
     "Splits pulmonary from extrapulmonary",
     "Blood gases, troponin, D-dimer, CBC",
     "ECG, echocardiogram, CT scan"
    ]
   },
   {
    "t": "Ultrasound at the bedside",
    "l": [
     "Lung sliding present: no pneumothorax",
     "Absent sliding: B line, lung pulse, lung point",
     "A lines plus right heart strain: embolism",
     "the table separates ARDS from cardiogenic edema"
    ]
   },
   {
    "t": "Type I failure",
    "l": [
     "PaO2 below 60 mm Hg",
     "Normal gradient: hypoventilation or low FiO2",
     "High gradient: V/Q mismatch, diffusion, shunt"
    ]
   },
   {
    "t": "Types II, III, IV",
    "l": [
     "Type II: PaCO2 above 50 mm Hg, acute, acute on chronic, chronic",
     "Type III: perioperative, atelectasis from a fall in FRC",
     "Type IV: any shock"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "One chapter, four questions",
   "p": ["Why is this patient short of breath and hypoxic, what type of respiratory failure is it, what is the mechanism, and what do you do at the bedside. The chapter answers them with two equations, three figures, one table and one ultrasound examination."]
  },
  {
   "h": "The two definitions, and the numbers that go with them",
   "flow": [
    "Hypoxemia is arterial oxygen tension PaO2 below normal value, and normal PaO2 is 90 to 110 mm Hg",
    "Hypercapnia is arterial CO2 tension PaCO2 above 45 mm Hg",
    "Dyspnea and hypoxia are frequent in hospitalized patients, and the cause may be respiratory, cardiac, or outside the cardiopulmonary system",
    "Physical examination, chest x-ray and oxygen saturation are what separates a pulmonary from an extrapulmonary cause"
   ],
   "stats": [
    {
     "n": "90 to 110 mm Hg",
     "l": "normal PaO2"
    },
    {
     "n": "45 mm Hg",
     "l": "the PaCO2 that defines hypercapnia"
    },
    {
     "n": "3 As",
     "l": "anxiety, acidosis, anemia"
    }
   ]
  },
  {
   "h": "the figure, the causes sorted into their groups",
   "groups": [
    {
     "t": "Airways",
     "chips": [
      "Anaphylaxis",
      "Angioedema",
      "Mucus plugging",
      "Airway stenosis",
      "Bronchoconstriction in COPD and asthma"
     ]
    },
    {
     "t": "Alveoli that fill",
     "chips": [
      "Blood: diffuse alveolar hemorrhage",
      "Pus: pneumonia",
      "Water: edema"
     ]
    },
    {
     "t": "Alveoli that collapse",
     "chips": [
      "Atelectasis",
      "Pleural process: blood, pus, water, air"
     ]
    },
    {
     "t": "Vessels and chest wall",
     "chips": [
      "Pulmonary embolism",
      "Diaphragm dysfunction",
      "Abdominal pressure"
     ]
    },
    {
     "t": "Cardiac",
     "chips": [
      "Myocardial infarction",
      "Arrhythmias",
      "Valvular disease",
      "Pericardial disease"
     ]
    },
    {
     "t": "The three As",
     "chips": [
      "Anxiety",
      "Acidosis, metabolic and respiratory",
      "Anemia"
     ]
    }
   ]
  },
  {
   "h": "The two equations, worked in order",
   "flow": [
    "Take PaO2 from the arterial blood gases",
    "Alveolar oxygen: PAO2 equals FiO2 multiplied by atmospheric pressure minus water vapour pressure, minus PaCO2 divided by R",
    "Subtract PaO2 from PAO2 and you have the A-a gradient",
    "Compare it with the expected gradient for that age and that FiO2",
    "A high gradient means V/Q mismatch, diffusion limitation or shunt; a normal gradient means hypoventilation or low inspired oxygen",
    "Divide PaO2 by FiO2 and you have the P/F ratio, but it cannot tell hypoventilation from V/Q mismatch and shunt"
   ],
   "stats": [
    {
     "n": "760 mm Hg",
     "l": "atmospheric pressure"
    },
    {
     "n": "47 mm Hg",
     "l": "water vapour pressure"
    },
    {
     "n": "0.8",
     "l": "the respiratory quotient R"
    },
    {
     "n": "400 to 500",
     "l": "a normal P/F ratio"
    }
   ]
  },
  {
   "h": "the figure, respiratory distress in five questions",
   "flow": [
    "Is the airway patent? No: secure the airway",
    "Is the patient hypoxic? No: think shock, acidosis, pulmonary embolism, bronchospasm",
    "Hypoxic, with a low PCO2: pneumonia, ARDS, pulmonary embolism, pulmonary edema, pneumothorax",
    "Normal or high PCO2, and the A-a gradient is increased: fatigue from hypoxia, acute on chronic respiratory failure",
    "Gradient normal, breathing hard: asthma, COPD, pulmonary embolism",
    "Gradient normal, not breathing hard: primary hypoventilation from medication, CNS injury, neuromuscular disease, toxins"
   ]
  },
  {
   "h": "the figure, what each bedside pattern points to",
   "groups": [
    {
     "t": "Bilateral diffuse crackles, diffuse alveolar opacities, low saturation",
     "chips": [
       "No sign of hypovolemia: non-cardiogenic pulmonary edema",
       "Sign of hypovolemia present: cardiogenic pulmonary edema",
       "ECG, BNP, troponin, echocardiography"
      ]
    },
    {
     "t": "Bilateral diffuse crackles, interstitial opacities",
     "chips": [
      "Interstitial lung disease",
      "CT chest"
     ]
    },
    {
     "t": "Unilateral focal crackles, focal opacity",
     "chips": [
      "Pneumonia",
      "Sputum and blood cultures"
     ]
    },
    {
     "t": "Bilateral diminished air entry, wheeze, normal x-ray",
     "chips": [
      "Asthma or COPD",
      "Sputum culture and blood gases"
     ]
    },
    {
     "t": "Unilateral diminished air entry",
     "chips": [
      "With an effusion: pleural effusion, thoracocentesis",
      "With a pneumothorax: pneumothorax"
     ]
    },
    {
     "t": "Normal examination, normal x-ray",
     "chips": [
      "Pulmonary embolism",
      "Metabolic acidosis",
      "Sepsis",
      "Anemia",
      "Ultrasound for DVT, D-dimer, CT angiography"
     ]
    }
   ],
   "callouts": [
    {
     "t": "The trap in a normal chest",
     "d": "A normal lung examination with a normal x-ray and a normal or low saturation does not exclude disease. It raises pulmonary embolism, metabolic acidosis, sepsis and anemia, and it sends the patient on to ultrasound, D-dimer and CT angiography."
    }
   ]
  },
  {
   "h": "the figure and the table, ultrasound at the bedside",
   "flow": [
    "Three examinations: lung, cardiac and vascular, with the probe in the same sitting",
    "Lung sliding present means no pneumothorax",
    "Bilateral A lines in the upper lung field send you to right heart dysfunction or acute DVT, which means pulmonary embolism",
    "Right side normal with no DVT: unilateral B lines or consolidation mean pneumonia, absent B lines mean COPD, bronchospasm, anemia or sepsis",
    "Absent lung sliding with a B line present: no pneumothorax",
    "Absent lung sliding and no B line: a lung pulse means atelectasis, a lung point confirms pneumothorax, neither means a suspected pneumothorax",
    "A shred sign or dynamic air bronchogram means pneumonia; a hypoechoic shadow floating in a large effusion means compressive collapse",
    "A clear anechoic black area is a simple effusion, a septated hypoechoic area is a complex one"
   ],
   "groups": [
    {
     "t": "Cardiogenic ALI",
     "chips": [
      "Systolic and or diastolic dysfunction",
      "Normal lung sliding",
      "Normal pleural line",
      "Homogenous distribution",
      "No consolidation",
      "Lung pulse absent",
      "Pleural effusion common"
     ]
    },
    {
     "t": "ARDS",
     "chips": [
      "Usually normal left ventricular function",
      "Sliding reduced or absent",
      "Pleural line irregular, thickened, coarse",
      "Spared areas",
      "Dependent consolidation",
      "Lung pulse present where sliding is reduced",
      "Effusion less common"
     ]
    }
   ]
  },
  {
   "h": "The four types of respiratory failure",
   "flow": [
    "Type I: PaO2 below 60 mm Hg, with a normal or a high A-a gradient",
    "Normal gradient: hypoventilation with a high PaCO2, or low inspired oxygen with a normal PaCO2",
    "High gradient: V/Q mismatch, diffusion impairment, shunt",
    "Type II: PaCO2 above 50 mm Hg, classified by pH and bicarbonate",
    "Acute: low pH, normal bicarbonate; acute on chronic: low pH, high bicarbonate; chronic: normal pH, high bicarbonate",
    "Type III: perioperative, atelectasis from a fall in functional residual capacity",
    "Type IV: any shock, through decreased perfusion to the respiratory muscle"
   ],
   "stats": [
    {
     "n": "60 mm Hg",
     "l": "the PaO2 that defines type I"
    },
    {
     "n": "50 mm Hg",
     "l": "the PaCO2 that defines type II"
    },
    {
     "n": "FRC",
     "l": "the functional residual capacity whose fall causes type III"
    }
   ]
  }
 ]
},

11: {
 "style": "flow",
 "map": {
  "c": "Acute respiratory failure management",
  "b": [
   {
    "t": "Two questions first",
    "l": [
     "Does he need immediate intubation? Yes: intubate",
     "No: is he at risk of type II hypercapnic failure?"
    ]
   },
   {
    "t": "At risk of type II",
    "l": [
     "Target SpO2 90 to 92%",
     "88% or more on room air: monitor",
     "Below 88%: low FiO2, Venturi 28% or nasal 1 to 2 L, gases after 30 minutes",
     "pH 7.3 or more: continue oxygen",
     "pH below 7.30 with PaCO2 above 45: start NIV"
    ]
   },
   {
    "t": "Not at risk of type II",
    "l": [
     "Target SpO2 92 to 96%",
     "92% or more on room air: monitor",
     "Below 92%: nasal cannulae or simple face mask, gases after 30 minutes",
     "Still below 92% on 10 litres or more: HFNO or NIV",
     "Any deterioration: intubate"
    ]
   },
   {
    "t": "When to intubate",
    "l": [
     "Cardiac or respiratory arrest",
     "Fatigue, impending arrest",
     "Acute respiratory acidosis",
     "Refractory hypoxemia",
     "Cannot protect the airway",
     "Shock with excessive work",
     "Cannot clear secretions",
     "New neuromuscular disease"
    ]
   },
   {
    "t": "Who is at risk of CO2 retention",
    "l": [
     "Moderate to severe COPD",
     "Severe chest wall or spine disease",
     "Severe obesity",
     "Cystic fibrosis",
     "Bronchiectasis"
    ]
   },
   {
    "t": "Oxygen: help, no help, harm",
    "l": [
     "Benefit from 100%: pneumothorax, carbon monoxide, sickle cell",
     "No benefit: metabolic and renal disorder, severe anemia, minor embolism",
     "Harm: non-hypoxemic patient, coronary syndrome, stroke, bleomycin, the fetus"
    ]
   },
   {
    "t": "Choosing the modality",
    "l": [
     "Acute hypoxemic: HFNO over conventional oxygen and over NIV",
     "Postoperative low risk: conventional or HFNO",
     "Postoperative high risk: NIV or HFNO",
     "Post extubation low risk: HFNO over conventional",
     "Post extubation high risk: NIV or HFNO",
     "Hypercapnic: a trial of NIV before HFNO"
    ]
   },
   {
    "t": "HFNO and the ROX index",
    "l": [
     "SpO2 below 94% on 10 litres or more: HFNO",
     "Start at 60 L/min, FiO2 for SpO2 90 to 97%",
     "ROX at 2, 6 and 12 hours",
     "4.88 or more: success",
     "Below 2.85, 3.47, 3.85: intubate",
     "Borderline: more support, recheck after 30 minutes"
    ]
   },
   {
    "t": "Weaning and NIV",
    "l": [
     "HFNO: FiO2 down first, then 5 L/min every 2 hours",
     "Below 30 L/min and FiO2 0.3: Venturi mask",
     "NIV for COPD exacerbation, cardiogenic edema, postoperative, chest trauma",
     "PS 7 to 10 with PEEP 5 to 8 for acidosis",
     "CPAP or PEEP 5 to 8 for hypoxemia"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "One ladder, from oxygen to the tube",
   "p": [
    "This chapter is a single ladder. The patient either needs immediate intubation or he does not; if he does not, the question is whether he retains carbon dioxide, and that single answer sets the target saturation, the first device, the blood gas timing and the moment non-invasive ventilation starts. Everything after that is high flow nasal oxygen, its ROX index, its weaning, and non-invasive ventilation with its indications and its limits."
   ]
  },
  {
   "h": "the figure, the two pathways",
   "flow": [
    "Does the patient need immediate intubation? Yes: intubate",
    "No: is he at risk of type II hypercapnic respiratory failure?",
    "At risk: target SpO2 90 to 92%. Below 88% on room air, start low FiO2 such as Venturi 28% or nasal 1 to 2 litres per minute and take blood gases after 30 minutes",
    "pH 7.3 or more: continue oxygen therapy. pH below 7.30 with PaCO2 above 45 mm Hg: start non-invasive ventilation",
    "Not at risk: target SpO2 92 to 96%. Below 92% on room air, start nasal cannulae or a simple face mask and take blood gases after 30 minutes",
    "Still below 92% on a face mask at 10 litres or more, or respiratory distress: high flow nasal cannula or non-invasive ventilation",
    "In either pathway, any sign of deterioration means intubate"
   ],
   "stats": [
    {
     "n": "90 to 92%",
     "l": "the target when type II failure is a risk"
    },
    {
     "n": "92 to 96%",
     "l": "the target when it is not"
    },
    {
     "n": "30 minutes",
     "l": "when the blood gas is repeated"
    }
   ]
  },
  {
   "h": "The eight indications for intubation, and the five patients who retain CO2",
   "groups": [
    {
     "t": "Intubate",
     "chips": [
      "Cardiac or respiratory arrest",
      "Tachypnea or bradypnea with fatigue or impending arrest",
      "Acute respiratory acidosis",
      "Refractory hypoxemia",
      "Cannot protect the airway with depressed consciousness",
      "Shock with excessive respiratory work",
      "Cannot clear secretions with impaired gas exchange",
      "Newly diagnosed neuromuscular disease"
     ]
    },
    {
     "t": "At risk of hypercapnic failure",
     "chips": [
      "Moderate to severe COPD",
      "Severe chest wall or spine disease, kyphoscoliosis",
      "Severe obesity",
      "Cystic fibrosis",
      "Bronchiectasis"
     ]
    }
   ]
  },
  {
   "h": "the table, oxygen in the critically ill",
   "groups": [
    {
     "t": "May benefit from SpO2 100%",
     "chips": [
      "Pneumothorax",
      "Carbon monoxide poisoning",
      "Sickle cell disease"
     ]
    },
    {
     "t": "May not get benefit",
     "chips": [
      "Metabolic and renal disorder: tachypnea may be acidosis",
      "Severe anemia: most do not need oxygen",
      "Minor pulmonary embolism: not hypoxemic"
     ]
    },
    {
     "t": "May be harmed",
     "chips": [
      "Non-hypoxemic patient",
      "Acute coronary syndrome",
      "Acute stroke",
      "Bleomycin poisoning",
      "The fetus when the mother is not hypoxemic"
     ]
    }
   ],
   "callouts": [
    {
     "t": "Oxygen is a drug with a ceiling",
     "d": "A saturation of 100% is a target in three situations only. In the non-hypoxemic patient it can do harm, and in a CO2 retainer the target is 90 to 92%, not higher."
    }
   ]
  },
  {
   "h": "the table, which device for which patient",
   "flow": [
    "Acute hypoxemic respiratory failure: high flow nasal oxygen over conventional oxygen therapy, and over non-invasive ventilation",
    "Postoperative patient at low risk: conventional oxygen therapy or high flow nasal oxygen",
    "Postoperative patient at high risk: non-invasive ventilation or high flow nasal oxygen",
    "Post extubation in a non-surgical patient at low risk: high flow nasal oxygen over conventional oxygen",
    "Post extubation in a non-surgical patient at high risk: non-invasive ventilation or high flow nasal oxygen",
    "Acute hypercapnic respiratory failure: a trial of non-invasive ventilation before high flow nasal oxygen"
   ]
  },
  {
   "h": "High flow nasal oxygen, the ROX index and the weaning ladder",
   "flow": [
    "SpO2 below 94% on a face mask at 10 litres or more, or respiratory distress, and no criteria for intubation: start high flow",
    "Start at 60 litres per minute, adjust FiO2 to keep SpO2 90 to 97%, then read the ROX index at 2, 6 and 12 hours",
    "ROX index is SpO2 divided by FiO2, divided by the respiratory rate",
    "4.88 or more at 2, 6 and 12 hours: success, less likely to be intubated",
    "Below 2.85 at 2 hours, 3.47 at 6 hours, 3.85 at 12 hours: failure, intubate",
    "Between those bands: increase support, flow and or FiO2, and recheck the change in ROX after 30 minutes; 0.5 or more continues, below 0.5 considers intubation",
    "Weaning: decrease FiO2 first to keep SpO2 90 to 97%; below 40% decrease the flow by 5 litres per minute every 2 hours",
    "Flow below 30 litres per minute with FiO2 0.3 or less: stop high flow and switch to a Venturi mask at 10 litres"
   ],
   "stats": [
    {
     "n": "60 L/min",
     "l": "where high flow starts"
    },
    {
     "n": "40 to 60 L/min",
     "l": "the flow while adjusting"
    },
    {
     "n": "4.88",
     "l": "the ROX index that means success"
    },
    {
     "n": "5 L/min every 2 h",
     "l": "the weaning step"
    }
   ]
  },
  {
   "h": "Non-invasive ventilation, the table and its settings",
   "groups": [
    {
     "t": "Indicated",
     "chips": [
      "COPD exacerbation: pH below 7.35, PaCO2 above 45 mm Hg",
      "Cardiogenic pulmonary edema",
      "Acute failure in the immunocompromised",
      "Acute failure postoperatively",
      "Acute failure after chest trauma",
      "Prevent post-extubation failure in a high-risk patient"
     ]
    },
    {
     "t": "Not recommended",
     "chips": [
      "COPD with hypercapnia who is not acidotic",
      "Acute failure due to asthma",
      "De novo acute failure, for example pneumonia",
      "Preventing post-extubation failure in a non-high-risk patient",
      "Treating failure that develops post extubation"
     ]
    },
    {
     "t": "Contraindicated",
     "chips": [
      "Apnea",
      "Unable to cooperate",
      "Acute stroke",
      "Need for airway protection: coma, seizure, vomiting",
      "Acute circulatory failure",
      "Copious secretions",
      "Recent facial, esophageal or gastric surgery"
     ]
    }
   ],
   "flow": [
    "Respiratory acidosis: pressure support 7 to 10 cm H2O with PEEP 5 to 8 cm H2O",
    "Hypoxemia: CPAP or PEEP 5 to 8 cm H2O",
    "Optimal is the lowest pressure and lowest FiO2 that give SaO2 90% or PaO2 60 mm Hg without deterioration",
    "Face mask: PS 7 to 10 with PEEP 5 to 8, or CPAP with PEEP 5 to 8; helmet: PS 10 to 12 with PEEP 10 to 12, or CPAP with PEEP 10 to 12",
    "Failure predicts itself: SpO2/FiO2 below 120, PaO2/FiO2 below 150 to 200, exhaled tidal volume 9.5 mL per kg or more, HACOR 5 or more, all after 1 hour or worsening",
    "Failed or contraindicated: intubate"
   ],
   "stats": [
    {
     "n": "7 to 10",
     "l": "pressure support in acidosis, cm H2O"
    },
    {
     "n": "5 to 8",
     "l": "PEEP, cm H2O"
    },
    {
     "n": "HACOR 5",
     "l": "the score after 1 hour that predicts failure"
    },
    {
     "n": "9.5 mL/kg",
     "l": "the exhaled tidal volume that predicts failure"
    }
   ]
  }
 ]
},
12: {
  style: "flow",
  map: { c: "Invasive mechanical ventilation", b: [
    { t: "Blowing air down a straw", l: ["Air flows down the pressure gradient and fills the balloon", "Every number below comes from the table"] },
    { t: "Pressures", l: ["Peak: total pressure to push the gas in, high with high resistance", "Plateau: end of inspiration, no flow, reflects alveolar pressure, high with low compliance", "PEEP: applied at the end of each breath, adjusted for best oxygenation", "Driving pressure: plateau minus PEEP, target below 15 cm H2O", "Mean airway pressure: the average pressure in the airway"] },
    { t: "Volumes and flows", l: ["Tidal volume 4 to 8 mL/kg predicted body weight", "Dead space 2 mL/kg", "Minute volume: tidal volume times rate", "Alveolar ventilation: rate times tidal volume minus dead space", "Flow: volume over time"] },
    { t: "Resistance and compliance", l: ["Resistance: peak minus plateau divided by flow, normal below 5", "Dynamic compliance: tidal volume divided by peak minus PEEP, 30 to 40", "Static compliance: tidal volume divided by plateau minus PEEP, 50 to 100"] },
    { t: "Time constant", l: ["Resistance times compliance, normal 0.5 to 0.7 seconds", "One time constant: 63% of the change done", "Two: 86.5%", "Three: 95%", "Expiratory time of at least three time constants avoids autoPEEP"] },
    { t: "Three phases of a breath", l: ["Trigger: how inspiration starts", "Limit: when gas stops being pushed in", "Cycle: how inspiration ends"] },
    { t: "Trigger and cycle", l: ["Time trigger: the machine decides, machine trigger", "Pressure trigger, flow trigger, neural trigger from an esophageal electrode", "Flow cycled only in pressure support, default 25% of peak flow, adjustable by expiratory trigger sensitivity"] },
    { t: "Breath types", l: ["Controlled: machine or time triggered and cycled", "Assisted: patient triggered, machine or time cycled", "Spontaneous: patient triggered and flow cycled"] },
    { t: "The five modes", l: ["Volume controlled: volume guaranteed, watch peak and plateau", "Pressure controlled: pressure guaranteed, watch the tidal volume", "Pressure support: spontaneous, flow cycled", "SIMV volume plus support", "SIMV pressure plus support"] },
    { t: "APRV", l: ["CPAP with pressure high and pressure low", "T high 3 to 8 seconds, T low 0.2 to 0.8 restrictive, 0.8 to 1.5 obstructive", "Frequency: 60 divided by T high plus T low", "Oxygenation: pressure high up, T high up, T low down, FiO2 up", "CO2: T high down, driving pressure up", "Weaning: stretch and drop to CPAP of 15"] }
  ] },
  blocks: [
   {
    "h": "A balloon on the end of a straw",
    "p": [
     "Ventilation here is one physical idea repeated. Gas moves because a pressure gradient pushes it down the tube, and the balloon at the end fills to whatever pressure is left in it. Every number in the chapter comes from the table, so the chapter can be read as that table explained.",
     "Everything else follows. Which pressure you watch depends on whether the problem is resistance or compliance, which volume you set depends on predicted body weight, and how long you leave for expiration depends on the time constant."
    ]
   },
   {
    "h": "Five pressures, and what each one tells you",
    "li": [
     "Peak pressure is the total pressure that pushes the gas in, and it rises when resistance rises",
     "Plateau is read at the end of inspiration with no flow, so it reflects alveolar pressure, and it rises when compliance falls",
     "PEEP is applied at the end of every breath and adjusted for the best oxygenation",
     "Driving pressure is plateau minus PEEP, and the target is below 15 cm H2O",
     "Mean airway pressure is the average pressure in the airway over the cycle"
    ],
    "callouts": [
     {
      "t": "Which pressure to read",
      "d": "A high peak with a normal plateau is a resistance problem. A high plateau is a compliance problem."
     }
    ]
   },
   {
    "h": "Volumes and flows",
    "stats": [
     {
      "n": "4 to 8 mL/kg",
      "l": "tidal volume, of predicted body weight"
     },
     {
      "n": "2 mL/kg",
      "l": "dead space"
     },
     {
      "n": "tidal volume x rate",
      "l": "minute volume"
     },
     {
      "n": "rate x (tidal volume - dead space)",
      "l": "alveolar ventilation"
     }
    ],
    "p": [
     "Flow is volume over time. Minute volume is what the machine delivers; alveolar ventilation is what reaches the alveoli after the dead space is subtracted, and it is the one that clears carbon dioxide."
    ]
   },
   {
    "h": "Resistance and the two compliances",
    "stats": [
     {
      "n": "below 5",
      "l": "resistance, peak minus plateau divided by flow"
     },
     {
      "n": "30 to 40",
      "l": "dynamic compliance, tidal volume over peak minus PEEP"
     },
     {
      "n": "50 to 100",
      "l": "static compliance, tidal volume over plateau minus PEEP"
     }
    ],
    "p": [
     "The two compliances differ only in which pressure is subtracted. Dynamic compliance uses the peak, so it carries the resistance inside it; static compliance uses the plateau, so it describes the lung alone."
    ]
   },
   {
    "h": "The time constant sets expiratory time",
    "p": [
     "Resistance multiplied by compliance gives the time constant, normally 0.5 to 0.7 seconds. It says how fast the lung empties, and the fraction emptied is the same at every time constant."
    ],
    "flow": [
     "One time constant: 63% of the change is done",
     "Two time constants: 86.5%",
     "Three time constants: 95%",
     "An expiratory time of at least three time constants avoids autoPEEP"
    ]
   },
   {
    "h": "Trigger, limit, cycle",
    "groups": [
     {
      "t": "How inspiration starts",
      "chips": [
       "Time trigger, the machine decides",
       "Pressure trigger",
       "Flow trigger",
       "Neural trigger from an esophageal electrode"
      ]
     },
     {
      "t": "Breath types",
      "chips": [
       "Controlled: machine or time triggered and cycled",
       "Assisted: patient triggered, machine or time cycled",
       "Spontaneous: patient triggered and flow cycled"
      ]
     }
    ],
    "p": [
     "Flow cycling belongs to pressure support. It defaults to 25% of peak flow and is adjusted with the expiratory trigger sensitivity."
    ]
   },
   {
    "h": "The five modes, and what to watch in each",
    "li": [
     "Volume controlled: the volume is guaranteed, so watch peak and plateau",
     "Pressure controlled: the pressure is guaranteed, so watch the tidal volume",
     "Pressure support: spontaneous and flow cycled",
     "SIMV volume plus support",
     "SIMV pressure plus support"
    ],
    "callouts": [
     {
      "t": "The rule that covers all five",
      "d": "Whatever the mode guarantees is what you stop watching, and whatever it leaves open is what you watch."
     }
    ]
   },
   {
    "h": "APRV",
    "stats": [
     {
      "n": "3 to 8 seconds",
      "l": "T high"
     },
     {
      "n": "0.2 to 0.8 seconds",
      "l": "T low in restrictive disease"
     },
     {
      "n": "0.8 to 1.5 seconds",
      "l": "T low in obstructive disease"
     },
     {
      "n": "60 / (T high + T low)",
      "l": "frequency"
     }
    ],
    "flow": [
     "Oxygenation: pressure high up, T high up, T low down, FiO2 up",
     "Carbon dioxide: T high down, driving pressure up",
     "Weaning: stretch and drop to CPAP of 15"
    ]
   }
  ]
},
13: {
  style: "flow",
  map: { c: "Acute Respiratory Distress Syndrome", b: [
    { t: "The definition, in four rows", l: ["Timing: within one week of a known clinical insult", "Imaging: bilateral opacities not explained by effusions, lobar or lung collapse, or nodules", "Origin of edema: not cardiac failure or fluid overload, echocardiography to exclude it", "Hypoxemia: the PaO2/FiO2 ratio on PEEP of 5 or more"] },
    { t: "Three grades", l: ["Mild 201 to 300, NIV or CPAP PEEP 5 or more, or HFNO above 30 L/min", "Moderate 101 to 200 with PEEP 5 or more", "Severe 100 or less with PEEP 5 or more", "SpO2/FiO2 315 or less with SpO2 97% or less"] },
    { t: "Two halves of management", l: ["Ventilatory and non-ventilatory", "The guideline is the figure", "No mode has a survival benefit; the goal matters, not the mode"] },
    { t: "Body weight first", l: ["Ideal: male 50 + 0.91 [height - 152.4], female 45.5 + 0.91 [height - 152.4]", "Predicted: male height - 100, female height - 105", "Tidal volume 6 mL/kg of that weight, never the actual weight"] },
    { t: "Initial settings", l: ["Assist control", "Tidal volume 6 mL/kg", "Rate 20 to 30", "Inspiratory time 0.8 to 1.2 seconds", "PEEP 8", "FiO2 as needed"] },
    { t: "Targets", l: ["PaO2 55 to 80 mm Hg, SpO2 88 to 95%", "Plateau 30 cmH2O or less", "pH 7.3 to 7.45"] },
    { t: "Three PEEP approaches", l: ["Highest compliance: start 5, up in 2 cmH2O steps", "PEEP/FiO2 table: 0.3 to 5, 0.5 to 8 to 10, 0.7 to 10 to 14, 1.0 to 18 to 24", "Stress index: 1 linear, below 1 raise PEEP, above 1 lower it"] },
    { t: "Plateau and pH rules", l: ["Plateau above 30: tidal volume down 1 mL/kg to 5, then 4", "Plateau below 25 with volume under 6: up 1 mL/kg", "Breath stacking or severe dyspnea: 7 or 8 mL/kg if plateau 30 or less", "pH 7.15 to 7.3: rate up, maximum 35", "pH below 7.15: rate up and volume up, plateau goal may be exceeded"] },
    { t: "Rescue by P/F", l: ["Below 200: high PEEP test above 12", "Below 150: prone at least 16 hours per the figure plus a neuromuscular blocker (text: at least 12 consecutive hours)", "Below 80: veno-venous ECMO", "High PEEP only if oxygenation improves, hemodynamics stable, compliance holds, plateau below 30"] },
    { t: "Prone position", l: ["Indicated at P/F below 150 on PEEP 5 or more", "Start within 24 to 48 hours, at least 12 consecutive hours", "Stop when P/F 150 or more with PEEP 10 or less and FiO2 0.6 or less, in supine 4 hours after the session", "Absolute: spinal instability, unmonitored high intracranial pressure", "Relative: open abdomen, unstable fractures, pregnancy, shock, airway and access dependency"] },
    { t: "Drugs and fluids", l: ["Cisatracurium or atracurium, early, P/F below 150", "Methylprednisolone 80 mg bolus, then 1 mg/kg/day to day 14, taper to day 28", "COVID: dexamethasone 6 mg for 10 days", "Conservative fluids with or without furosemide, avoid hypovolemia"] },
    { t: "ECMO", l: ["EOLIA: P/F below 80 for 3 to 6 hours optimized", "Or pH below 7.25 with PaCO2 above 60 for 6 hours at rate 35", "No if ventilated over 7 days, CNS catastrophe, multiple organ failure, age over 70"] }
  ] },
  blocks: [
   {
    "h": "Four rows make the diagnosis",
    "flow": [
     "Timing: within one week of a known clinical insult",
     "Imaging: bilateral opacities not explained by pleural effusion or lung collapse",
     "Origin of the edema: not cardiac failure or fluid overload, echocardiography to exclude it",
     "Hypoxemia: the PaO2/FiO2 ratio measured on PEEP of 5 or more"
    ]
   },
   {
    "h": "Three grades, all on PEEP of 5 or more",
    "stats": [
     {
      "n": "201 to 300",
      "l": "mild, on NIV or CPAP PEEP 5 or more, or high flow above 30 L/min"
     },
     {
      "n": "101 to 200",
      "l": "moderate"
     },
     {
      "n": "100 or less",
      "l": "severe"
     },
     {
      "n": "315 or less",
      "l": "SpO2/FiO2 when SpO2 is 97% or less"
     }
    ],
    "p": [
     "The ratio is the whole grade. Nothing else in the definition changes between mild and severe, so a patient can move grade in a shift without any new imaging."
    ]
   },
   {
    "h": "Weight first, then the settings",
    "p": [
     "Start in assist control with those settings and adjust FiO2 as needed."
    ],
    "stats": [
     {
      "n": "6 mL/kg",
      "l": "tidal volume of that calculated weight"
     },
     {
      "n": "20 to 30",
      "l": "rate"
     },
     {
      "n": "0.8 to 1.2 s",
      "l": "inspiratory time"
     },
     {
      "n": "PEEP 8",
      "l": "starting PEEP"
     },
     {
      "n": "55 to 80 mm Hg",
      "l": "PaO2 target, SpO2 88 to 95%"
     },
     {
      "n": "30 or less",
      "l": "plateau target, pH 7.3 to 7.45"
     }
    ]
   },
   {
    "h": "Three ways to set PEEP",
    "li": [
     "Highest compliance: start at 5 and go up in steps of 2 cm H2O",
     "The PEEP/FiO2 table: 0.3 with 5, 0.5 with 8 to 10, 0.7 with 10 to 14, 1.0 with 18 to 24",
     "The stress index: 1 is linear, below 1 raise PEEP, above 1 lower it"
    ]
   },
   {
    "h": "When the plateau or the pH does not allow it",
    "flow": [
     "Plateau above 30: tidal volume down 1 mL/kg to 5, then to 4",
     "Plateau below 25 with a volume under 6: tidal volume up 1 mL/kg",
     "Breath stacking or severe dyspnea: 7 or 8 mL/kg if the plateau stays 30 or less",
     "pH 7.15 to 7.3: rate up, to a maximum of 35",
     "pH below 7.15: rate up and volume up, and the plateau goal may be exceeded"
    ]
   },
   {
    "h": "Rescue, by the PaO2/FiO2 ratio",
    "flow": [
     "Below 200: a high PEEP trial above 12",
     "Below 150: prone for at least 16 hours per the figure plus a neuromuscular blocker (text: at least 12 consecutive hours)",
     "Below 80: veno-venous ECMO"
    ],
    "callouts": [
     {
      "t": "Before you keep the PEEP high",
      "d": "Only if oxygenation improves, the hemodynamics stay stable, compliance holds and the plateau stays below 30."
     }
    ]
   },
   {
    "h": "Prone position",
    "li": [
     "Indicated at a ratio below 150 on PEEP of 5 or more",
     "Start within 24 to 48 hours, and keep at least 12 consecutive hours",
     "Stop when the ratio is 150 or more with PEEP 10 or less and FiO2 0.6 or less, in supine 4 hours after the session",
     "Absolute contraindications: spinal instability and unmonitored high intracranial pressure",
     "Relative: open abdomen, unstable fractures, pregnancy, shock, airway and access dependency"
    ]
   },
   {
    "h": "Drugs, fluids and ECMO",
    "li": [
     "Cisatracurium or atracurium early when the ratio is below 150",
     "Methylprednisolone 80 mg bolus, then 1 mg/kg per day to day 14, tapered to day 28",
     "In COVID, dexamethasone 6 mg for 10 days",
     "Conservative fluids with or without furosemide, without letting the patient become hypovolemic"
    ],
    "callouts": [
     {
      "t": "ECMO, the EOLIA rule",
      "d": "A ratio below 80 for 3 to 6 hours after optimization, or a pH below 7.25 with PaCO2 above 60 for 6 hours at a rate of 35. Not offered after 7 days of ventilation, with a CNS catastrophe, with multiple organ failure, or above 70 years."
     }
    ]
   }
  ]
},
14: {
  style: "flow",
  map: { c: "COPD management", b: [
    { t: "What an exacerbation is", l: ["An acute change in one or more cardinal symptoms", "Cough more frequent and more severe", "Sputum more in volume or different in character", "Dyspnea worse"] },
    { t: "Tests", l: ["Continuous pulse oximetry", "Arterial blood gas in every severe exacerbation", "Portable chest radiograph: pneumonia, heart failure, pneumothorax", "Full blood count, electrolytes with bicarbonate, BUN, creatinine", "Troponin, BNP or NT-proBNP if the diagnosis is uncertain", "ECG: arrhythmia, ischemia, cor pulmonale"] },
    { t: "ICU admission", l: ["High-risk comorbidity: pneumonia, arrhythmia, heart failure, diabetes, renal or liver failure", "Hemodynamic instability", "Frequent nebulizers or monitoring"] },
    { t: "Oxygen", l: ["Target saturation 88 to 92% or PaO2 60 to 70 mm Hg", "Venturi mask for titrating FiO2", "A high FiO2 is not needed", "Not corrected on 4 L or 35%: think embolism, ARDS, edema, severe pneumonia", "Adequate oxygenation even if the CO2 rises"] },
    { t: "Drugs", l: ["Albuterol 2.5 mg in 3 mL or 4 to 8 inhalations", "Ipratropium 500 micrograms or 4 to 8 inhalations every four hours", "Methylprednisolone 60 to 125 mg IV every 6 to 12 hours", "Steroids 5 to 14 days, stopped not tapered if recovered", "No benefit: N-acetylcysteine, aminophylline and theophylline, nebulized magnesium"] },
    { t: "NIV", l: ["Contraindicated: severe impaired consciousness, cannot clear secretions or protect the airway, high aspiration risk", "Bilevel when pH 7.35 or less, PaCO2 above 45, rate above 20 to 24 despite therapy", "Start 8 inspiratory and 3 expiratory, up to 15 inspiratory", "Gas after two hours: worse or pH below 7.25 means intubate"] },
    { t: "Early phase, passive", l: ["Objective: prevent dynamic hyperinflation", "Do not normalize the blood gases", "Tidal volume 6 to 8 mL/kg", "Rate 12, constant flow 60 to 90 L/min", "I:E 1:4 to 1:6", "Plateau 28 cmH2O or less", "PEEP 5 cmH2O or less", "AutoPEEP by inspiratory or expiratory hold"] },
    { t: "Late phase, active", l: ["Objective: least work of breathing, limit ineffective triggering", "Switch to pressure support", "PEEP about 80% of intrinsic PEEP", "Ineffective triggering: support down to tidal volume about 6 mL/kg", "Raise expiratory sensitivity to shorten inspiration"] },
    { t: "Weaning", l: ["Facilitative NIV: after repeated failed breathing trials", "Preventive NIV: immediately after extubation", "High flow nasal oxygen between NIV sessions", "the figure: trial, then preventive or facilitative, monitor, failure means intubate"] }
  ] },
  blocks: [
   {
    "h": "What an exacerbation is",
    "li": [
     "An acute change in one or more of the cardinal symptoms",
     "Cough more frequent and more severe",
     "Sputum larger in volume, or different in character",
     "Dyspnea worse than the patient's usual state"
    ]
   },
   {
    "h": "The tests, and what each one is for",
    "li": [
     "Continuous pulse oximetry, and an arterial blood gas in every severe exacerbation",
     "A portable chest radiograph for pneumonia, heart failure and pneumothorax",
     "Full blood count, electrolytes with bicarbonate, blood urea nitrogen and creatinine",
     "Troponin and BNP or NT-proBNP when the diagnosis is uncertain",
     "An ECG for arrhythmia, ischemia and cor pulmonale"
    ]
   },
   {
    "h": "Who needs intensive care",
    "li": [
     "A high-risk comorbidity: pneumonia, arrhythmia, heart failure, diabetes, renal or liver failure",
     "Hemodynamic instability",
     "A need for frequent nebulizers or for monitoring"
    ]
   },
   {
    "h": "Oxygen is a target, not a maximum",
    "stats": [
     {
      "n": "88 to 92%",
      "l": "target saturation"
     },
     {
      "n": "60 to 70 mm Hg",
      "l": "target PaO2"
     }
    ],
    "li": [
     "Titrate with a Venturi mask so the FiO2 is known",
     "A high FiO2 is not needed"
    ],
    "callouts": [
     {
      "t": "Not corrected on 4 litres or 35%",
      "d": "Think of embolism, ARDS, pulmonary edema or severe pneumonia before you turn the oxygen up.",
      "d2": ""
     },
     {
      "t": "The other rule",
      "d": "Oxygenation is adequate even if the carbon dioxide rises."
     }
    ]
   },
   {
    "h": "Drugs and doses",
    "stats": [
     {
      "n": "2.5 mg in 3 mL",
      "l": "albuterol, or 4 to 8 inhalations"
     },
     {
      "n": "500 micrograms",
      "l": "ipratropium, or 4 to 8 inhalations, every four hours"
     },
     {
      "n": "60 to 125 mg",
      "l": "methylprednisolone IV every 6 to 12 hours"
     },
     {
      "n": "5 to 14 days",
      "l": "steroids, stopped rather than tapered when recovered"
     }
    ],
    "callouts": [
     {
      "t": "No benefit",
      "d": "N-acetylcysteine, aminophylline and theophylline, and nebulized magnesium."
     }
    ]
   },
   {
    "h": "Non-invasive ventilation",
    "li": [
     "Contraindicated with severely impaired consciousness, inability to clear secretions or protect the airway, and a high aspiration risk",
     "Bilevel when pH is 7.35 or less, PaCO2 above 45, and rate above 20 to 24 despite therapy",
     "Start at 8 inspiratory and 3 expiratory, and go up to 15 inspiratory",
     "Blood gas after two hours: worse, or a pH below 7.25, means intubate"
    ]
   },
   {
    "h": "Two phases of ventilation, with opposite objectives",
    "groups": [
     {
      "t": "Early, passive",
      "chips": [
       "Objective: prevent dynamic hyperinflation",
       "Do not normalize the blood gases",
       "Tidal volume 6 to 8 mL/kg",
       "Rate 12",
       "Constant flow 60 to 90 L/min",
       "I:E 1:4 to 1:6",
       "Plateau 28 cmH2O or less",
       "PEEP 5 cmH2O or less",
       "AutoPEEP by inspiratory or expiratory hold"
      ]
     },
     {
      "t": "Late, active",
      "chips": [
       "Objective: least work of breathing, fewest ineffective triggers",
       "Switch to pressure support",
       "PEEP about 80% of the intrinsic PEEP",
       "Support down to a tidal volume of about 6 mL/kg",
       "Raise the expiratory sensitivity to shorten inspiration"
      ]
     }
    ]
   },
   {
    "h": "Weaning",
    "flow": [
     "Preventive non-invasive ventilation immediately after extubation",
     "Facilitative non-invasive ventilation after repeated failed breathing trials",
     "High flow nasal oxygen between sessions",
     "the figure: trial, then preventive or facilitative, then monitor, and failure means intubate"
    ]
   }
  ]
},
15: {
  style: 'flow',
  map: { c: 'Weaning from mechanical ventilation', b: [
    { t: 'The trial', l: ['Spontaneous breathing trial: are the respiratory mechanics favorable enough to liberate', 'Duration 30 to 120 min', 'By ventilator or by T-piece'] },
    { t: 'The screen', l: ['No agitation', 'SpO2 more than 88%', 'FiO2 0.5 or less', 'PEEP 8 or less', 'No or minimal vasopressor'] },
    { t: 'Pressure support method', l: ['PS 5 to 7 cmH2O + PEEP 5', 'Patient stays connected', 'Tidal volume and rate monitored'] },
    { t: 'T-piece method', l: ['Oxygen enriched gas at high flow', 'Through the horizontal arm of the T-shaped circuit'] },
    { t: 'Failure criteria', l: ['Objective: gases, rate, heart rate, blood pressure, arrhythmia', 'Subjective: mental status, agitation, diaphoresis, dyspnea, cyanosis, accessory muscles'] },
    { t: 'After failure', l: ['Back to the tolerated level or higher', 'Wait 24 hours', 'PS down by 2 cmH2O to 10', 'Repeat the trial'] },
    { t: 'Two risks before extubation', l: ['Laryngeal edema and stridor', 'Post-extubation respiratory failure'] },
    { t: 'Cough leak test', l: ['Volume control, cuff deflated, 6 breaths, lowest 3', 'Below 110 mL or below 12 to 24% means no leak', 'No leak: methylprednisolone 60 mg, extubate 4 to 6 hours later'] },
    { t: 'Stridor after extubation', l: ['Nebulized epinephrine', 'Intravenous methylprednisolone', 'CPAP or HFNO'] },
    { t: 'ABCDE', l: ['Airway and lung', 'Brain', 'Cardiac', 'Diaphragm', 'Endocrine'] }
  ] },
  blocks: [
    { h: 'The trial and the screen',
      p: ['A spontaneous breathing trial assesses whether the respiratory mechanics are favorable enough to consider liberation from ventilation. It lasts 30 to 120 minutes.'],
      groups: [
        { t: 'The screen', chips: ['No agitation', 'SpO2 more than 88%', 'FiO2 0.5 or less', 'PEEP 8 or less', 'No or minimal vasopressor'] }
      ] },
    { h: 'The two ways to run it',
      p: ['The trial can be conducted either by ventilator or by T-piece.'],
      groups: [
        { t: 'Pressure support', chips: ['PS 5 to 7 cmH2O', 'Low PEEP of 5 cmH2O', 'Patient not disconnected, so tidal volume and rate are monitored'] },
        { t: 'T-piece', chips: ['Oxygen enriched gas at a high flow rate', 'Through the horizontal arm of the T-shaped circuit'] }
      ] },
    { h: 'When the trial fails',
      groups: [
        { t: 'Objective', chips: ['PaO2 below 60 mm Hg on FiO2 0.5 or more', 'PaCO2 above 50, or up 8 from baseline', 'Rate above 35, or up 50%', 'Heart rate above 140, or up 20%', 'Systolic below 90 or above 180, or a change of 20%', 'Cardiac arrhythmia'] },
        { t: 'Subjective', chips: ['Change in mental status', 'Agitation and anxiety', 'Diaphoresis, dyspnea or cyanosis', 'Increased accessory muscle activity'] }
      ] },
    { h: 'After a failed trial', flow: [
        'Return the ventilator to the previously tolerated level, or higher if needed, until the patient is stable',
        'Wait 24 hours to repeat the trial',
        'Wean with pressure support, reducing it by 2 cmH2O',
        'Once PS is 10 cmH2O, repeat the trial until the patient can be extubated'
      ] },
    { h: 'The two risks assessed before extubation',
      groups: [
        { t: 'Laryngeal edema and stridor', chips: ['Intubation more than 6 days', 'Female gender', 'Traumatic intubation', 'Re-intubation'] },
        { t: 'Post-extubation respiratory failure', chips: ['Age above 65', 'Co-existing COPD', 'Congestive heart failure', 'Hypercapnia during the trial'] }
      ] },
    { h: 'The cough leak test', flow: [
        'Change to volume-controlled mode and deflate the cuff',
        'Measure the difference between inspired and expired tidal volume over 6 breaths',
        'Average the lowest 3 tidal volumes and subtract expired from inspired',
        'Below 110 mL, or below 12 to 24% of delivered tidal volume, is the threshold of absence of leak'
      ],
      callouts: [
        { t: 'No leak means steroid', d: 'Methylprednisolone 60 mg, and extubation 4 to 6 hours after the steroid. the figure places the steroid 4 to 6 hours before extubation.' },
        { t: 'High risk of failure means support', d: 'NIV or HFNO is recommended for a patient at high risk of post-extubation weaning failure.' }
      ] },
    { h: 'Stridor after the tube is out',
      groups: [
        { t: 'Treatment', chips: ['Nebulized epinephrine', 'Intravenous methylprednisolone', 'CPAP or HFNO'] }
      ] },
    { h: 'ABCDE: why weaning fails',
      groups: [
        { t: 'A, airway and lung', chips: ['Increased resistance: sputum plug, tracheomalacia or stenosis, asthma or COPD', 'Chest wall: pleural fluid, ascites, obesity', 'Lung: auto-PEEP, alveolar filling, alveolar collapse', 'Peak to plateau above 5 to 10 cmH2O means resistance', 'High peak and plateau mean low compliance', 'Chest X-ray, lung ultrasound, bronchoscope'] },
        { t: 'B, brain', chips: ['Delirium and depression', 'CAM-ICU 3 or more means delirium', 'PHQ-2 3 or more means depression'] },
        { t: 'C, cardiac', chips: ['LV systolic dysfunction, reduced ejection fraction', 'LV diastolic dysfunction grade II or III', 'Increased LV filling pressure', 'E/e\' above 14', 'B lines mean pulmonary edema', 'ScvO2 below 5% after the trial means low output'] },
        { t: 'D, diaphragm', chips: ['P0.1 above 3.5 means high respiratory drive', 'Excursion below 1 cm means weakness', 'Thickening below 30% means weakness'] },
        { t: 'E, endocrine', chips: ['Low phosphate and magnesium', 'Hypothyroidism', 'Acid base disturbance', 'Sepsis', 'T4, TSH, blood gases, CRP procalcitonin'] }
      ] }
  ]
},
16: {
  style: 'flow',
  map: { c: 'Acute kidney injury protocol', b: [
    { t: 'The definition', l: ['Creatinine 0.3 mg/dl or more within 48 h', 'Or 1.5 times baseline within 7 days', 'Or urine below 0.5 ml/kg/h for 6 h', 'Common in critical illness, above 50%'] },
    { t: 'The stages', l: ['I: 1.5 to 1.9 times, or 0.3 in 48 h, or urine below 0.5 for 6 to 12 h', 'II: 2.0 to 2.9 times, or urine below 0.5 for 12 h', 'III: 3.0 times, or 4.0 mg/dl, or urine below 0.3 for 24 h, anuria 12 h, or RRT'] },
    { t: 'Prerenal', l: ['Sepsis: always suspect it', 'Hypovolemia: hemorrhage, burns, vomiting or diarrhea, poor intake', 'Reduced cardiac output: heart failure, tamponade, massive embolism', 'Vasomodulation: NSAID, ACEi or ARB, cyclosporine, contrast, hypercalcemia, hepatorenal, abdominal compartment'] },
    { t: 'Intra-renal', l: ['Vascular: renal artery stenosis, cross clamp', 'Microvascular: TTP, HUS', 'Glomerular: nephrotic syndrome, lupus, myeloma', 'Tubulo-interstitial: rhabdomyolysis, hemolysis, shock, medications'] },
    { t: 'Workup', l: ['MAP, echocardiography, volume status', 'Signs of hypervolemia: edema, neck vein, distended IVC', 'Signs of hypovolemia: fluid loss history, vomiting, diarrhea', 'Renal ultrasound: obstruction or parenchymal disease', 'Creatinine, Na, K, Ca, Mg, phosphorus, urine analysis, CBC'] },
    { t: 'Perfusion pressure', l: ['MAP 65 or more', 'High CVP: MAP minus CVP', 'High IAP: MAP minus 2 times IAP', 'IAP above 15: aim for MAP 80 to 85'] },
    { t: 'Fluid and pressure', l: ['MAP below 65, dry: fluid boluses', 'MAP below 65, wet: norepinephrine', 'MAP 65 or more, dry: boluses by pulse pressure, up 10% means responsive', 'MAP 65 or more, wet: remove fluid'] },
    { t: 'Furosemide stress test', l: ['Adequately resuscitated and still oliguric', '1 mg/kg, or 1.5 mg/kg if already on furosemide', 'Above 200 ml in 2 h passes', 'Failure means urine output is no longer a perfusion measure'] },
    { t: 'Diuretics', l: ['2.5 times the home dose intravenously', 'Naive: 40 to 80 mg IV twice daily', 'Below 150 ml/h: double, up to 300 mg equivalent', 'Below 3 L/day: step up, add thiazide, then dialysis'] },
    { t: 'Renal replacement', l: ['Refractory overload, K above 6.5, pH below 7.1', 'Uremic encephalopathy or pericarditis', 'No superiority of CRRT over intermittent', 'Intermittent Kt/V 1.2 or more, CRRT 20 ml/kg/h'] },
    { t: 'Contrast nephropathy', l: ['eGFR below 30 highest risk', 'Saline 0.9% 1 ml/kg/h, 6 h before and after', 'No bicarbonate, no dialysis after contrast', 'Iodixanol or low-osmolar, not iohexol'] },
    { t: 'Rhabdomyolysis', l: ['Muscle injury, myoglobinuria, often AKI', 'CK above 5 times normal or above 1000 IU/L', 'McMahon 6 or more means RRT likely', 'Ringer or saline 400 ml/h, urine 1 to 3 ml/kg/h'] }
  ] },
  blocks: [
    { h: 'The definition and its stages',
      p: ['Acute kidney injury is a common complication in the intensive care unit, with an incidence above 50% among patients with critical illness.'],
      groups: [
        { t: 'KDIGO criteria', chips: ['Creatinine up 0.3 mg/dl or more within 48 h', 'Or 1.5 times baseline within 7 days', 'Or urine below 0.5 ml/kg/h for 6 h'] },
        { t: 'Stage I', chips: ['1.5 to 1.9 times baseline', 'Or 0.3 mg/dl in 48 h', 'Urine below 0.5 ml/kg/h for 6 to 12 h'] },
        { t: 'Stage II', chips: ['2.0 to 2.9 times baseline', 'Urine below 0.5 ml/kg/h for 12 h or more'] },
        { t: 'Stage III', chips: ['3.0 times baseline', 'Or 4.0 mg/dl or more', 'Urine below 0.3 ml/kg/h for 24 h or more', 'Anuria 12 h or more', 'Initiation of renal replacement therapy'] }
      ] },
    { h: 'The four causes',
      groups: [
        { t: 'Prerenal, decreased perfusion', chips: ['Sepsis, always suspect it', 'Hypovolemia: hemorrhage, burns, massive vomiting or diarrhea, poor oral intake', 'Reduced cardiac output: heart failure, tamponade, massive pulmonary embolism', 'Renal vasomodulation: NSAID, ACEi or ARB, cyclosporine, iodinated contrast, hypercalcemia, hepatorenal syndrome, abdominal compartment syndrome'] },
        { t: 'Intra-renal', chips: ['Vascular: renal artery stenosis, renal cross clamp', 'Microvascular: TTP, HUS', 'Glomerular: nephrotic syndrome, lupus, multiple myeloma', 'Tubulo-interstitial: rhabdomyolysis, massive hemolysis, shock, medications'] },
        { t: 'Postrenal', chips: ['Obstruction'] }
      ] },
    { h: 'The workup',
      p: ['Hemodynamic assessment comes first, then renal ultrasound, then laboratory investigation, then specific tests according to the clinical context in the figure.'],
      groups: [
        { t: 'Hemodynamic', chips: ['Mean arterial pressure', 'Echocardiography for cardiac function', 'Hypervolemia: lower limb edema, distended neck vein, distended IVC', 'Hypovolemia: history of fluid loss, nausea, vomiting, diarrhea'] },
        { t: 'Laboratory', chips: ['Serum creatinine', 'Na, K, Ca, Mg, phosphorus', 'Urine analysis', 'Complete blood count'] },
        { t: 'Urine microscopy', chips: ['Red cell cast: glomerulonephritis', 'White cell cast: interstitial nephritis', 'Epithelial cast: tubular damage'] },
        { t: 'Specific tests', chips: ['Glomerulonephritis: ANCA, ANA, anti-GBM, C3 C4, biopsy', 'Interstitial nephritis: eosinophilia, eosinophiluria, biopsy', 'TTP: CBC, fragmented red cells, reticulocytes, haptoglobin, bilirubin', 'Rhabdomyolysis: CK, myoglobin', 'Sepsis: blood and urine culture, inflammatory markers'] }
      ] },
    { h: 'Resuscitation',
      p: ['The perfusion pressure is the mean arterial pressure, and it is corrected when the central venous pressure or the intra-abdominal pressure is high.'],
      groups: [
        { t: 'Pressure targets', chips: ['MAP 65 mmHg or more', 'High CVP: MAP minus CVP, 65 or more', 'High IAP: MAP minus 2 times IAP, 65 or more', 'IAP above 15 mmHg: MAP 80 to 85 desirable'] },
        { t: 'Suspect high IAP', chips: ['Major trauma or burn', 'Abdominal surgery with tight closure', 'Hemoperitoneum', 'Ascites', 'Massive transfusion', 'Ileus'] },
        { t: 'The four combinations', chips: ['MAP below 65, no hypervolemia: fluid boluses', 'MAP below 65, hypervolemia: norepinephrine', 'MAP 65 or more, no hypervolemia: boluses by pulse pressure, up 10% means responsive', 'MAP 65 or more, hypervolemia: diuretics or ultrafiltration'] },
        { t: 'Fluid', chips: ['Sepsis: 30 ml/kg', 'No sepsis: 250 to 500 ml over 20 to 30 min', 'No maintenance in persistent oliguria', 'Balanced crystalloid over saline', 'Albumin 5% for a large anticipated volume', 'No starch, gelatin or dextran'] },
        { t: 'Perfusion', chips: ['Capillary refill and pulse pressure', 'Narrow pulse pressure below 25% of systolic means low stroke volume', 'Echocardiography when perfusion is poor', 'Dobutamine for poor cardiac function with poor perfusion'] }
      ] },
    { h: 'The furosemide stress test', flow: [
        'Use it in a patient who is adequately resuscitated and still oliguric',
        'Give 1 mg/kg of furosemide, or 1.5 mg/kg if the patient is already on furosemide',
        'Above 200 ml of urine over two hours is a pass',
        'Below 200 ml means significant intrinsic renal failure, and urine output can no longer measure perfusion'
      ] },
    { h: 'Diuretics and creatinine',
      groups: [
        { t: 'Dose', chips: ['On long-term loop: 2.5 times the home dose', '40 mg oral twice daily becomes 100 mg IV twice daily', 'Naive: 40 to 80 mg IV twice daily', 'Give at least twice daily, because of sodium retention'] },
        { t: 'Adjust', chips: ['Response expected within 2 h', 'Below 150 ml/h: no need to wait, double the dose', 'Repeat up to 300 mg of furosemide equivalent', 'Bolus 20 to 40 mg over 5 min, 60 to 120 over 20 min, 160 to 200 over 40 to 50 min'] },
        { t: 'Resistance', chips: ['Stepped infusion protocol, the table', 'Below 3 L/day on the current dose: move up a step', 'Add a thiazide, or spironolactone second line', 'No response: dialysis or ultrafiltration', 'No role for low dose dopamine'] },
        { t: 'Creatinine rise', chips: ['Up to 0.5 mg/dl during diuresis is common', 'It does not always mean stopping the diuretic, especially with congestion'] }
      ] },
    { h: 'Renal replacement therapy',
      groups: [
        { t: 'Indications', chips: ['Refractory volume overload or pulmonary edema', 'Refractory hyperkalemia above 6.5 mmol/L', 'Metabolic acidosis with pH below 7.1', 'Severe azotemia or uremic symptoms, encephalopathy or pericarditis'] },
        { t: 'Potential', chips: ['Grade III KDIGO', 'Rapidly worsening AKI', 'Refractory fluid overload', 'Refractory septic shock', 'Acute liver failure', 'Severe electrolyte disturbance', 'Timing'] },
        { t: 'Type and dose', chips: ['No superiority of continuous over intermittent', 'Intermittent: three times weekly, Kt/V 1.2 or more', 'Continuous: hemofiltration plus dialysate 20 ml/kg/h or more'] }
      ] },
    { h: 'Contrast induced nephropathy',
      groups: [
        { t: 'Risk', chips: ['Sepsis and acute hypotension', 'eGFR below 60 with albuminuria above 300 mg/day', 'eGFR below 60 with diabetes, heart failure, liver failure, myeloma', 'eGFR below 30 is highest risk', 'Nephrotoxic drugs', 'Interventional rather than diagnostic, arterial rather than venous'] },
        { t: 'Prevention', chips: ['Stop NSAID 24 to 48 h before', 'Normal saline 0.9% at 1 ml/kg/h, 6 h before and 6 h after', 'No sodium bicarbonate', 'No prophylactic dialysis or hemofiltration', 'Iodixanol or low-osmolar, not iohexol', 'Do not delay an urgent study'] },
        { t: 'Drugs not recommended', chips: ['N-acetylcysteine, loop diuretics, mannitol', 'Low dose dopamine, fenoldopam, levosimendan', 'High dose selenium, natriuretic peptides, erythropoietin', 'Sodium bicarbonate, theophylline, aminophylline, vitamin C'] },
        { t: 'The one recommended', chips: ['Short-term atorvastatin or rosuvastatin in high-risk coronary angiography'] }
      ] },
    { h: 'Rhabdomyolysis and the cardio-renal syndrome',
      groups: [
        { t: 'Rhabdomyolysis', chips: ['Muscle injury with myoglobinuria, often AKI', 'Risk: large muscle injury, vascular injury or ischemia, extreme exertion, toxins', 'May be asymptomatic, or weakness, pain, tenderness, swelling', 'CK above 5 times normal or above 1000 IU/L, high myoglobin, LDH, K, creatinine, AST'] },
        { t: 'McMahon 6 or more', chips: ['High incidence of RRT', 'Needs high-volume fluid resuscitation', 'Ringer or saline 0.9% at 400 ml/h', 'Urine goal 1 to 3 ml/kg/h, up to 300 ml/h', 'No diuretics or bicarbonate, except loop diuretics with overload'] },
        { t: 'Cardio-renal syndrome', chips: ['AKI or chronic kidney disease with worsening cardiovascular disease', '47% of decompensated heart failure', '20% of those with AKI secondary to it need dialysis', 'the figure runs diuretic, then double, then 300 mg, then thiazide, then vasoactive, then hypertonic saline, then dialysis'] }
      ] }
  ]
},
17: {
  style: 'flow',
  map: { c: 'Acid base disturbance', b: [
    { t: 'Step 1, the status', l: ['Acidemia: pH below 7.35', 'Alkalemia: pH above 7.45'] },
    { t: 'The primary process', l: ['Acidemia with PCO2 above 44: respiratory acidosis', 'Acidemia with HCO3 below 22: metabolic acidosis', 'Alkalemia with PCO2 below 35: respiratory alkalosis', 'Alkalemia with HCO3 above 26: metabolic alkalosis'] },
    { t: 'Anion gap', l: ['AG equals Na minus (Cl plus HCO3)', 'Corrected for albumin: plus 0.25 times the albumin deficit', 'High gap: lactate, ketones, renal function', 'If all normal: osmolal gap above 10 means toxin'] },
    { t: 'Normal gap acidosis', l: ['Urinary anion gap: (Na plus K) minus Cl', 'Negative: bowel loss of bicarbonate', 'Positive: renal loss of bicarbonate'] },
    { t: 'Delta ratio', l: ['Delta AG over delta HCO3', 'Below 1: combined with normal gap acidosis', '1 to 2: pure high gap acidosis', 'Above 2: with metabolic alkalosis'] },
    { t: 'Respiratory acidosis', l: ['Less carbon dioxide elimination: obstruction, COPD, asthma, neuromuscular', 'More production: sepsis, overfeeding, hyperthyroidism'] },
    { t: 'Metabolic alkalosis', l: ['Gastrointestinal or renal loss of hydrogen', 'Chloride responsive and non-responsive', 'Chloride rich fluid corrects the responsive type', 'Vomiting, nasogastric drainage, diuretics, hypokalemia, alkali'] },
    { t: 'Respiratory alkalosis', l: ['Central: CNS disease, trauma, tumor, liver disease', 'Peripheral: pulmonary embolism, sepsis'] },
    { t: 'Compensation', l: ['Respiratory compensates within minutes', 'Renal compensates within hours or days', 'Winter: PCO2 equals 1.5 times HCO3 plus 8', 'Winter for alkalosis: 0.7 times HCO3 plus 21'] },
    { t: 'Respiratory compensation maths', l: ['Acute acidosis: HCO3 up 1 per 10 mmHg CO2', 'Chronic acidosis: up 4 per 10 mmHg', 'Acute alkalosis: HCO3 down 2 per 10 mmHg', 'Chronic alkalosis: down 2 per 10 mmHg'] }
  ] },
  blocks: [
    { h: 'Reading the gas in order',
      flow: [
        'Identify the primary acid base status from the pH',
        'Identify the primary process driving it from the PCO2 or the bicarbonate',
        'Calculate the anion gap for every patient, whatever the primary process',
        'In a high gap acidosis check lactate, ketones and renal function, then the osmolal gap',
        'In a normal gap acidosis calculate the urinary anion gap',
        'In a high gap acidosis calculate the delta ratio',
        'Check that the compensation matches what the formulas predict'
      ] },
    { h: 'The three gaps',
      groups: [
        { t: 'Anion gap', chips: ['Na minus (Cl plus HCO3)', 'Corrected: plus 0.25 times (normal minus measured albumin)', 'Narrows the differential'] },
        { t: 'Urinary anion gap', chips: ['(Na plus K) minus Cl', 'Relevant in hyperchloremic metabolic acidosis', 'Negative: bowel loss of bicarbonate', 'Positive: renal loss of bicarbonate'] },
        { t: 'Osmolal gap', chips: ['Measured minus calculated osmolality', 'Calculated: 2 times Na plus glucose over 18 plus BUN over 2.8', 'Above 10 means toxin ingestion'] }
      ] },
    { h: 'The delta ratio',
      p: ['Delta gap is the change in anion gap divided by the change in bicarbonate, calculated as the anion gap minus 12 over 24 minus the bicarbonate.'],
      groups: [
        { t: 'Below 1', chips: ['High gap acidosis combined with a normal gap acidosis'] },
        { t: '1 to 2', chips: ['Pure high gap metabolic acidosis'] },
        { t: 'Above 2', chips: ['High gap acidosis combined with a metabolic alkalosis'] }
      ] },
    { h: 'The causes, by primary process',
      groups: [
        { t: 'Respiratory acidosis', chips: ['Less elimination: airway obstruction, COPD, asthma, neuromuscular disorder', 'More production: sepsis, overfeeding, hyperthyroidism'] },
        { t: 'Metabolic alkalosis', chips: ['Gastrointestinal loss: vomiting, nasogastric drainage', 'Renal loss: diuretics', 'Other: hypokalemia, correction, alkali', 'Chloride responsive and non-responsive'] },
        { t: 'Respiratory alkalosis', chips: ['Central: CNS trauma, tumor, liver disease', 'Peripheral: pulmonary embolism, sepsis'] },
        { t: 'High gap acidosis', chips: ['Lactate above 2: shock, anemia, seizure, sepsis, liver disease, linezolid, B1 deficiency', 'Ketones: diabetic, starvation, alcoholic ketoacidosis', 'Renal failure', 'Toxins through the osmolal gap'] }
      ] },
    { h: 'Compensation',
      p: ['The respiratory system compensates for a metabolic process within minutes, and the renal system compensates for a respiratory process with hours or days.'],
      groups: [
        { t: 'Metabolic acidosis', chips: ['Predicted PCO2 equals 1.5 times HCO3 plus 8, plus or minus 2'] },
        { t: 'Metabolic alkalosis', chips: ['Predicted PCO2 equals 0.7 times HCO3 plus 21, plus or minus 2'] },
        { t: 'Acute respiratory acidosis', chips: ['HCO3 up 1 mEq/L per 10 mmHg CO2', 'HCO3 equals 24 plus PCO2 minus 40 over 10'] },
        { t: 'Chronic respiratory acidosis', chips: ['HCO3 up 4 mEq/L per 10 mmHg CO2', 'Same formula times 4'] },
        { t: 'Acute respiratory alkalosis', chips: ['HCO3 down 2 mEq/L per 10 mmHg', 'HCO3 equals 24 minus 40 minus PCO2 over 10, times 2'] },
        { t: 'Chronic respiratory alkalosis', chips: ['HCO3 down 2 mEq/L per 10 mmHg', 'Same formula times 5'] }
      ] }
  ]
},
18: {
  style: 'flow',
  map: { c: 'Acute liver failure', b: [
    { t: 'The definition', l: ['Rapid decline of a previously healthy liver', 'Massive hepatic necrosis', 'Encephalopathy and coagulopathy within 26 weeks of jaundice', 'No pre-existing liver disease'] },
    { t: 'The three steps', l: ['Assess the etiology', 'Assess severity and need for transplantation', 'Assess the complications'] },
    { t: 'The three classes', l: ['Hyperacute: 7 days or less from jaundice to encephalopathy', 'Acute: 8 to 28 days', 'Subacute: more than 28 days'] },
    { t: 'the table across the classes', l: ['Coagulopathy worst in hyperacute, mildest in subacute', 'Jaundice mildest in hyperacute, worst in subacute', 'Intracranial hemorrhage most likely in hyperacute', 'Survival without transplant: good, moderate, poor', 'Causes: acetaminophen with hepatitis A and E, hepatitis B, non-acetaminophen drug toxicity'] },
    { t: 'Drugs and toxins', l: ['Acetaminophen: level, ethanol, urine ethyl glucuronide, urine drug screen', 'NAC for up to 72 hours', 'Ipecac and charcoal only for a single ingestion within 12 hours', 'Drug induced injury: stop the agent, NAC considered'] },
    { t: 'Viral', l: ['Hepatitis B: HBsAg, anti-HBc IgM, HBV DNA, anti-HDV', 'Tenofovir, entecavir or tenofovir alafenamide', 'Hepatitis A, C, D, E, EBV, CMV, HSV', 'HSV: intravenous acyclovir 5 to 10 mg/kg every 8 hours'] },
    { t: 'Vascular', l: ['Ischemic hepatitis from shock liver', 'Budd-Chiari: Doppler ultrasound, contrast imaging, thrombophilia screen', 'Continuous heparin infusion or other anticoagulants'] },
    { t: 'Other causes', l: ['Autoimmune: ANA, smooth muscle antibody, immunoglobulins, transjugular biopsy', 'Methylprednisolone 20 mg intravenously every 8 hours', 'Pregnancy related: expedited delivery', 'Wilson: alkaline phosphatase to bilirubin below 4, AST to ALT above 2.2, chelators and plasmapheresis, never penicillamine'] },
    { t: 'Severity and transplantation', l: ['ALFSG prognostic index through the app', 'Transplant free survival below 80 percent means transfer', 'King\u2019s College criteria for acetaminophen', 'King\u2019s College criteria for non-acetaminophen'] },
    { t: 'N-acetylcysteine', l: ['Oral: 140 mg/kg then 70 mg/kg every 4 hours for 72 hours', 'Intravenous preferred with ileus, pregnancy, short gut or oral intolerance', 'Intravenous: 150, 50, 125, then 150 mg/kg over 24 hours twice', 'Contraindicated with a known sulfa allergy'] },
    { t: 'Complications and general measures', l: ['Cerebral edema, hypoglycemia, infection, coagulopathy, multiorgan dysfunction', 'Arterial line, ammonia every 12 hours, glucose every 2 hours', 'Infection surveillance at admission and every 2 to 3 days', 'Pre-emptive antibiotics avoiding aminoglycosides'] },
    { t: 'High intracranial tension', l: ['For grade III or IV encephalopathy', 'CT brain to exclude central causes', 'Mannitol 0.5 to 1 g/kg or hypertonic saline', 'Intracranial pressure monitoring considered', 'Renal replacement if ammonia above 150 micromol/L', 'Keep mean arterial pressure above 65 mmHg'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Confirm the definition: encephalopathy and coagulopathy within 26 weeks of jaundice, no chronic liver disease',
        'Place the patient in a class by the interval from jaundice to encephalopathy',
        'Identify the etiology and start its specific treatment at once',
        'Give N-acetylcysteine where the etiology calls for it, by the route the patient can take',
        'Score severity with the ALFSG index and the King\u2019s College criteria, and transfer if transplant free survival is below 80 percent',
        'Look for the five complications, and treat raised intracranial tension by the figure\u2019s steps',
        'Keep the general measures running: arterial line, ammonia, glucose, infection surveillance, prophylaxis'
      ] },
    { h: 'The etiology and its specific treatment',
      groups: [
        { t: 'Acetaminophen', chips: ['Serum level, ethanol, ethyl glucuronide, drug screen', 'NAC up to 72 hours', 'Ipecac and charcoal within 12 hours of a single ingestion'] },
        { t: 'Drug induced', chips: ['History over the past 6 months, including herbal and dietary supplements', 'Stop the agent', 'NAC considered'] },
        { t: 'Hepatitis B', chips: ['HBsAg, anti-HBc IgM, HBV DNA, anti-HDV', 'Tenofovir, entecavir, tenofovir alafenamide'] },
        { t: 'Autoimmune', chips: ['ANA, smooth muscle antibody, IgG, IgM, IgA', 'Transjugular biopsy required', 'Methylprednisolone 20 mg every 8 hours'] },
        { t: 'Wilson', chips: ['Alkaline phosphatase to bilirubin below 4', 'AST to ALT above 2.2', 'Coombs negative hemolytic anemia', 'Zinc and trientine, plasmapheresis', 'Avoid penicillamine'] },
        { t: 'Pregnancy related', chips: ['Fatty liver of pregnancy', 'HELLP syndrome', 'Preeclampsia and eclampsia', 'Expedited delivery'] },
        { t: 'Budd-Chiari', chips: ['Doppler ultrasound, then contrast imaging', 'Thrombophilia evaluation', 'Heparin infusion or other anticoagulants'] },
        { t: 'Other viral', chips: ['Hepatitis A, C, D, E, EBV, CMV', 'HSV: intravenous acyclovir without delay'] }
      ] },
    { h: 'The King\u2019s College criteria, side by side',
      groups: [
        { t: 'Acetaminophen', chips: ['Arterial pH below 7.3', 'Or all three: PT above 100 sec with INR above 6.5', 'Creatinine above 3.4 mg/dl', 'Grade 3 or 4 encephalopathy'] },
        { t: 'Non-acetaminophen', chips: ['PT above 100 sec with INR above 6.5', 'Or any three of the five minor criteria', 'Non-A non-B hepatitis or drug toxicity', 'Jaundice to encephalopathy under 7 days', 'Age under 10 or over 40 years', 'PT above 50 sec with INR above 3.5', 'Bilirubin above 17.4 mg/dl'] }
      ] },
    { h: 'N-acetylcysteine, the two routes',
      p: ['The oral route is for a known or suspected paracetamol overdose, and is considered in selected non-paracetamol patients with grade 1 to 2 encephalopathy. The intravenous route is preferred when the patient cannot take or keep the oral form.'],
      groups: [
        { t: 'Oral', chips: ['Loading 140 mg/kg', 'Then 70 mg/kg every 4 hours', 'Up to 72 hours', 'Antiemetic cover for nausea or vomiting'] },
        { t: 'Intravenous', chips: ['150 mg/kg in 200 ml over 1 hour', '50 mg/kg in 500 ml over 4 hours', '125 mg/kg in 1000 ml over 19 hours', '150 mg/kg in 1000 ml over 24 hours, twice', 'Contraindicated with a known sulfa allergy'] }
      ] },
    { h: 'What goes wrong, and what is done about it',
      groups: [
        { t: 'Cerebral edema', chips: ['CT brain to exclude central causes', 'Mannitol 0.5 to 1 g/kg or hypertonic saline', 'Intracranial pressure monitoring considered', 'Keep mean arterial pressure above 65 mmHg'] },
        { t: 'Hypoglycemia', chips: ['Glucose fingerstick every 2 hours', 'Dextrose infusion', 'Glucose infusion 10 to 20 percent, target 140 mg/dl or less'] },
        { t: 'Infection', chips: ['Surveillance at admission and every 2 to 3 days', 'Blood, urine, chest x-ray', 'Pre-emptive broad-spectrum antibiotics, avoiding aminoglycosides', 'Antifungal if unexplained hypotension or worsening status'] },
        { t: 'Coagulopathy', chips: ['Restrict clotting factors unless active bleeding', 'Parenteral vitamin K', 'Intermittent leg compression devices'] },
        { t: 'Multiorgan dysfunction', chips: ['Renal replacement if ammonia above 150 micromol/L', 'Sodium kept between 140 and 150 mmol/L', 'Stress ulcer prophylaxis', 'Fever prevented and minimised'] }
      ] }
  ]
},
19: {
  style: 'flow',
  map: { c: 'Chronic liver decompensation', b: [
    { t: 'Decompensation', l: ['Acute development or worsening of ascites, overt encephalopathy, GI hemorrhage, non-obstructive jaundice', 'Distinguished from ACLF'] },
    { t: 'ACLF', l: ['Acute hepatic decompensation with one or more extrahepatic organ failure', 'Scored by the CLIF-C-OF score'] },
    { t: 'the table, the six organs', l: ['Liver: bilirubin 6, then 12 mg/dl', 'Kidney: creatinine 1.5 to 1.9, 2 to under 3.5, then 3.5 or RRT', 'Brain: West Haven 0, then I to II, then III to IV', 'Coagulation: INR under 2, 2 to under 2.5, then 2.5 or more', 'Circulation: mean arterial pressure 70 or more, under 70, then vasopressors', 'Respiration: PaO2 to FiO2 above 300, 300 to 200, then 200 or less'] },
    { t: 'The three grades', l: ['ACLF-1: single kidney failure, or non-renal organ failure with creatinine 1.5 to 1.9 and/or grade 1 to 2 encephalopathy', 'ACLF-2: two organ failures', 'ACLF-3: three or more organ failures'] },
    { t: 'The CLIF-C ACLF score', l: ['10 times (0.33 x CLIF-C OF + 0.04 x age + 0.63 x ln white cells - 2)', 'Runs from 0 to 100', '45 to 64: 28 day mortality 20 to 70 percent', '65 or more: 28 day mortality 90 percent'] },
    { t: 'The shunt problem', l: ['Splanchnic vasodilatation steals blood into the splanchnic bed', 'Effective blood volume falls', 'Total blood volume rises', 'Target mean arterial pressure 60 to 65 mmHg'] },
    { t: 'Volume first, the figure', l: ['Hypovolemia: vomiting, diarrhea, GI bleeding, so crystalloid with or without blood', 'Equivocal: assess fluid responsiveness, challenge the responders', 'Hypervolemia: edema, high JVP, congestion, so diuresis with vasoconstrictors', 'Follow up once the pressure is 65 or above with adequate perfusion'] },
    { t: 'The vasoconstrictors', l: ['Vasopressin, terlipressin, norepinephrine', 'Norepinephrine 0.2 to 0.7 microgram/kg/min if the pressure is below target', 'Hydrocortisone 200 to 300 mg/day if still below target', 'Albumin 25 percent, diuretics'] },
    { t: 'Encephalopathy grades', l: ['I: mild confusion, euphoria or depression', 'II: disorientation to time, slurred speech, impaired handwriting', 'III: marked confusion, lethargic but arousable, nystagmus', 'IV: coma, dilated pupil, loss of reflexes, herniation'] },
    { t: 'Encephalopathy treatment', l: ['Lactulose 15 ml every 1 to 2 hours to two soft stools, then 2 to 3 a day', 'Rifaximin 550 mg twice daily', 'L-ornithine L-aspartate 20 g in 250 cc over 4 hours, not with creatinine above 2 mg/dl', 'Exclude hypoglycemia, hypercarbia, seizures, stroke, sedatives', 'Persistent: sepsis, GI bleeding, hypothyroidism, EEG, stop diuretics'] },
    { t: 'Spontaneous bacterial peritonitis', l: ['Diagnostic tap with total and differential cell count', 'Neutrophils above 250 /m3 diagnoses it', 'Third generation cephalosporin if MDR risk is low, piperacillin with tazobactam or carbapenem if high', 'Albumin 1.5 g/kg on day 1 and 1 g/kg on day 3', 'At least 5 to 7 days of antibiotics'] },
    { t: 'Acute kidney injury, the table', l: ['Creatinine up 0.3 mg/dl in 48 hours, or 50 percent up in 7 days', 'Stage I: 1.5 to 2 fold, stage II: 2 to 3 fold, stage III: over 3 fold or 4 mg/dl or RRT', 'Baseline is the value closest to admission within 3 months', 'HRS-AKI is HRS type 1, HRS-CKD is HRS type 2'] },
    { t: 'AKI management', l: ['Tense ascites: tap with albumin even for a small volume', 'Dehydration: crystalloid or albumin 5 percent', 'No obvious depletion: albumin 20 to 25 percent at 1 g/kg a day, maximum 100 g, for 2 days', 'Then diuresis for overload, or vasoconstrictor plus albumin for HRS-AKI', 'Terlipressin 0.5 to 1 mg every 6 hours, or norepinephrine 8 to 50 microgram/min', 'Stop below 1.5 mg/dl, maximum 14 days'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Decide whether this is decompensation alone or decompensation with organ failure, and grade the ACLF',
        'Score the organs with the CLIF-C-OF table, then the CLIF-C ACLF score for prognosis',
        'Assess the volume state before any vasoactive drug: hypovolemic, equivocal or hypervolemic',
        'Give the fluid the state calls for, and a fluid challenge only to the responder',
        'Add a splanchnic vasoconstrictor and hydrocortisone if the pressure is still below target',
        'Grade the encephalopathy, look for its precipitant, and treat it',
        'Tap the ascites for infection, and treat SBP with antibiotics and albumin',
        'Stage the kidney injury, remove the precipitating drug, then albumin, then a vasoconstrictor'
      ] },
    { h: 'Encephalopathy: what to exclude, what to give',
      groups: [
        { t: 'Exclude', chips: ['Hypoglycemia', 'Hypercarbia', 'Non-convulsive seizures', 'Stroke', 'Effect of sedatives', 'Thiamine in alcohol abuse', 'Flumazenil if benzodiazepine overdose'] },
        { t: 'Treat', chips: ['Lactulose 15 ml every 1 to 2 hours, then 2 to 3 soft stools a day', 'Rifaximin 550 mg twice a day', 'L-ornithine L-aspartate 20 g in 250 cc over 4 hours', 'Not if creatinine is above 2 mg/dl'] },
        { t: 'If it persists', chips: ['Rule out sepsis', 'Rule out ongoing GI bleeding', 'Rule out hypothyroidism', 'EEG for non-convulsive seizures', 'Stop the diuretics', 'Start intravenous antibiotics'] }
      ] },
    { h: 'Acute kidney injury: the three causes',
      groups: [
        { t: 'Renal hypoperfusion, most common', chips: ['Hypovolemia: vomiting, diarrhea, collapsed inferior vena cava', 'Equivocal volume: 25 percent albumin 1 g/kg up to 100 g a day', 'Creatinine measured after 24 hours'] },
        { t: 'Intrinsic renal disease', chips: ['Acute tubular necrosis: sepsis, intravenous contrast', 'Acute interstitial nephritis: NSAIDs, proton pump inhibitor', 'Glomerular disease: cryoglobulinemia', 'Renal ultrasound and urine test'] },
        { t: 'Urinary obstruction, least common', chips: ['Renal ultrasound', 'Urethral obstruction', 'Urethral stricture'] }
      ] },
    { h: 'The vasoconstrictor pathway, the figure',
      groups: [
        { t: 'Terlipressin', chips: ['FDA label: 1 mg every 6 hours as an intravenous bolus', 'EASL: 1 mg every 4 to 6 hours, or infusion starting at 2 mg a day', 'Creatinine on day 4 by FDA, day 3 by EASL'] },
        { t: 'Norepinephrine', chips: ['When terlipressin is contraindicated or unavailable', '8 to 50 microgram/min, titrated to raise the mean arterial pressure by more than 10 mmHg'] },
        { t: 'Stop and assess for RRT', chips: ['Creatinine at or above baseline', 'Ischemic complication', 'Respiratory failure', 'Volume overload'] },
        { t: 'Escalate', chips: ['Fall of less than 30 percent: increase to 2 mg every 6 hours', 'Fall of less than 25 percent: stepwise up to 12 mg a day', 'Stop below 1.5 mg/dl', 'Maximum 14 days'] }
      ] },
    { h: 'SBP and its albumin',
      p: ['A diagnostic paracentesis is warranted in every patient with ascites, and spontaneous bacterial pleuritis with empyema is managed similar to SBP.'],
      groups: [
        { t: 'Diagnosis', chips: ['Total and differential cell count', 'Neutrophils above 250 /m3', 'Ascitic sample on blood culture media to identify the organism'] },
        { t: 'Antibiotics', chips: ['Low MDR risk: third generation cephalosporin', 'High MDR risk: piperacillin with tazobactam or a carbapenem', 'At least 5 to 7 days', 'Adjust once the organism is known'] },
        { t: 'Albumin', chips: ['1.5 g/kg at diagnosis', '1 g/kg on day 3'] }
      ] }
  ]
},
20: {
  style: 'flow',
  map: { c: 'Gastro-intestinal hemorrhage', b: [
    { t: 'General principles', l: ['A wide range of diagnoses, lesions and bleeding anywhere in the GI tract', 'Outcome depends on the severity of the bleeding and the comorbid conditions', 'Acute GI bleeding often needs intensive care monitoring'] },
    { t: 'Assess severity', l: ['Resting tachycardia, pulse 100 or more', 'Hypotension, systolic under 100 mmHg', 'Postural pulse rise of 20 or more, or systolic drop of 20 or more'] },
    { t: 'Resuscitate', l: ['Elective intubation if exsanguinating or delirious', 'Nasal cannula oxygen if conscious', 'Two large-bore intravenous channels at the earliest', 'Ringer\u2019s lactate or normal saline, aiming systolic above 100 mmHg', 'Nil orally, because endoscopy or intubation may be needed'] },
    { t: 'Stop what enhances bleeding', l: ['Anticoagulants: warfarin, heparin', 'Antiplatelet agents: aspirin, clopidogrel'] },
    { t: 'The history points to the cause', l: ['Aspirin and NSAIDs: bleeding ulcer', 'Prolonged alcohol, jaundice and ascites: variceal hemorrhage'] },
    { t: 'Investigations', l: ['Hemoglobin, but the first value may be falsely high from hemoconcentration', 'Cross matching and availability, urgently', 'Prothrombin time, partial thromboplastin time, platelet count', 'Blood urea, creatinine, liver function tests'] },
    { t: 'Suspected bleeding ulcer', l: ['Pump inhibitor: 80 mg loading then 8 mg/hr for 72 hours', 'Or 80 mg then 80 to 160 mg daily in divided doses', 'Endoscopy within 24 hours if stable, urgently if unstable', 'Success: continue the pump inhibitor and eradicate H pylori, oral for 4 to 8 weeks', 'Failure: transcatheter arterial embolization, then surgery', 'No role for H2 blocker, somatostatin or octreotide', 'Clear fluids 6 hours after endoscopy if stable'] },
    { t: 'Suspected bleeding varices', l: ['Restrictive transfusion: start below 7 g/dl, goal 7 to 9 g/dl', 'Terlipressin 2 mg every 4 hours', 'Somatostatin 250 microgram bolus then 250 to 500 microgram/hr', 'Octreotide 50 microgram bolus then 50 microgram/hr', 'Generally 5 days of the vasoactive drug', 'Intravenous ceftriaxone for every variceal bleed', 'Nasogastric tube, and endoscopy within 12 hours', 'Success: stop the drug after 5 days, start a non-selective beta blocker', 'Failure or re-bleeding: rescue TIPS'] },
    { t: 'Antiplatelets and anticoagulants', l: ['For secondary prophylaxis, aspirin could be reintroduced 3 days after control of bleeding'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Assess the severity of the bleeding from the pulse, the pressure and the postural changes',
        'Protect the airway and give oxygen, then place two large-bore lines and start Ringer\u2019s lactate or saline',
        'Keep the patient nil orally and stop the anticoagulant and antiplatelet drugs',
        'Take the history that separates an ulcer from varices, and send hemoglobin, cross match, clotting and biochemistry',
        'Choose the arm: pump inhibitor and endoscopy within 24 hours for an ulcer, or restrictive transfusion with a vasoactive drug, ceftriaxone and endoscopy within 12 hours for varices',
        'Decide after hemostasis: eradicate H pylori, or start a non-selective beta blocker after 5 days',
        'Plan the failure route: embolization then surgery for an ulcer, rescue TIPS for varices'
      ] },
    { h: 'The two arms side by side',
      groups: [
        { t: 'Bleeding ulcer', chips: ['Pump inhibitor 80 mg then 8 mg/hr for 72 hours', 'Endoscopy within 24 hours', 'Eradicate H pylori', 'Oral pump inhibitor 4 to 8 weeks', 'Embolization then surgery if it fails', 'No octreotide, no H2 blocker'] },
        { t: 'Bleeding varices', chips: ['Transfuse to 7 to 9 g/dl', 'Terlipressin, somatostatin or octreotide', 'Ceftriaxone in everyone', 'Nasogastric tube', 'Endoscopy within 12 hours', 'Beta blocker after 5 days', 'Rescue TIPS if it fails'] }
      ] },
    { h: 'The variceal drugs, exactly as printed',
      groups: [
        { t: 'Terlipressin', chips: ['2 mg every 4 hours'] },
        { t: 'Somatostatin', chips: ['250 microgram bolus', 'Then 250 to 500 microgram/hr'] },
        { t: 'Octreotide', chips: ['50 microgram bolus', 'Then 50 microgram/hr'] },
        { t: 'Duration', chips: ['Generally given for 5 days', 'Stop after 5 days once hemostasis holds'] }
      ] }
  ]
},
21: {
  style: 'flow',
  map: { c: 'Acute pancreatitis', b: [
    { t: 'Definition', l: ['An acute inflammatory process of the pancreas', 'Variable involvement of regional tissues or remote organ systems'] },
    { t: 'Diagnosis, two of three', l: ['Abdominal pain characteristic of acute pancreatitis', 'Amylase or lipase 3 times the upper limit or more', 'Characteristic findings on ultrasonography or CT'] },
    { t: 'Etiology workup', l: ['Ultrasound: gall stones and bile duct dilatation', 'CT: diagnosis and complications, best at 72 to 96 hours', 'MRCP or endoscopic ultrasound for occult duct stones', 'Triglycerides over 1000 mg/dl when no stone is found', 'Hepatic workup: bilirubin, ALT, AST, GGT, calcium'] },
    { t: 'Revised Atlanta classes', l: ['Mild: no organ failure, no local or systemic complication', 'Moderately severe: transient organ failure under 48 hours', 'Severe: persistent organ failure more than 48 hours'] },
    { t: 'Modified Marshall Score', l: ['Lung PaO2 to FiO2: above 400 is 0, 100 or less is 4', 'Kidney creatinine: 1.5 or less is 0, above 4.9 is 4', 'Cardiovascular: above 90 is 0, pH under 7.2 is 4', 'A score of at least 2 in an organ defines organ failure'] },
    { t: 'Laboratory prognosis', l: ['C-reactive protein 150 mg/l or more at 36 hours', 'Hematocrit above 44%: risk of pancreatic necrosis', 'Urea above 20 mg/dl: independent predictor of mortality'] },
    { t: 'Clinical scores', l: ['BISAP 2 or more: high mortality', 'Ranson 3 or more: high mortality', 'APACHE II 8 or more', 'CT severity index 3 or more'] },
    { t: 'Fluid', l: ['Ringer lactate or Ringer acetate', '3 to 4 litres in the first 24 hours, not above 4', 'Loading 10 ml/kg if hypovolemic, then 1.5 ml/kg/hr', 'Urine output above 0.5 ml/kg/h, hematocrit 25 to 35%, falling urea'] },
    { t: 'Intra-abdominal pressure', l: ['Measured every 4 to 6 hours in moderately severe or severe disease', 'Hypertension is above 20 mmHg', 'Compartment syndrome is above 20 mmHg with new organ failure', 'Suction, drain the effusion, limit fluid, deepen sedation, neuromuscular blockade'] },
    { t: 'Analgesia', l: ['Morphine sulphate 0.1 mg/kg', 'Fentanyl 0.5 to 2 microgram/kg/hr is safer in renal impairment', 'No NSAID with acute kidney injury'] },
    { t: 'Nutrition', l: ['Enteral over parenteral in severe disease', 'Early enteral in 24 to 48 hours is not recommended', 'Delay with shock, hypoxemia, acidosis, GI bleeding, bowel ischemia, hypertension', 'Intravenous glutamine 0.2 g/kg/day if enteral is not possible'] },
    { t: 'Plasma exchange', l: ['For triglycerides above 1000 mg/dl', 'Target triglyceride under 500 mg/dl'] },
    { t: 'Infected necrosis', l: ['Sepsis, gas bubbles on CT, raised procalcitonin', 'Gram-negative gut organisms: E coli, Proteus, Klebsiella', 'Carbapenem in the severely ill', 'Aminoglycosides do not penetrate, quinolones resist', 'Add an antifungal if no response', 'Percutaneous or endoscopic transluminal drainage'] },
    { t: 'ERCP and surgery', l: ['Routine ERCP is not indicated', 'ERCP with cholangitis or duct obstruction', 'Surgery: compartment syndrome, bleeding after failed endovascular, bowel ischemia, necrotizing cholecystitis, bowel fistula'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Diagnose with two of the three features, and do not wait for a CT',
        'Find the etiology: ultrasound first, triglycerides and calcium, MRCP only if the cause is unknown',
        'Classify with the Revised Atlanta, and score the organs with the Modified Marshall Score',
        'Judge prognosis with the laboratory criteria, the BISAP, Ranson and the CT severity index',
        'Resuscitate with Ringer lactate, 3 to 4 litres in the first 24 hours, watching urine output and hematocrit',
        'Analgesia without an NSAID, and measure the intra-abdominal pressure every 4 to 6 hours',
        'Feed enterally, but not early, and delay it in the six listed situations',
        'Treat infected necrosis with antibiotics and drainage, and reserve ERCP and surgery for their indications'
      ] },
    { h: 'Severity at a glance',
      groups: [
        { t: 'Mild', chips: ['No organ failure', 'No local or systemic complication'] },
        { t: 'Moderately severe', chips: ['Transient organ failure under 48 hours', 'Local or systemic complications without persistent failure'] },
        { t: 'Severe', chips: ['Persistent organ failure more than 48 hours', 'Single or multiple organs'] },
        { t: 'Organ failure rule', chips: ['Modified Marshall Score of at least 2 in that organ', 'Lung, kidney, cardiovascular'] }
      ] },
    { h: 'The management bundle, from the figure',
      groups: [
        { t: 'Fluid', chips: ['Balanced solution', '10 ml/kg bolus', 'Then 1.5 ml/kg/hr'] },
        { t: 'Analgesia', chips: ['No NSAID in acute kidney injury', 'Morphine 0.1 mg/kg', 'Fentanyl 0.5 to 2 microgram/kg'] },
        { t: 'Nutrition', chips: ['Enteral over parenteral', 'Early enteral under 24 to 48 hours not recommended', 'Intravenous glutamine if enteral is not tolerated', 'No role for anti-oxidant or probiotics'] },
        { t: 'Plasma exchange', chips: ['Triglycerides above 1000 mg/dl', 'Target under 500 mg/dl'] },
        { t: 'Infected necrosis', chips: ['Antibiotics with or without antifungal', 'CT guided or endoscopic drainage'] },
        { t: 'Drugs', chips: ['No recommendation for somatostatin or secretion reducing therapy', 'No routine prophylactic antibiotics'] }
      ] }
  ]
},
22: {
  style: 'flow',
  map: { c: 'Fever in critically ill patients', b: [
    { t: 'The threshold', l: ['38.3 degrees C or greater in an ICU patient', 'Warrants further evaluation', 'Systematic approach, guided by clinical findings'] },
    { t: 'Infectious causes', l: ['Ventilator associated pneumonia', 'Catheter-related bloodstream infection, primary septicemia', 'Sinusitis, surgical site or wound infection', 'Clostridium difficile colitis', 'Cellulitis or infected decubitus ulcer', 'Urinary tract infection, urosepsis', 'Suppurative thrombophlebitis, endocarditis', 'Diverticulitis, septic arthritis, abscess or empyema'] },
    { t: 'Blood cultures', l: ['In all ICU patients who develop fever', 'Two peripheral plus one from each indwelling catheter', 'Culture expressed purulence at the insertion site', 'Do not routinely culture removed catheters', 'Culture only those suspected as the source'] },
    { t: 'Chest and pleura', l: ['Portable AP chest radiograph or lung ultrasound', 'Quantitative cultures by bronchoscopy or catheter lavage', 'Pleural fluid culture with an adjacent infiltrate'] },
    { t: 'Abdomen', l: ['Clostridium difficile testing for diarrhea', 'CT abdomen and pelvis for pain or recent instrumentation'] },
    { t: 'Unidentified source', l: ['CT of the sinuses', 'Remove all nasal tubes'] },
    { t: 'Urine', l: ['Microscopic exam, Gram stain and culture', 'All high risk patients with signs or symptoms'] },
    { t: 'Wound', l: ['Open the wound to obtain samples', 'Gram stain and culture of the samples', 'Never culture the skin overlying a wound'] },
    { t: 'CNS', l: ['CSF for Gram stain and culture', 'Glucose, protein', 'Cell count with differential'] },
    { t: 'Drug fever, the drugs', l: ['Antimicrobials are the most common class', 'Penicillins, cephalosporins, piperacillin, carbapenems', 'Aminoglycosides and fluoroquinolones', 'Vancomycin, daptomycin, linezolid, clindamycin', 'Tetracyclines, macrolides, isoniazid, rifampin', 'Sulfonamides, nitrofurantoin, pentamidine', 'Antiretrovirals, amphotericin B', 'Cardiac, renal, antiepileptic and immunologic drugs too'] },
    { t: 'Drug fever, the picture', l: ['Any degree, most commonly 38.8 to 40 degrees C', 'Rash in only about 20%', 'Maculopapular central rash, may reach palms and soles', 'Starts 1 to 2 weeks after the drug', 'May emerge after months or years', 'On re-challenge, fever within hours', 'Leukocytosis with left shift in 18%, eosinophilia in 18%'] },
    { t: 'Neurogenic fever', l: ['Subarachnoid hemorrhage', 'Intracranial hemorrhage with ventricular extension', 'Traumatic brain injury', 'Poor response to an antipyretic', 'Diagnosis mainly by exclusion'] },
    { t: 'Other non-infectious causes', l: ['Blood products, intravenous contrast, immunoglobulins, albumin', 'Blood in the CSF, a pontine bleed', 'Acute respiratory distress syndrome, pulmonary and fat emboli, pericarditis', 'Ischemic gut, pancreatitis, acalculous cholecystitis', 'Adrenal insufficiency, thyroid storm, gout', 'Postoperative fever at 48 hours, post bronchoscopy', 'Thrombophlebitis, decubitus ulcer, hematoma, deep venous thrombosis'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'A temperature of 38.3 degrees C or more opens the workup, and the approach is systematic and guided by the clinical findings',
        'Take blood cultures in every febrile ICU patient: two peripheral sets plus a culture from each indwelling catheter, and culture the expressed purulence at the site',
        'If the chest is suspected, take a portable AP film or lung ultrasound, quantitative cultures by bronchoscopy or catheter lavage, and pleural fluid if there is an adjacent infiltrate',
        'If the abdomen is suspected, test for Clostridium difficile with diarrhea and take a CT with pain or recent instrumentation',
        'If there are urinary signs, send urine for microscopy, Gram stain and culture; if a wound is suspected, open it and sample it, never the skin over it',
        'If the CNS is suspected, take CSF for Gram stain, culture, glucose, protein and cell count with differential',
        'If no source is found, take a CT of the sinuses and remove all nasal tubes',
        'Keep the non-infectious list beside the infectious one while the cultures are running'
      ] },
    { h: 'Two columns of the figure',
      groups: [
        { t: 'Non-infectious', chips: ['Brain hemorrhage', 'Acute respiratory distress syndrome', 'Acute pancreatitis', 'Drug-induced fever', 'Blood and blood products', 'Venous thrombosis'] },
        { t: 'Sinus and device', chips: ['CT of the sinuses', 'Insertion site and echocardiography for a device'] },
        { t: 'Chest and heart', chips: ['Chest x-ray, CT chest, lung ultrasound for pneumonia or empyema', 'Echocardiography for endocarditis'] },
        { t: 'Abdomen and urinary', chips: ['CT and ultrasound for an abdominal infection', 'X-ray and ultrasound for a genitourinary infection'] },
        { t: 'Skin, joint, CNS', chips: ['Clinical exam with ultrasound or CT for skin and soft tissue', 'X-ray and ultrasound for a joint', 'Lumbar puncture, CT and MRI for the CNS'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'Fever on antibiotics still needs the full workup', d: 'A patient already on an antimicrobial can have a new infection anywhere on the list, and the antimicrobial itself is the most common cause of drug fever.' },
        { t: 'The removed catheter is not cultured routinely', d: 'Only a catheter suspected of being the source is cultured, and the purulence at the insertion site is cultured instead.' },
        { t: 'Neurogenic fever is a diagnosis by exclusion', d: 'It follows subarachnoid hemorrhage, intraventricular extension or traumatic brain injury, and it responds poorly to an antipyretic.' }
      ] }
  ]
},
23: {
  style: 'flow',
  map: { c: 'Bacterial classification and antibacterial drugs', b: [
    { t: 'The Gram stain', l: ['The most fundamental difference between bacteria', 'Crystal violet stains the Gram-positive cell wall', 'The Gram-negative outer membrane of lipopolysaccharide blocks the stain', 'Atypical bacteria lack a cell wall and stay colorless'] },
    { t: 'Gram positive', l: ['Cocci in clusters: Staphylococcus', 'Cocci in chains or pairs: Streptococcus, Enterococcus', 'Anaerobic bacilli: Clostridium'] },
    { t: 'Gram negative', l: ['Aerobic diplococci: Neisseria', 'Anaerobic bacilli: Bacteroides', 'Aerobic bacilli and coccobacilli', 'Enterobacterales: E. coli, Klebsiella', 'Pseudomonas, Acinetobacter'] },
    { t: 'The wall, side by side', l: ['Gram positive: thick peptidoglycan over the cell membrane', 'Gram negative: thin peptidoglycan, cell membrane inside, outer membrane outside', 'Porin channels sit in the outer membrane', 'Atypical: no cell wall, no Gram staining'] },
    { t: 'Pharmacokinetics', l: ['How the drug enters and gets out of the body', 'Three phases: absorption, distribution, metabolism and excretion', 'ADME', 'Concentration on the Y axis, time on the X axis', 'The area under that curve is the AUC'] },
    { t: 'MIC and pharmacodynamics', l: ['MIC: the minimum concentration that inhibits growth', 'Pharmacodynamics: how the drug interacts with the organism', 'Kill the organism or inhibit its growth', 'High dose at once, or lower for longer'] },
    { t: 'PK/PD classification', l: ['Time-dependent: efficacy depends on how long above the MIC', 'Give it as an extended infusion', 'Concentration-dependent: efficacy depends on the peak above the MIC', 'Give it once or twice daily'] },
    { t: 'The PK/PD grid, the figure', l: ['Bactericidal, time-dependent: beta-lactams, vancomycin, sulfamethoxazole', 'Bactericidal, concentration-dependent: vancomycin, aminoglycosides, daptomycin, quinolones, metronidazole', 'Bacteriostatic, time-dependent: tetracycline, macrolide, glycylcyclines, linezolid', 'Bacteriostatic, concentration-dependent: azithromycin', 'Vancomycin and azithromycin have both properties'] },
    { t: 'Site of action, four classes', l: ['Cell wall: beta-lactams, glycopeptides', 'Cell membrane: daptomycin, polymyxin colistin', 'Protein synthesis: 30S and 50S ribosome', 'Nucleic acid: quinolones, metronidazole, antifolates', 'the figure adds enzymatic inhibition: sulfonamides, trimethoprim'] },
    { t: 'The classes, the figure', l: ['Penicillins: natural, penicillinase-resistant, aminopenicillins, extended spectrum', 'Cephalosporins: first to fifth generation', 'Carbapenems: ertapenem, imipenem, meropenem, doripenem', 'Monobactam: aztreonam', 'Glycopeptides: vancomycin, teicoplanin', 'Glycolipopeptides: dalbavancin, telavancin'] },
    { t: 'Ribosome and nucleic acid agents', l: ['30S: amikacin, gentamicin, tobramycin, plazomicin', '30S: tetracycline, doxycycline, minocycline, tigecycline', '50S: erythromycin, clarithromycin, azithromycin', '50S: linezolid, tedizolid, clindamycin, chloramphenicol', 'Quinolones: nalidixic acid, ciprofloxacin, levofloxacin, moxifloxacin', 'Metronidazole, sulfonamide, sulfamethoxazole, trimethoprim'] },
    { t: 'Spectrum, the figure', l: ['MRSA: tigecycline, linezolid, vancomycin, daptomycin', 'Pseudomonas: piperacillin-tazobactam, ceftazidime, cefepime', 'Pseudomonas: carbapenems except ertapenem, aztreonam, ciprofloxacin, levofloxacin, aminoglycosides, colistin', 'Anaerobes: piperacillin-tazobactam, carbapenems, tigecycline, clindamycin, linezolid, vancomycin, daptomycin, metronidazole', 'Ertapenem spares Pseudomonas'] },
    { t: 'Dosing in MDR, the table', l: ['Polymyxin B: no renal adjustment, no CRRT adjustment', 'Meropenem 1 to 2 g every 8 hours, stepped down by clearance', 'Imipenem 0.5 to 1 g every 6 hours over 3 hours', 'Ertapenem 1 g every 24 hours', 'Piperacillin-tazobactam 4.5 g every 6 hours', 'Aminoglycosides by weight and clearance', 'Cefiderocol by the effluent flow rate on CRRT', 'After the dialysis session on a dialysis day'] },
    { t: 'Colistin, the calculation', l: ['Dose written in colistin based activity, CBA', '1 mg CBA is 30,000 IU of colistimethate', '1 mg CBA is 2.4 mg of colistimethate', 'Loading 4 times actual body weight, no renal adjustment', 'Maintenance 12 hours later, in 2 to 3 doses, by kidney function', '80 kg, clearance 80: 320 mg CBA, 9.6 million IU, 768 mg', 'Then 300 mg CBA a day, 4.5 million IU every 12 hours'] },
    { t: 'Colistin outside the blood, and the gram positives', l: ['Intrathecal 125,000 to 250,000 IU once daily for MDR meningitis', 'Intrapleural 0.5 million units in 50 ml every 12 hours, drain clamped 2 hours', 'Inhalational 1.5 to 2 million IU every 8 to 12 hours for VAP', 'Vancomycin intermittent: 20 to 30 mg/kg loading, 15 to 20 mg/kg q8-12h', 'Vancomycin continuous: 30 to 40 mg/kg over 24 hours', 'Teicoplanin by filtration rate: 6, 5 or 3 mg/kg from day 4'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Start with the Gram stain: positive, negative or atypical, and the shape and the arrangement',
        'Read the wall with it: thick peptidoglycan, or an outer membrane with porins, or no wall at all',
        'Then the pharmacokinetics: absorption, distribution, metabolism and excretion, and the area under the curve',
        'Then the MIC, and the pharmacodynamics: does it kill or inhibit, and how high or how long',
        'Place the drug on the PK/PD grid: time-dependent goes in as an extended infusion, concentration-dependent once or twice daily',
        'Place it again by site of action: wall, membrane, ribosome or nucleic acid',
        'Read its spectrum in the figure, column by column, before you choose it',
        'Then write the dose from the table, and adjust it to the kidney, to dialysis or to CRRT'
      ] },
    { h: 'The grid, at a glance',
      groups: [
        { t: 'Bactericidal, time-dependent', chips: ['Beta-lactams', 'Vancomycin', 'Sulfamethoxazole'] },
        { t: 'Bactericidal, concentration-dependent', chips: ['Vancomycin', 'Aminoglycosides', 'Daptomycin', 'Quinolones', 'Metronidazole'] },
        { t: 'Bacteriostatic, time-dependent', chips: ['Tetracycline', 'Macrolide', 'Glycylcyclines', 'Linezolid'] },
        { t: 'Bacteriostatic, concentration-dependent', chips: ['Azithromycin'] },
        { t: 'Both properties', chips: ['Vancomycin', 'Azithromycin'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'The loading dose of colistin is never reduced for the kidney', d: 'It is 4 times the actual body weight in colistin based activity; only the maintenance dose follows the creatinine clearance bands.' },
        { t: 'Polymyxin B needs no adjustment at all', d: 'No dose adjustment for renal function and none for continuous renal replacement therapy.' },
        { t: 'Ertapenem is the carbapenem that spares Pseudomonas', d: 'In the figure every other carbapenem reaches Pseudomonas, ertapenem does not.' }
      ] }
  ]
},
60: {
  style: 'flow',
  map: { c: 'Critical care of burn patient', b: [
    { t: 'Why the burn patient dies', l: ['The inflammatory response to burn injury causes multiorgan failure', 'And early death without adequate resuscitation', 'Survival and a meaningful recovery depend on fluid, airway and timely burn care'] },
    { t: 'The two tracks of the figure', l: ['Medical: primary survey, burn assessment and fluid resuscitation', 'With multi-organ monitoring, microbiological surveillance and sepsis management', 'Then nutrition, then pain control', 'Surgical: hydrotherapy and escharotomy in the first days, debridement, autografting from day 7'] },
    { t: 'Primary survey, the table', l: ['Airway with cervical spine control, and signs of inhalation injury', 'Breathing: humidified oxygen, early intubation if compromised', 'Circulation: pulses, blood pressure, access, escharotomy for the tourniquet effect', 'Disability: the conscious state', 'Exposure: percentage burned, and avoid hypothermia', 'Brief history: allergy, past history, tetanus, drugs, last meal'] },
    { t: 'Airway at risk', l: ['Facial burn', 'Cough, stridor or wheezes', 'Oropharyngeal blister or edema', 'Hypoxia and hypercapnia', 'Circumferential neck burn'] },
    { t: 'Carbon monoxide', l: ['Suspected inhalational injury means suspected carbon monoxide poisoning', 'Assess with a cooximeter', 'Impaired consciousness comes from hypoxia, not from the burn alone'] },
    { t: 'Fluid, first 24 hours', l: ['Parkland: 4 ml/kg per percent burn, half in 8 hours, half in 16', 'Rule of 10: 10 times the percentage for 40 to 80 kg, plus 10 times the kilograms above 80', 'Modified brooks: 3 ml/kg per percent burn, for burns of 20 per cent or more'] },
    { t: 'Titration and colloid', l: ['Urine output sets the hourly rate, from minus 20 to plus 20 per cent', 'At 12 hours: infused volume above 250 ml/kg, urine under 0.5 ml/kg, MAP under 65', 'Then albumin 5% at 50, 100 or 150 ml per hour by burn size', 'Refractory shock: vasopressin, norepinephrine, calcium, hydrocortisone, missed injuries'] },
    { t: 'Children', l: ['Modified brooks 3 ml/kg per percent burn', 'Maintenance D5 0.45% sodium chloride by 4:2:1', 'The chapter example: 12 kg with 40 per cent, 90 then 45 ml per hour, plus 44 ml per hour'] },
    { t: 'Resuscitation endpoints', l: ['Arterial lactate every 4 hours until under 2 mmol/L', 'Urine output 30 to 50 ml per hour', 'Creatine kinase daily until under 2500 mcg/L in electrical injury', 'Hemoglobin not trending upward'] },
    { t: 'Nutrition', l: ['Indirect calorimetry first, a predictive equation when it is absent', 'Toronto equation in adults, Schoffield in children', 'Protein 1.5 to 2 g/kg a day', 'Copper, selenium, zinc, vitamins C, A and E, glutamine', 'Propranolol to cut hypermetabolism, heart rate down 15 to 20 per cent'] },
    { t: 'Pain', l: ['BSPAS and CPOT in adults, FLACC in non-verbal children, PAAT from 4 to 12 years', 'Background, procedural, breakthrough and chronic pain', 'Chronic means more than 6 months after healing, usually neuropathic'] },
    { t: 'Sepsis, the SSABC triggers', l: ['SOFA up 2 points or more', 'Lactate change above 2 mmol/L', 'Fever or hypothermia, platelet drop, urine output drop', 'KDIGO acute kidney injury stage 1 or more', 'Respiratory change, altered mental status, gut dysfunction', 'Wound appearance change, procalcitonin up 2 ng/ml'] },
    { t: 'Sepsis, prevention and tests', l: ['Barrier precautions, MRSA screening by unit rate', 'Wash the wound with running water at each dressing change', 'VAP bundles, topical antimicrobials until excision and coverage', 'No prophylactic systemic antibiotics, no selective gut decontamination', 'Blood cultures before antibiotics, and trends over single values'] },
    { t: 'Sepsis, treatment', l: ['Broad spectrum antibiotics in 1 hour for shock, 3 hours for sepsis', 'Chosen on antibiograms and the patient own cultures', 'Antifungal only with the listed risk factors', 'Reassess daily, procalcitonin as an adjunct to de-escalate', 'Monotherapy once sensitivities are known, about 1 week when responding', 'Source control within 1 hour: examine, excise, culture, remove lines'] },
    { t: 'Toxic shock and the inhalation burn', l: ['Toxic shock is missed because its signs are non-specific', 'Pyrexia, rash, diarrhea, irritability, hypotension, lymphopenia', 'Clindamycin, immunoglobulin, fresh frozen plasma', 'Inhalation: 100% oxygen, intubate on stridor or facial and neck burn', 'Bronchial wall above 3 mm, 2 cm distal to the carina, predicts pneumonia'] }
  ] },
  blocks: [
    { h: 'The first 24 hours, in order',
      flow: [
        'Primary survey, and intubate when the airway is compromised or at risk',
        'Suspect carbon monoxide in every inhalational injury, and measure it',
        'Start fluid from the time of the burn: Parkland in the adult, modified brooks in the child',
        'Titrate the hourly rate by urine output, and reassess at 12 hours',
        'Add albumin 5% or fresh frozen plasma when volume passes 250 ml/kg with persistent oliguria',
        'Escalate to vasopressin and norepinephrine when shock stays refractory',
        'Feed by the Toronto equation with 1.5 to 2 g/kg of protein, and treat pain by type'
      ] },
    { h: 'Fluids at a glance',
      groups: [
        { t: 'Parkland, adult', chips: ['4 ml/kg per percent burn', 'Half in the first 8 hours', 'Half in the next 16 hours'] },
        { t: 'Rule of 10', chips: ['10 times the percentage, for 40 to 80 kg', 'Plus 10 times the kilograms above 80 kg', 'A single bolus figure'] },
        { t: 'Modified brooks', chips: ['3 ml/kg per percent burn', 'Burns of 20 per cent or more', 'Half in 8 hours, half in 16'] },
        { t: 'Urine output bands', chips: ['Under 0.25: plus 20 per cent', '0.25 to 0.5: plus 10 per cent', '0.5 to 1: same rate', '1 to 2: minus 10 per cent', 'Above 2: minus 20 per cent'] },
        { t: 'Colloid trigger', chips: ['Volume above 250 ml/kg over 24 hours', 'Urine output under 0.5 ml/kg', 'MAP under 65 mmHg'] },
        { t: 'Albumin 5% rate', chips: ['30 to 49 per cent: 50 ml per hour', '50 to 69 per cent: 100 ml per hour', 'Above 70 per cent: 150 ml per hour'] }
      ] },
    { h: 'Sepsis in the burn patient',
      groups: [
        { t: 'Triggers', chips: ['SOFA up 2 points', 'Lactate change above 2 mmol/L', 'Temperature change', 'Platelet drop', 'Urine output drop', 'KDIGO stage 1', 'Respiratory change', 'Altered mental status', 'Gut dysfunction', 'Wound change', 'Procalcitonin up 2 ng/ml'] },
        { t: 'Prevention', chips: ['Barrier precautions', 'MRSA screening by unit rate', 'Running water at each dressing change', 'VAP bundle', 'Topical antimicrobials', 'No prophylactic systemic antibiotics'] },
        { t: 'Antibiotics', chips: ['1 hour in septic shock', '3 hours in sepsis', 'By antibiogram and own cultures', 'No routine antifungal', 'Monotherapy once known', 'About 1 week when responding'] },
        { t: 'Source control', chips: ['Examine the wound within 1 hour', 'Excise early if invasive', 'Tissue to culture', 'Remove non-essential lines'] },
        { t: 'Toxic shock', chips: ['Pyrexia, rash, diarrhea', 'Irritability, confusion', 'Hypotension, tachycardia', 'Lymphopenia', 'Clindamycin 20 to 40 mg/kg a day', 'Immunoglobulin 400 to 500 mg/kg once'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'The fluid clock starts at the time of the burn', d: 'Not at the time of arrival, and the half goes in over the first 8 hours.' },
        { t: 'An elevated white cell count is poorly indicative of sepsis in burns', d: 'Read trends, and treat procalcitonin as an adjunct, never alone.' },
        { t: 'Prophylactic systemic antibiotics do not prevent burn sepsis', d: 'They may select resistant organisms; topical antimicrobials cover the wound until excision.' },
        { t: 'Extubation needs a positive leak test', d: 'In addition to the standard extubation criteria.' }
      ] }
  ]
},
61: {
  style: 'flow',
  map: { c: 'Pain, agitation, and delirium', b: [
    { t: 'Why it matters', l: ['Critically ill adults have moderate to severe pain at rest and in procedures', 'Pain and anxiety in up to 70 per cent of ICU patients', 'Routine assessment guides every decision'] },
    { t: 'Risk factors', l: ['Postoperative pain', 'Procedural pain: line insertion, blood draw, femoral sheet removal', 'Respiratory exercises, mouth care, eye care, mobilization', 'Nasogastric tube, nursing care, extubation'] },
    { t: 'Choosing the pain tool', l: ['Awake: Numerical Rating Scale, Faces Pain Scale, Verbal Descriptor Scale', 'Sedated or ventilated: Behavior Pain Scale, non-intubated version, CPOT', 'Vital signs never alone'] },
    { t: 'the figure, the algorithm', l: ['Ask if the patient is comfortable', 'Then rate 0 to 10, with a visually enlarged scale if needed', 'No answer: behavior score, or interrupt the blocker if paralyzed', 'Reassess at 1 hour, then 1-2, 6-8 or 2-4 hourly by situation'] },
    { t: 'Opioids', l: ['The drug of choice', 'Infusion or scheduled doses beat on-demand dosing', 'PCA for the patient who can use it', 'Fentanyl and remifentanil for rapid control', 'Fentanyl, hydromorphone or remifentanil in instability or renal failure'] },
    { t: 'Non-opioids', l: ['Acetaminophen, nefopam, ketamine, lidocaine, neuropathic agents', 'As adjuvants, never as the whole plan', 'No routine NSAID: renal toxicity and wound bleeding'] },
    { t: 'Multimodal and epidural', l: ['Paracetamol with ketoprofen, plus a titrated opioid', 'Epidural for thoracic, upper and lower abdominal surgery', 'Bupivacaine or ropivacaine with fentanyl or sufentanil', '4 to 8 ml per hour, 8 to 15 in lower abdominal surgery'] },
    { t: 'Sedation order', l: ['Pain first, then sedation', 'Analgosedation: analgesia first or instead', 'Richmond score after pain control, start sedation above plus 1', 'Targeted light sedation, reassessed daily'] },
    { t: 'Sedative drugs', l: ['Propofol for rapid and frequent awakening', 'Midazolam only for short periods', 'Propofol or dexmedetomidine over benzodiazepines', 'Benzodiazepines for alcohol withdrawal', 'Triglycerides from day 2 of propofol'] },
    { t: 'Richmond scale', l: ['Plus 4 to plus 1 by observation', '0 to minus 3 by voice', 'Minus 4 and minus 5 by touch', 'Bispectral index when the scale cannot be used'] },
    { t: 'Delirium', l: ['Disturbance of consciousness with inattention, fluctuating', 'CAM-ICU and ICDSC are the tools', 'CAM-ICU at least twice daily', 'Not possible at minus 4 or minus 5'] },
    { t: 'Delirium treatment', l: ['No drug prevents it', 'No routine haloperidol, antipsychotic, statin or dexmedetomidine', 'Drugs only if the symptoms may harm the patient', 'The ABCDEF bundle is what is recommended', 'Fix sleep: earplugs, eye-shades, fewer examinations'] },
    { t: 'The antipsychotic table', l: ['Haloperidol 0.5 to 25 mg, high extrapyramidal risk', 'Quetiapine 12.5 to 50 mg, most sedating, least extrapyramidal', 'Olanzapine 2.5 to 20 mg, risperidone 0.5 to 3 mg, ziprasidone 5 to 40 mg'] },
    { t: 'ABCDEF', l: ['A: assess, prevent and manage pain', 'B: both awakening and breathing trials', 'C: choice of sedation', 'D: delirium monitoring and management', 'E: early mobility and exercise', 'F: family engagement and empowerment'] }
  ] },
  blocks: [
    { h: 'The order to work in',
      flow: [
        'Assess pain with the right tool for whether the patient can self-report',
        'Treat the pain first: opioid by infusion or schedule, with non-opioid adjuvants and no routine NSAID',
        'Then score sedation with the Richmond scale, and start a sedative only above plus 1',
        'Aim at the target score, and reduce the dose daily rather than deepen it',
        'Screen for delirium with the CAM-ICU at least twice daily',
        'Treat delirium without drugs: the ABCDEF bundle, early mobility, family, and sleep',
        'Use an antipsychotic only when the symptoms may harm the patient'
      ] },
    { h: 'Tools and thresholds',
      groups: [
        { t: 'Self-report', chips: ['Numerical Rating Scale', 'Faces Pain Scale', 'Verbal Descriptor Scale', '0 to 10, with a visually enlarged scale if needed'] },
        { t: 'Behavior tools', chips: ['Behavior Pain Scale for intubated', 'Behavior Pain Scale for non-intubated', 'Critical-Care Pain Observation Tool', 'Treat at 5 or more, and 3 or more'] },
        { t: 'Sedation', chips: ['Richmond Agitation-Sedation Scale', 'Start sedation above plus 1', 'Target light sedation', 'Bispectral index if the scale cannot be used'] },
        { t: 'Delirium', chips: ['CAM-ICU at least twice daily', 'ICDSC as the alternative', 'Stop at minus 4 or minus 5', 'Feature 1 onset, 2 inattention, 3 consciousness, 4 thinking'] },
        { t: 'Pain thresholds in the figure', chips: ['Behavior score 5 or more', 'CPOT 3 or more', 'Visual analogue 3 or more', 'Numerical rating 4 or more'] }
      ] },
    { h: 'Doses to keep in mind',
      groups: [
        { t: 'Fentanyl', chips: ['Bolus 50 to 200 micrograms', 'Infusion 0.05 to 0.08 micrograms/kg/min', 'PCA bolus 20 to 50 micrograms', 'Lockout 5 to 10 minutes'] },
        { t: 'Morphine', chips: ['Bolus 2.5 to 10 mg', 'Infusion 0.8 to 2.5 mg per hour', 'PCA bolus 0.5 to 2.5 mg', 'Lockout 15 minutes'] },
        { t: 'Paracetamol', chips: ['650 mg every 4 hours to 1 g every 6 hours', 'Maximum 4 g a day', 'With ketoprofen 50 to 100 mg every 12 hours'] },
        { t: 'Propofol', chips: ['Bolus 0.2 to 2 mg/kg', 'Infusion 50 to 200 micrograms/kg/min', 'Triglycerides from day 2', 'Count the fat calories'] },
        { t: 'Dexmedetomidine', chips: ['1 microgram/kg over 10 minutes', '0.2 to 0.7 micrograms/kg/hour', 'No accumulation'] }
      ] },
    { h: 'Rules not to miss',
      callouts: [
        { t: 'Vital signs are not a pain scale', d: 'Neither are observational scales built on vital signs; use them never alone.' },
        { t: 'Pain before sedation, always', d: 'An agitated patient may simply be in pain, and deepening sedation hides it.' },
        { t: 'No routine NSAID in the critically ill', d: 'Renal toxicity and surgical wound bleeding are the reasons given.' },
        { t: 'No drug prevents delirium', d: 'The ABCDEF bundle is the recommended strategy, with sleep control as part of it.' }
      ] }
  ]
},
62: {
  style: "flow",
  map: {
    c: "Critical care oncology",
    b: [
      { t: "The principle",
        l: [
          "Patients with cancer may need ICU care at some point in their illness",
          "The commonest cancers here are leukemia, lymphoma and lung cancer",
          "Every organ system can be the reason for admission"
        ] },
      { t: "The brain: altered mental status",
        l: [
          "The most common CNS presentation in the cancer patient",
          "Five cause groups: mass lesion, metabolic, seizures, leukostasis, infection",
          "Work through the groups before the scan"
        ] },
      { t: "Mass lesion and metabolic causes",
        l: [
          "Mass: primary CNS tumour, metastasis, cerebral hemorrhage, brain abscess",
          "Metabolic: hypercalcemia, hyponatremia, hypomagnesemia, hypoglycemia, uremia",
          "Also hyperglycemia such as hyperosmolar nonketotic acidosis, and Wernicke's encephalopathy"
        ] },
      { t: "Leukostasis in the brain",
        l: [
          "White cell count above 100,000 per cubic millimetre",
          "Blurred vision, dizziness, ataxia, stupor or coma",
          "Or an intracranial hemorrhage",
          "A hematological emergency, not a neurological one alone"
        ] },
      { t: "Working up and treating the brain",
        l: [
          "Arterial blood gases, serum electrolytes, CT or MRI brain, lumbar puncture",
          "Raised pressure: corticosteroids, hyperosmolar therapy, neurosurgery",
          "Seizure: correct the metabolic cause or hypoxemia, anticonvulsant",
          "Metastasis: corticosteroids, radiotherapy, surgical excision",
          "Leukapheresis for symptomatic leukocytosis, and treat hydrocephalus"
        ] },
      { t: "The lung",
        l: [
          "Lungs involved commonly, 75 to 90 per cent of complications infective",
          "Non-infectious: chemotherapy such as bleomycin, thoracic irradiation, resections",
          "Ventilation for respiratory failure carries a 75 per cent mortality"
        ] },
      { t: "Reading the chest film",
        l: [
          "Localized infiltrates: bacterial infection",
          "Diffuse bilateral: opportunistic infection, treatment-induced injury, lymphatic spread",
          "Bilateral perihilar with rapid weight gain: fluid overload"
        ] },
      { t: "After bone marrow transplantation",
        l: [
          "Bacterial pneumonia",
          "Cytomegalovirus pneumonia, the majority of interstitial pneumonitides",
          "Bronchiolitis obliterans syndrome, graft versus host disease of the lung",
          "Pulmonary hypertension and diffuse alveolar hemorrhage"
        ] },
      { t: "Drug-induced lung injury",
        l: [
          "Alkylating agents: cyclophosphamide, carmustine, chlorambucil, melphalan, busulfan",
          "Antimetabolites: methotrexate, azathioprine",
          "Antitumour antibiotics: bleomycin, mitomycin; alkaloids: vincristine",
          "Forms: ARDS, chronic pneumonitis and fibrosis, hypersensitivity pneumonitis",
          "Tests: blood count, gases, sputum and blood culture, PCR, CT chest"
        ] },
      { t: "Treating leukostasis",
        l: [
          "Myeloblasts above 50,000: reduce the total count to 20 to 60 per cent within hours",
          "Leukapheresis",
          "Daunorubicin, cytosine arabinoside or hydroxyurea",
          "Hydration, allopurinol and urine alkalinization against urate nephropathy",
          "Hemodynamic monitoring; in ARDS, volume, inotropes and oxygen"
        ] },
      { t: "The heart: tamponade and muscle",
        l: [
          "Tamponade: metastatic or primary pericardial tumour, postirradiation fibrosis, encasement",
          "Anthracyclines: doxorubicin, daunorubicin",
          "Mitoxantrone above 100 to 140 mg per square metre",
          "Cyclophosphamide above 100 to 120 mg/kg over 2 days",
          "Busulfan: endocardial fibrosis; mitomycin C and interferons also injure",
          "Radiation: dose-dependent restrictive cardiomyopathy"
        ] },
      { t: "Dysrhythmias",
        l: [
          "Anthracyclines: unrelated to cumulative dose, hours or days later",
          "Supraventricular tachycardia, complete heart block, ventricular tachycardia",
          "Doxorubicin may prolong the QT interval",
          "Amsacrine: ventricular dysrhythmias",
          "Taxol: bradycardia, and ventricular tachycardia with cisplatin"
        ] },
      { t: "Superior vena cava syndrome",
        l: [
          "95 per cent extrinsic compression by mediastinal malignancy",
          "Small cell bronchogenic carcinoma 48 per cent, lymphoma 21 per cent",
          "Dyspnea worse supine or leaning forward, tachypnea, airway obstruction",
          "Raised intracranial pressure signs, dysphagia, hoarseness",
          "Neck vein distention, facial plethora, tortuous veins above the rib margin",
          "Death from airway obstruction or intracranial hemorrhage; thrombosis in 30 per cent",
          "ECG and echocardiography; radiotherapy is the mainstay"
        ] },
      { t: "Neutropenic enterocolitis",
        l: [
          "Ileocecal syndrome or typhlitis, in hematologic malignancy",
          "Leukemia most common, incidence 10 to 40 per cent, on chemotherapy",
          "Mucosal ulceration and necrosis of ileum, cecum or ascending colon",
          "Distention, right-sided tenderness, watery diarrhea, fever, neutropenia",
          "Plain film: ileus, distended cecum, pneumatosis coli; CT: thickened wall with air",
          "Nutrition, nasogastric suction, broad-spectrum antibiotics",
          "Surgery for perforation, bleeding, abscess, uncontrolled sepsis, no improvement in 2 to 3 days"
        ] },
      { t: "Hypercalcemia",
        l: [
          "The most common metabolic abnormality of cancer patients, 10 per cent",
          "With or without bone metastases",
          "From the malignancy 4 per cent, other causes 77 per cent",
          "Vitamin D intoxication 16 per cent, coexistent hyperparathyroidism 2 per cent",
          "Lethargy, confusion, stupor and coma above 13 mg/dL",
          "Hallucinations, psychosis, weakness, decreased reflexes"
        ] },
      { t: "Tumour lysis syndrome",
        l: [
          "Rapid lysis of a large burden of an exquisitely chemosensitive tumour",
          "Burkitt's and non-Hodgkin's lymphoma, acute leukemias, chronic myelogenous leukemia",
          "Spontaneous or after chemotherapy, radiation, glucocorticoids, tamoxifen, interferon",
          "Hyperkalemia, hypocalcemia, hyperuricemia",
          "Hydration, diuretics or renal-dose dopamine, urine alkalinization, allopurinol",
          "Dialysis at potassium 6, uric acid 10, phosphorus 10 or rising fast, or fluid overload"
        ] },
      { t: "SIADH and hypoglycemia",
        l: [
          "Inappropriate antidiuretic hormone in 1 to 2 per cent of cancer patients",
          "Small cell lung carcinoma, prostatic, pancreatic, ureteral, bladder carcinoma",
          "Hypoglycemia from insulinomas, benign insulin-secreting islet cell tumours",
          "And from non-islet cell tumours: mesothelioma, fibrosarcoma, hepatoma, adrenocortical carcinoma",
          "Also leukemia, lymphoma, pseudomyxoma and pheochromocytoma"
        ] }
    ]
  },
  blocks: [
    { h: "The first hours in a cancer patient who has just deteriorated",
      flow: [
        "Look at the white cell count and the platelet count before anything else: they change the whole differential",
        "If the patient is confused, walk the five CNS groups: mass, metabolic, seizure, leukostasis, infection",
        "Send arterial blood gases, serum electrolytes, and CT or MRI brain; do a lumbar puncture when it is safe",
        "If the white cell count is above 100,000, treat leukostasis: hydrate, allopurinol, alkalinize the urine, and call for leukapheresis and chemotherapy",
        "If the calcium is above 13 mg/dL, treat the hypercalcemia and look for its cause",
        "If the potassium is 6 or the uric acid 10 after chemotherapy, arrange haemodialysis for tumour lysis",
        "Read the chest film by pattern, and culture everything before antibiotics",
        "If the abdomen is tender on the right with fever and neutropenia, treat neutropenic enterocolitis and watch for the surgical indications"
      ] },
    { h: "Thresholds that decide an action",
      groups: [
        { t: "White cells", chips: [
          "Leukostasis defined above 100,000/mm3",
          "Myeloblasts above 50,000: treat promptly",
          "Target 20 to 60 per cent of the count within hours"
        ] },
        { t: "Tumour lysis dialysis", chips: [
          "Potassium 6 mEq/L or more",
          "Uric acid 10 mg/dL or more",
          "Phosphorus 10 mg/dL or more, or rising rapidly",
          "Fluid overload"
        ] },
        { t: "Calcium", chips: [
          "Stupor and coma above 13 mg/dL",
          "The most common metabolic abnormality at 10 per cent",
          "Due to the malignancy in only 4 per cent"
        ] },
        { t: "Cardiotoxic doses", chips: [
          "Mitoxantrone above 100 to 140 mg per square metre",
          "Cyclophosphamide above 100 to 120 mg/kg over 2 days",
          "Busulfan in the conventional oral daily dose"
        ] },
        { t: "Mortality", chips: [
          "75 to 90 per cent of pulmonary complications are infective",
          "75 per cent mortality on mechanical ventilation",
          "Small cell lung cancer 48 per cent of vena cava obstruction",
          "Lymphoma 21 per cent"
        ] }
      ] },
    { h: "Who gets which emergency",
      groups: [
        { t: "Leukemia", chips: [
          "Leukostasis",
          "Neutropenic enterocolitis, incidence 10 to 40 per cent",
          "Tumour lysis after induction"
        ] },
        { t: "Lymphoma", chips: [
          "Tumour lysis, classically Burkitt's",
          "Mediastinal mass with vena cava obstruction"
        ] },
        { t: "Lung cancer", chips: [
          "Small cell carcinoma and inappropriate antidiuretic hormone",
          "Small cell carcinoma and vena cava obstruction",
          "Post-obstructive pneumonia"
        ] },
        { t: "Any cancer on chemotherapy", chips: [
          "Febrile neutropenia and bacterial pneumonia",
          "Drug-induced lung injury",
          "Anthracycline cardiomyopathy",
          "Hypercalcemia"
        ] }
      ] },
    { h: "Rules not to miss",
      callouts: [
        { t: "The white cell count is a vital sign here", d: "Above 100,000 means leukostasis, and above 50,000 myeloblasts means treat within hours, not tomorrow." },
        { t: "A localized infiltrate is bacterial until proven otherwise", d: "Diffuse bilateral disease is the opportunistic and treatment-induced pattern, and perihilar disease with weight gain is fluid." },
        { t: "Ventilation is not a neutral decision", d: "Respiratory failure needing mechanical ventilation carries a 75 per cent mortality in these patients." },
        { t: "Right-sided abdominal pain with fever and neutropenia is typhlitis", d: "Treat it medically first, and operate for perforation, bleeding, abscess, uncontrolled sepsis, or no improvement after 2 to 3 days." },
        { t: "Give the allopurinol before the chemotherapy, not after", d: "It decreases the formation of uric acid, so it cannot undo what is already there; the dialysis criteria are the safety net." }
      ] }
  ]
},
63: {
  style: "flow",
  map: {
    c: "Critical care ultrasound",
    b: [
      { t: "What this chapter is",
        l: [
          "The bedside probe, read by the intensivist",
          "Carried by six tables and figures, not by paragraphs",
          "Four questions: is the right ventricle failing, is there tamponade, what type of shock, will fluid help"
        ] },
      { t: "Right ventricular size, the table",
        l: [
          "Relative size, standard apical 4 chamber at end diastole",
          "Normal RV/LV area ratio 0.6 or less",
          "Moderate dilatation 0.6 to 1.0, severe above 1.0",
          "Diameter: base above 41 mm, mid cavity above 35 mm, base to apex above 83 mm",
          "Avoid foreshortening the right ventricle and avoid opening up the aortic valve"
        ] },
      { t: "Right ventricular wall, the table",
        l: [
          "Subcostal view, end diastole, 2D or M-mode",
          "Decrease the depth and avoid epicardial fat",
          "5 mm means hypertrophy from chronic pressure overload, pulmonary hypertension"
        ] },
      { t: "Right ventricular function, the table",
        l: [
          "Fractional area change below 35 per cent is dysfunction",
          "End diastolic area minus end systolic area, over end diastolic area",
          "Trace the endocardial border beneath the trabeculation, valve leaflet included",
          "Tricuspid annular plane systolic excursion below 1.7 cm is abnormal",
          "Pulsed tissue Doppler S' below 9.5 cm/s is abnormal"
        ] },
      { t: "Pericardial effusion, the table",
        l: [
          "Small: under 100 ml, posterior only, under 1 cm",
          "Moderate: 100 to 500 ml, anterior and posterior, 1 to 2 cm",
          "Large: above 500 ml, anterior and posterior, above 2 cm",
          "The space is looked for in both systole and diastole"
        ] },
      { t: "Tamponade, the table",
        l: [
          "Right atrial systolic collapse: apical 4 chamber and subcostal",
          "Right ventricular diastolic collapse: apical 4 chamber, parasternal long and short axis",
          "Inspiration fills the right ventricle and empties the left",
          "Expiration does the reverse",
          "A plethoric inferior vena cava with under 50 per cent collapse"
        ] },
      { t: "Naming shock, the figure",
        l: [
          "Systolic pressure below 90 mmHg, or mean below 65 mmHg",
          "Shock index above 0.9 in trauma",
          "With organ dysfunction, increased capillary refill time, and lactate"
        ] },
      { t: "The shock algorithm",
        l: [
          "Tamponade findings mean obstructive shock",
          "Right ventricular strain with a paradoxical septum also means obstructive shock",
          "Ejection fraction below 40 per cent with a wet lung and VTI below 15 cm: cardiogenic",
          "Ejection fraction below 40 per cent with a dry lung and VTI 18 cm or more: septic cardiomyopathy",
          "Normal left ventricle with free fluid and a collapsed vena cava: hypovolemic",
          "Normal left ventricle with a variable vena cava and a sepsis source: septic"
        ] },
      { t: "Heart-lung interaction, the figure",
        l: [
          "Positive pressure ventilation drives the cyclic change",
          "Inspiration: right ventricular preload down, left ventricular preload up",
          "Expiration: right ventricular preload up, left ventricular preload down",
          "The stroke volume swings with the ventilator, and that swing is the test"
        ] },
      { t: "The two variation tests",
        l: [
          "Vena cava distensibility, D maximum minus D minimum over the mean, 12 per cent or more",
          "Aortic velocity variation, same formula on velocity, 15 per cent or more",
          "Aortic velocity is read in the apical 5 chamber view with a phased array probe",
          "Limitations: low heart rate to respiratory rate ratio, irregular rhythm, low tidal volume",
          "Also raised abdominal pressure, an open thorax, spontaneous breathing"
        ] },
      { t: "Preload challenges",
        l: [
          "Passive leg raising from the semi-recumbent position",
          "Stroke volume change measured in 60 to 90 seconds",
          "Velocity time integral of 10 per cent or more",
          "Mini fluid challenge: 150 ml over 60 seconds",
          "Velocity time integral of 12 per cent or more"
        ] },
      { t: "Will fluid help, the figure",
        l: [
          "Collapsed cava under 1.5 cm: give fluid",
          "Normal 1.5 to 2.5 cm: ask about ventilation",
          "Intubated and passive: give fluid; triggering or not intubated: intermediate",
          "Distended and non-varying above 2.5 cm: no fluid",
          "Exception: tamponade and pulmonary hypertension may still respond",
          "Distensibility above 18 per cent is the figure's number"
        ] },
      { t: "Are fluids safe",
        l: [
          "A lines: likely safe, give fluid",
          "Consolidation: caution, consider fluid",
          "Some B lines: caution, consider fluid",
          "Diffuse bilateral B lines: no, hold fluid"
        ] },
      { t: "Trauma scan, the figure",
        l: [
          "Morison pouch and right costophrenic angle",
          "Perisplenic view and left costophrenic angle",
          "Pericardium",
          "Douglas pouch",
          "Pleura"
        ] }
    ]
  },
  blocks: [
    { h: "The order to put the probe on",
      flow: [
        "Ask the question first: is the right ventricle failing, is there a tamponade, what type of shock, or will fluid help",
        "For the right ventricle, take the apical 4 chamber at end diastole and compare the areas, then measure the diameters",
        "Take the subcostal view at end diastole for wall thickness, with the depth down and epicardial fat out",
        "For function, do fractional area change, tricuspid annular plane systolic excursion and S'",
        "For the pericardium, look in systole and diastole, anterior and posterior, and measure the space in centimetres",
        "For tamponade, look for right atrial systolic collapse, right ventricular diastolic collapse, respiratory inflow variation and a plethoric vena cava",
        "For the shock type, follow the figure from tamponade to right ventricular strain to ejection fraction to normal function",
        "For fluid, read the vena cava size, then the ventilation status, then the lung pattern"
      ] },
    { h: "Cut-offs that decide a decision",
      groups: [
        { t: "Right ventricle", chips: [
          "RV/LV ratio above 1.0 severe",
          "Base above 41 mm, mid above 35 mm, apex above 83 mm",
          "Wall 5 mm means hypertrophy",
          "FAC below 35 per cent",
          "TAPSE below 1.7 cm",
          "S' below 9.5 cm/s"
        ] },
        { t: "Pericardium", chips: [
          "Small under 100 ml, under 1 cm",
          "Moderate 100 to 500 ml, 1 to 2 cm",
          "Large above 500 ml, above 2 cm",
          "Collapse and respiratory variation make the tamponade"
        ] },
        { t: "Fluid responsiveness", chips: [
          "Vena cava distensibility 12 per cent or more",
          "Aortic velocity variation 15 per cent or more",
          "Passive leg raising 10 per cent or more",
          "Mini fluid challenge 12 per cent or more",
          "Distensibility box in the algorithm 18 per cent"
        ] },
        { t: "Vena cava size", chips: [
          "Collapsed under 1.5 cm",
          "Normal 1.5 to 2.5 cm",
          "Distended above 2.5 cm, non-varying",
          "Plethoric with under 50 per cent collapse in tamponade"
        ] }
      ] },
    { h: "Which finding means which shock",
      groups: [
        { t: "Obstructive", chips: [
          "Tamponade findings",
          "Dilated right ventricle with a paradoxical septum",
          "Distended vena cava"
        ] },
        { t: "Cardiogenic", chips: [
          "Ejection fraction below 40 per cent",
          "Wet lung",
          "VTI below 15 cm"
        ] },
        { t: "Septic cardiomyopathy", chips: [
          "Ejection fraction below 40 per cent",
          "Dry lung",
          "VTI 18 cm or more"
        ] },
        { t: "Hypovolemic", chips: [
          "Normal left ventricle",
          "Free fluid on the trauma scan",
          "Collapsed vena cava"
        ] },
        { t: "Septic", chips: [
          "Normal left ventricle",
          "A source of sepsis to find",
          "Variable sized vena cava"
        ] }
      ] },
    { h: "Rules not to miss",
      callouts: [
        { t: "Every right heart measurement is taken at end diastole", d: "The tables say it three times: apical 4 chamber for the areas, subcostal for the wall, and the same moment in the cycle for each." },
        { t: "A big effusion is not a tamponade", d: "Size comes from the table and tamponade from the table: the collapse and the respiratory variation are what make it." },
        { t: "The respiratory variation test needs a passive, ventilated patient", d: "Spontaneous breathing, an irregular rhythm, a low tidal volume and an open thorax are all listed as limitations." },
        { t: "The lung decides safety, not the vena cava", d: "The vena cava says whether fluid will help; the lung pattern says whether it can be given safely." },
        { t: "Two different distensibility numbers live in this chapter", d: "12 per cent is the responsiveness cut off in the figure, and 18 per cent is the box in the fluid algorithm of the figure; keep them apart." }
      ] }
  ]
},
35: {
 "style": "flow",
 "map": {
  "c": "Management of diabetic keto-acidosis (DKA) and hyperosmolar hyperglycemic state (HHS)",
  "b": [
   {
    "t": "What this chapter is",
    "l": [
     "Two hyperglycemic emergencies on one spine",
     "DKA is defined by ketones and acid, HHS by glucose and osmolality",
     "The chapter is carried by the figure, the DKA management protocol",
     "One figure for each state, plus one paragraph of special groups"
    ]
   },
   {
    "t": "Diagnosis of DKA",
    "l": [
     "Ketonemia above 3.0 mmol/L, or urine ketones more than 2+",
     "Blood glucose above 200 mg/dL, or known diabetes mellitus",
     "Bicarbonate below 15.0 mmol/L and/or venous pH below 7.3",
     "All the protocol's criteria must be present"
    ]
   },
   {
    "t": "Severity of DKA",
    "l": [
     "One or more finding is enough to call it severe",
     "Ketones above 6, bicarbonate below 5, pH below 7.0",
     "Potassium under 3.5 on admission",
     "Glasgow coma scale below 12 or abnormal AVPU",
     "Systolic below 90, pulse above 100 or below 60, anion gap above 12"
    ]
   },
   {
    "t": "Laboratory investigation",
    "l": [
     "Blood ketones and capillary blood glucose",
     "Creatinine and urea, electrolytes, venous blood gases",
     "Full blood count, blood cultures, ECG, continuous cardiac monitoring",
     "Chest radiograph if clinically indicated",
     "Urinalysis and culture"
    ]
   },
   {
    "t": "Who goes to the ICU",
    "l": [
     "Younger, elderly or pregnant people",
     "Heart, lung or liver failure",
     "Severe DKA: pH below 7.1, bicarbonate below 5, ketones above 6",
     "Potassium below 3.5, anion gap above 16, coma scale below 12"
    ]
   },
   {
    "t": "Fluid resuscitation",
    "l": [
     "0 to 60 min: 500 cc of 0.9% NaCl stat until systolic above 90",
     "Then 1000 ml of 0.9% NaCl over 1 hour",
     "1 to 6 hrs: 500 ml/hr twice, then 250 ml/hr for 4 hrs",
     "6 to 12 hrs: 250 ml/hr for 4 hrs, then 125 ml/hr for 6 hrs",
     "Consult if the DKA persists beyond 12 hrs"
    ]
   },
   {
    "t": "Insulin therapy",
    "l": [
     "Weight based, from the table",
     "0.1 unit/hr while glucose is above 250",
     "0.05 unit/hr once glucose is below 250",
     "60 to 69 kg gives 6 or 3 units/hr, above 150 kg gives 15 or 7.5"
    ]
   },
   {
    "t": "Potassium",
    "l": [
     "Above 5.5: no replacement",
     "3.5 to 5.5: 20 to 30 mmol/L/hr",
     "Below 3.5: 40 mmol/L/hr"
    ]
   },
   {
    "t": "Sodium and glucose",
    "l": [
     "Corrected sodium equals current Na plus 0.016 times glucose minus 100",
     "Consider 0.45% NaCl after initial resuscitation if corrected Na is above 140",
     "Below 250 mg/dL start D10% at 125 ml/hr and cut insulin to 0.05 unit/hr"
    ]
   },
   {
    "t": "Inadequate response",
    "l": [
     "Bicarbonate not rising by 3 mmol/L",
     "Glucose not falling by 50 mg/dL",
     "Capillary ketones not falling by 0.5 mmol/hr",
     "Check the infusion pump, then add 1 unit/hr until the target"
    ]
   },
   {
    "t": "Resolution and handover",
    "l": [
     "Ketones below 0.3 mmol/L and venous pH above 7.3",
     "Do not rely on urinary ketone clearance",
     "Eating and drinking: subcutaneous insulin, keep the drip 30 minutes after it",
     "Not eating: variable rate intravenous insulin as per local guideline"
    ]
   },
   {
    "t": "Special groups",
    "l": [
     "Hemodialysis: insulin, fluid and potassium needs all lower",
     "Heart failure: less fluid, ultrasound may guide it",
     "Young patient: brain edema risk, avoid flooding and avoid a glucose fall above 70 mg/dL"
    ]
   },
   {
    "t": "Diagnosis of HHS",
    "l": [
     "Hypovolemia",
     "Glucose 500 mg/dL or more",
     "Ketones under 3, urine 2+ or less, pH above 7.3, bicarbonate above 15",
     "Osmolality usually 320 mosmol/kg or more"
    ]
   },
   {
    "t": "Severe HHS",
    "l": [
     "Osmolality above 350, sodium above 160",
     "pH below 7.1, potassium under 3.5 or above 6",
     "Coma scale below 12, systolic below 90, pulse above 100 or below 60",
     "Anion gap above 12, creatinine above 2 mg/dL"
    ]
   },
   {
    "t": "Treating HHS",
    "l": [
     "Resuscitation as in DKA, with one change",
     "Insulin started at a fixed 0.05 unit/hr",
     "Higher volume may be needed",
     "Glucose must not fall faster than 70 mg/dL, because of cerebral edema"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "The numbers to carry",
   "flow": [
    "Ketones 3 to diagnose, 6 to call it severe",
    "Bicarbonate 15 to diagnose, 5 to call it severe",
    "pH 7.3 to diagnose, 7.0 to call it severe",
    "Potassium 3.5 is both a severity finding and a 40 mmol/hr replacement trigger",
    "Glucose 250 mg/dL is where insulin halves and D10% starts",
    "30 minutes is the overlap before the drip comes down"
   ]
  },
  {
   "h": "DKA against HHS, side by side",
   "flow": [
    "DKA: ketones high, pH low, glucose above 200",
    "HHS: ketones low, pH normal, glucose 500 or more, osmolality 320 or more",
    "DKA insulin is weight based, HHS insulin is a fixed 0.05 unit/hr",
    "HHS needs more fluid and a slower glucose fall"
   ]
  },
  {
   "h": "What goes wrong",
   "flow": [
    "Not checking the pump before raising the insulin",
    "Stopping the drip without the 30 minute overlap",
    "Trusting urine ketones for resolution",
    "Cooling the glucose faster than 70 mg/dL in HHS",
    "Flooding the young patient, who is at risk of brain edema"
   ]
  },
  {
   "h": "One line on each figure",
   "flow": [
    "the figure is the whole protocol: diagnosis, ICU, fluids, insulin, potassium, sodium, response, resolution, special groups",
    "the table and the figure belong to the thyroid chapter that follows, not here"
   ]
  }
 ]
},
"36": {
 "style": "flow",
 "map": {
  "c": "Management of Thyroid dysfunction",
  "b": [
   {
    "t": "What this chapter is",
    "l": [
     "One axis, then two emergencies",
     "The axis: hypothalamus, pituitary, thyroid, peripheral tissue",
     "Hyperthyroidism and hypothyroidism are read off TSH and T4",
     "Two emergencies: myxedema coma and thyroid storm",
     "Carried by the figure, the table and the figure"
    ]
   },
   {
    "t": "General principles",
    "l": [
     "TRH from the hypothalamus stimulates the anterior pituitary",
     "The pituitary releases TSH",
     "TSH makes the thyroid release T4 and T3",
     "T4 becomes the active T3 in the peripheral tissues"
    ]
   },
   {
    "t": "Diagnosing the two directions",
    "l": [
     "Hyperthyroidism: low TSH and high T4",
     "Palpitations, nervousness, insomnia, diarrhea, heat intolerance, exophthalmos, hair loss, itching",
     "Hypothyroidism: high TSH and low T4",
     "Lethargy, memory loss, weight gain, cold intolerance, depression"
    ]
   },
   {
    "t": "Non-thyroidal illness syndrome",
    "l": [
     "Decreased T3 and T4, with TSH normal to slightly decreased",
     "Also called euthyroid syndrome or low T3 syndrome",
     "It is the illness, not the gland",
     "It is why the sick patient's numbers can mislead"
    ]
   },
   {
    "t": "Decreased TSH branch, the figure",
    "l": [
     "Free T4 low: central hypothyroidism or NTIS",
     "Free T4 normal, T3 normal: subclinical hyperthyroidism or NTIS",
     "Free T4 normal, T3 elevated: T3 toxicosis",
     "Free T4 elevated: hyperthyroidism"
    ]
   },
   {
    "t": "Increased TSH branch, the figure",
    "l": [
     "Free T4 low: primary hypothyroidism",
     "Free T4 normal: subclinical hypothyroidism",
     "Free T4 elevated: TSH secreting tumor"
    ]
   },
   {
    "t": "Myxedema coma, the diagnosis",
    "l": [
     "A clinical diagnosis",
     "Low total and free T4 with high TSH",
     "Dilutional hyponatremia",
     "High total CK with normal MB fraction, high LDH"
    ]
   },
   {
    "t": "The features printed with it",
    "l": [
     "Hypotension, coarse dry skin, myxedema facies",
     "Hypoglycemia",
     "Atonic gastrointestinal tract, atonic bladder",
     "Pleural, pericardial and peritoneal effusions"
    ]
   },
   {
    "t": "Where and how it is treated",
    "l": [
     "A medical emergency, managed in an ICU setting",
     "Supportive care with ventilatory and hemodynamic support",
     "Rewarming, correction of hyponatremia and hypoglycemia",
     "Treat the precipitating incident",
     "Give thyroid hormone"
    ]
   },
   {
    "t": "the table, supportive care",
    "l": [
     "Assisted ventilation and hemodynamic support",
     "Passive rewarming, avoid active heating",
     "Intravenous glucose; water restriction or hypertonic saline",
     "Hydrocortisone IV 100 mg every 8 hours",
     "Treat the precipitant, avoid all CNS-acting medications"
    ]
   },
   {
    "t": "the table, the hormone",
    "l": [
     "T4 200 to 300 mg loading IV",
     "Up to 500 mg IV in the first 24 hours",
     "And or T3 12.5 mg IV every 6 hours"
    ]
   },
   {
    "t": "the figure, blocking the storm",
    "l": [
     "Block synthesis: carbimazole, or PTU 600 to 1000 mg then 200 to 250 mg every 4 hours",
     "Block release: Lugol, potassium iodide, IV ipodate",
     "Block the circulating hormone: bile acid sequestration, cholestyramine up to 4 g every 6 hours",
     "Block conversion: hydrocortisone 100 mg then three times a day, or dexamethasone 2 mg every 6 hours"
    ]
   },
   {
    "t": "the figure, support and control",
    "l": [
     "Oxygen and a cardiac monitor, IV saline with dextrose if the sugar is low",
     "External cooling, paracetamol 650 mg every 6 to 8 hours",
     "Avoid aspirin, it releases thyroxine from protein binding sites"
    ]
   },
   {
    "t": "the figure, the beta blocker",
    "l": [
     "Propranolol 60 to 80 mg every 4 hours orally",
     "Propranolol 1 to 2 mg slow IV boluses, repeated every 10 to 15 minutes",
     "Esmolol 500 micrograms per kilogram bolus, then 50 to 200 per minute"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "The axis in one line",
   "flow": [
    "Hypothalamus makes TRH",
    "Anterior pituitary makes TSH",
    "Thyroid makes T4 and T3",
    "Peripheral tissue turns T4 into T3",
    "TSH moves opposite to the thyroid's own output, except in the pituitary tumor"
   ]
  },
  {
   "h": "The two emergencies against each other",
   "flow": [
    "Myxedema coma: cold, slow, hypotensive, hyponatremic, hypothermic",
    "Thyroid storm: hot, fast, agitated, tachycardic, in failure",
    "Myxedema coma replaces hormone, thyroid storm blocks it",
    "Myxedema coma warms passively, thyroid storm cools actively",
    "Myxedema coma avoids sedation, thyroid storm sedates nothing either, both watch the airway"
   ]
  },
  {
   "h": "What goes wrong",
   "flow": [
    "Actively heating the myxedema patient",
    "Giving free water for a dilutional hyponatremia",
    "Reading a low T3 in a sick patient as hypothyroidism",
    "Using aspirin to bring the temperature down in a storm",
    "Forgetting the precipitant in either emergency"
   ]
  },
  {
   "h": "One line on each figure and table",
   "flow": [
    "the figure: start at TSH, then free T4, then T3 only when the free T4 is normal and the TSH is low",
    "the table: supportive box first, hormone box second",
    "the figure: four blocks on the right, symptom panels on the left"
   ]
  }
 ]
},
"37": {
 "style": "flow",
 "map": {
  "c": "Prophylaxis of venous thromboembolism",
  "b": [
   {
    "t": "What this chapter is",
    "l": [
     "One balance: clot risk against bleed risk",
     "Two scores for clot risk, one for bleed risk",
     "A protocol for the medical patient, one for the surgical patient",
     "Then orthopedics, trauma, special populations, and how long to continue"
    ]
   },
   {
    "t": "The governing principles",
    "l": [
     "Critically ill patients are a heterogeneous group",
     "The risk of VTE is balanced against the bleeding risk",
     "Padua in the medically ill, Caprini in the surgical patient",
     "Padua 4 or more, Caprini 5 or more, both mean high risk",
     "D-dimer above twice the upper limit alone marks high risk",
     "IMPROVE bleed score 7 or more means high bleeding risk"
    ]
   },
   {
    "t": "Choosing the method",
    "l": [
     "High clot risk and low bleed risk: pharmacological",
     "High bleed risk or contraindication: mechanical, which is intermittent pneumatic compression",
     "Mechanical is the routine answer while the drug cannot be given"
    ]
   },
   {
    "t": "Padua, the three point items",
    "l": [
     "Previous VTE",
     "Reduced mobility, bed rest for at least 3 days",
     "Thrombophilic condition",
     "Active cancer"
    ]
   },
   {
    "t": "Padua, the rest",
    "l": [
     "Recent trauma or surgery within 1 month: 2",
     "Age 70 or more, heart or respiratory failure, acute MI or stroke: 1 each",
     "Acute infection or rheumatologic disorder, BMI 30 or more: 1 each"
    ]
   },
   {
    "t": "Caprini, the four and three point columns",
    "l": [
     "4: acute spinal cord injury, elective lower extremity arthroplasty, stroke within 1 month",
     "3: age 75 or more, established thrombophilia, HIT, history of VTE, family history of VTE",
     "2: age 61 to 74, central venous access, immobile over 72 hours, cast or brace, malignancy, arthroscopy, surgery over 45 minutes",
     "1: the long list, plus a women only row for contraceptives, pregnancy, and pregnancy loss"
    ]
   },
   {
    "t": "The bleeding risk score",
    "l": [
     "Active peptic ulcer 4.5",
     "Platelets under 50 and bleeding in the last 3 months, 4 each",
     "Age 85 or more 3.5",
     "ICU, severe renal failure, hepatic failure with INR over 1.5, 2.5 each"
    ]
   },
   {
    "t": "Medical protocol, the table",
    "l": [
     "Assess on ICU admission and daily",
     "Padua below 4: no prophylaxis",
     "Padua 4 or more with a bleed score below 7: pharmacological",
     "Padua 4 or more with a bleed score 7 or more, or active bleeding: mechanical alone",
     "Routine ultrasound screening for DVT is not recommended"
    ]
   },
   {
    "t": "Special populations",
    "l": [
     "Severe renal insufficiency: low dose UFH, dalteparin, or reduced dose LMWH",
     "Cirrhosis: Padua, then LMWH or mechanical by the bleed risk",
     "Acute ischemic stroke: IPC, not stockings alone",
     "Intracerebral hemorrhage: IPC, heparin after 48 hours if the hematoma is stable",
     "Subarachnoid hemorrhage: heparin at least 24 hours after the aneurysm is secured",
     "Brain tumors: LMWH or UFH if the major bleeding risk is low"
    ]
   },
   {
    "t": "Surgical protocol, the table",
    "l": [
     "0: early and frequent ambulation",
     "1 to 2: mechanical",
     "3 to 4 with a low bleed risk: pharmacological",
     "5 or more with a low bleed risk: mechanical and pharmacological together",
     "High bleed risk: mechanical alone until it settles"
    ]
   },
   {
    "t": "Orthopedics, the table",
    "l": [
     "Hip and knee arthroplasty and hip fracture surgery",
     "LMWH or UFH, fondaparinux, warfarin, a new oral anticoagulant, or aspirin",
     "Aspirin alone is now suggested by recent European guidelines",
     "Enoxaparin 40 mg daily, or 30 mg below a clearance of 30",
     "Rivaroxaban and apixaban avoided in renal impairment, fondaparinux avoided below 30",
     "Warfarin target INR 1.8 to 2.2, aspirin 81 mg daily"
    ]
   },
   {
    "t": "Trauma",
    "l": [
     "IPC as soon as possible after the second survey",
     "Set up post-operatively if there is immediate surgery",
     "Heparin 6 hours after surgery or an invasive procedure",
     "Hemorrhagic shock: heparin only after bleeding control and hemostasis",
     "Latent hemorrhagic risk: heparin after the first 24 hours",
     "TBI: IPC within 24 hours, heparin at 48 hours with a stable CT"
    ]
   },
   {
    "t": "How long",
    "l": [
     "Major general and abdominal-pelvic surgery: until discharge",
     "Major cancer surgery or previous VTE: up to 28 days",
     "Hip replacement or hip fracture surgery: beyond 10 days, up to 35 days"
    ]
   },
   {
    "t": "the table, the agents",
    "l": [
     "Enoxaparin, tinzaparin, hirudin, fondaparinux, heparin, new oral anticoagulants",
     "Each has a renal band and a weight band",
     "Heparin 5000 units twice or three times daily, 7500 units if above 100 kg",
     "New oral anticoagulants are not recommended below a clearance of 30"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "The numbers to carry",
   "flow": [
    "Padua 4, Caprini 5, bleed score 7",
    "D-dimer twice the upper limit",
    "IPC for the bleed risk, the drug for the clot risk",
    "6 hours after surgery in trauma, 24 hours for latent bleeding, 48 hours for the injured brain",
    "28 days for cancer surgery, 35 days for the hip"
   ]
  },
  {
   "h": "The three scores in one line each",
   "flow": [
    "Padua asks what makes this medical patient clot",
    "Caprini asks what makes this surgical patient clot",
    "The bleed score asks what makes this patient bleed",
    "Two of them are added up, the third decides which method"
   ]
  },
  {
   "h": "What goes wrong",
   "flow": [
    "Giving a drug to the patient who is bleeding",
    "Using Caprini on a medical patient",
    "Forgetting the women only Caprini row",
    "Screening with ultrasound instead of scoring",
    "Stopping at discharge when the operation was cancer surgery or a hip"
   ]
  },
  {
   "h": "One line on each table",
   "flow": [
    "37-1 Padua, 37-2 Caprini, 37-3 bleeding, all scored",
    "37-4 medical protocol, 37-5 surgical protocol",
    "37-6 orthopedic agents by renal function",
    "37-7 every agent by renal function and weight"
   ]
  }
 ]
},
"38": {"style":"flow","map":{"c":"Management of deep venous thrombosis and anticoagulation","b":[
{"t":"What this chapter is","l":["One clot, and every drug that treats it","Three months is the floor for treatment","Then which agent, at what dose, for how long","Then how to switch from one to another, how to reverse it, and when to stop it around a needle or a knife"]},
{"t":"How long, and in whom","l":["Isolated distal DVT with a high recurrence risk: 3 months","Proximal DVT: at least 3 months","Upper extremity DVT: ultrasound to diagnose, treat like a leg","Pregnancy: LMWH, continued at least 6 weeks after delivery, minimum 3 months","Recurrence models: Vienna, DASH, HERDOO-2"]},
{"t":"Which drug","l":["The direct oral anticoagulants are the preferred agents for uncomplicated VTE","Warfarin, LMWH and HMWH remain options and win in specific scenarios"]},
{"t":"the figure, the first branch","l":["Workup: PT/PTT, CBC, creatinine, weight","Hemodynamic instability, unstable renal function or morbid obesity: HMWH","Otherwise HMWH or LMWH, then the oral decision once stable and procedures are done"]},
{"t":"the figure, the oral branch","l":["Antiphospholipid syndrome, mechanical valve, moderate to severe mitral stenosis: VKA","Dialysis: VKA, and apixaban is FDA approved there but not by EMA","Pregnancy: LMWH","History of GI bleeding: edoxaban or apixaban"]},
{"t":"the figure, cirrhosis","l":["Child A: all the NOACs or warfarin","Child B: NOACs with cautious warfarin","Child C: no NOACs, LMWH if there is an indication"]},
{"t":"High molecular weight heparin","l":["For renal dysfunction, renal replacement therapy, or a drug that must clear fast before surgery","Bolus 80 IU/kg then 18 IU/kg/hr","50 ml syringe, one ampoule in 50 ml normal saline to 100 IU/ml, or five ampoules for the fluid restricted","Actual body weight, and BMI 40 or more uses adjusted weight: IBW plus 0.4 of the excess"]},
{"t":"the table, the PTT dance","l":["Check the PTT 6 hours after starting and after each change","Below 35: bolus 80 IU/kg, add 4 IU/kg/hr","35 to 40: bolus 40 IU/kg, add 2 IU/kg/hr","46 to 70 is the target, then daily","71 to 90: subtract 2","Above 90: stop for 1 hour, then subtract 3"]},
{"t":"Low molecular weight heparin","l":["Agent of choice in cancer associated VTE, in pregnancy, and when moving to warfarin","Onset within 2 hours","Enoxaparin 1 mg/kg twice daily, once daily below a clearance of 30, and 0.8 mg/kg twice daily above 100 kg capped at 150 mg","Fondaparinux 5, 7.5 or 10 mg by weight, contraindicated below a clearance of 30","Dalteparin 100 IU/kg twice daily or 200 IU/kg once daily"]},
{"t":"The new oral anticoagulants","l":["Preferred for uncomplicated VTE","No overlap with a parenteral drug is needed","Dabigatran and edoxaban need a 5 to 10 day parenteral lead-in","Never in a mechanical valve or moderate to severe mitral stenosis, under 18, pregnancy or lactation, antiphospholipid syndrome, or active GI malignancy"]},
{"t":"the figure, the four regimens","l":["Apixaban 10 mg twice daily 7 days then 5 mg twice daily","Dabigatran 150 mg twice daily after the lead-in","Edoxaban 60 mg once daily after the lead-in","Rivaroxaban 15 mg twice daily with food 21 days then 20 mg once daily","AF reduction: age 80 or more, weight 60 kg or less, creatinine 1.5 or more","Obesity: any agent to a BMI of 40 or a weight of 120 kg"]},
{"t":"Warfarin","l":["Preferred when a NOAC is not a candidate","Overlap a parenteral drug at least 5 days and until the INR is above 2 twice","Start the same day as the parenteral drug, with a baseline INR first","Tube feed held 1 hour either side of the dose"]},
{"t":"the table, who over-responds","l":["INR response: baseline INR 1.5 or more, age over 65, weight under 45 kg, malnourished or NPO over 3 days, albumin under 2, decompensated heart failure","Bleeding: antiplatelets, platelets under 75 K, cirrhosis or bilirubin over 2.4, alcohol, end stage renal disease, GI bleed within 30 days"]},
{"t":"the table, the first five days","l":["Day 1: 2.5 to 5 mg high sensitivity, 5 to 7.5 mg low sensitivity","Day 3 and day 5 adjust by the INR band and yesterday's dose","INR goal 2 to 3"]},
{"t":"the table, the interactions","l":["Anti-infectives, cardiovascular, analgesics, CNS, GI and food, herbal, other","Ciprofloxacin, erythromycin, fluconazole raise it; rifampin lowers it","Amiodarone raises it; cholestyramine lowers it","Mango and omeprazole raise it; avocado lowers it","Fenugreek, feverfew, fish oil, ginkgo, guilinggao raise it; alfalfa lowers it"]},
{"t":"Switching parenteral drugs","l":["From IV heparin or IV bivalirudin: stop one, start the other at the same time","Moving to IV heparin: start it 4 hours before the next dose of the old drug","Moving to IV bivalirudin: 2 hours before","Moving to another subcutaneous drug: at the next dose time"]},
{"t":"Switching oral drugs","l":["VKA to NOAC once the INR is below 2","NOAC to VKA: overlap, then stop the NOAC 3 days later, or use LMWH until the INR is above 2","NOAC to NOAC at the next dose time","NOAC to parenteral at the next dose time","Subcutaneous LMWH to NOAC at the next dose time; IV HMWH to NOAC immediately"]},
{"t":"Reversal","l":["Apixaban and rivaroxaban: andexanet alfa low or high dose by drug and elapsed time","Dabigatran: idarucizumab 2.5 mg twice, 15 minutes apart","Warfarin: vitamin K 10 mg IV over 20 minutes and PCC by baseline INR 25, 30 or 50 IU/kg","Heparin: protamine 1 mg per 100 units immediately, 0.5 at 30 minutes to 2 hours, 0.25 after 2 hours","Enoxaparin and dalteparin: protamine about 60 per cent; fondaparinux has no antidote"]},
{"t":"Needles and knives","l":["the figure gives a stop time, a target test and a restart time for every drug","Heparin low dose 4 hours; enoxaparin low dose 12 hours, 24 below a clearance of 30","Fondaparinux low dose 36 hours, high dose 4 days","Dabigatran high dose 72 hours; VKA 5 days for warfarin, 3 for acenocoumarol","Aspirin low dose never stops; P2Y12 inhibitors 3 to 7 days"]},
{"t":"The perioperative balance","l":["Bleeding risk minimal, mild to moderate or high","Thrombotic risk high, moderate or low, in the table","Warfarin continues at minimal bleeding risk, bridges at moderate and high","NOAC stop and restart 24 hours, or 48 and 48 to 72 at high risk","Dabigatran below a clearance of 50 stops 4 days at high risk","Aspirin continues; the P2Y12 inhibitor resumes within 24 hours"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["3 months minimum, at least 6 weeks after delivery","80 IU/kg then 18 IU/kg/hr, target PTT 46 to 70","Enoxaparin 1 mg/kg twice daily, 0.8 above 100 kg capped at 150 mg","INR above 2 twice, over at least 5 days","Andexanet alfa 400 or 800 mg; idarucizumab 2.5 mg twice","Vitamin K 10 mg and PCC 25, 30 or 50 IU/kg","Protamine 1 mg per 100 units, or 1 mg per 1 mg of enoxaparin"]},
{"h":"The two algorithms","flow":["Workup first: PT/PTT, CBC, creatinine, weight","Unstable, renal failure or morbid obesity: HMWH","Then the oral branch: VKA for the valve, the syndrome and dialysis","LMWH for pregnancy, edoxaban or apixaban after a GI bleed","Cirrhosis by Child class: A all, B cautious, C none"]},
{"h":"The three tables to know cold","flow":["the table for the heparin infusion","the table for the LMWH doses","the table for the reversal","the figure for the block stop times"]},
{"h":"The perioperative picture","flow":["Balance the bleed against the clot","Minimal bleeding risk: warfarin continues","Moderate or high: stop and bridge","NOAC: 24 hours both ways, 48 at high risk","Aspirin never stops for a block","P2Y12 back within 24 hours at the maintenance dose"]}
]},
"39": {"style":"flow","map":{"c":"Thrombocytopenia","b":[
{"t":"What this chapter is","l":["One falling platelet count, and the handful of causes behind it","First prove the count is real, then find the mechanism","Then two diseases in detail: heparin induced thrombocytopenia and thrombotic thrombocytopenic purpura","And the transfusion triggers that sit between the count and the needle"]},
{"t":"The definition and the size of the problem","l":["Platelets under 100,000 per microlitre","Seen in 20 to 50 per cent of ICU patients"]},
{"t":"The four mechanisms","l":["Pseudothrombocytopenia","Dilutional thrombocytopenia","Increased platelet clearance","Increased platelet sequestration: cirrhosis and portal hypertension"]},
{"t":"What sits inside increased clearance","l":["Sepsis, the major cause in intensive care","Consumptive coagulopathy: liver failure, HELLP syndrome, abruption placentae","Microangiopathic hemolytic anemia: TTP and HUS","Immune: idiopathic, heparin induced, drug induced"]},
{"t":"the table, the drugs to suspect","l":["Antimicrobials: linezolid, vancomycin, fluoroquinolones, amphotericin, tetracyclines, sulfonamides, penicillins, chloramphenicol, cephalosporins","Anticonvulsants: phenytoin, carbamazepine","Diuretics: furosemide, thiazides, ethacrynic acid","Others: alcohol, phenylbutazone, aspirin, gold salts, colchicine, chlorpromazine, chlordiazepoxide, H2 blockers"]},
{"t":"the figure, the ladder","l":["Entry: platelets under 100,000 or a drop above 50,000 in 24 hours","Clumping on the film: pseudothrombocytopenia","Prolonged PT or PTT with massive bleeding: loss of platelets and factors","DIC: underlying disorder, high D-dimer, low fibrinogen; otherwise sepsis, non-overt DIC, cirrhosis","Heparin: HIT antibody and HIT score","Schistocytes: ADAMTS13 and Shiga toxin stool testing","Drug with antiplatelet antibodies: drug-induced ITP","Bone marrow biopsy: marrow depression"]},
{"t":"the table, the transfusion triggers","l":["Brain or eye surgery: 100,000","Laparotomy, epidural, gastroscopy and biopsy, transbronchial or liver biopsy: 50,000","Surgery with active bleeding: 50,000","Lumbar puncture: 20,000","Stable, not bleeding, minor procedure: 20,000","Additional risk factors such as sepsis: 10,000 to 20,000","Routine prophylaxis: 10,000"]},
{"t":"Heparin induced thrombocytopenia","l":["Heralded by a falling platelet count, prevalence 1 per cent in intensive care","Type I: nonimmunologic, 48 to 72 hours, direct heparin to platelet interaction","Type II: immunologic, with venous or arterial thrombosis","Suspected means stop every heparin product at once"]},
{"t":"The 4Ts","l":["Thrombocytopenia: fall above 50 per cent, nadir 20 or more, no surgery in 3 days","Timing: 5 to 10 days after heparin is 2 points","Thrombosis: confirmed new thrombosis is 2 points","Other causes: no alternative explanation is 2 points","0 to 3 low, 4 to 5 intermediate, 6 to 8 high"]},
{"t":"the figure, the two arms","l":["4 or more: stop heparin, start a non-heparin anticoagulant, obtain an immunoassay","Immunoassay positive: avoid heparin, obtain a functional assay","Functional assay positive: HIT is likely, manage the acute phase","Below 4: HIT is unlikely, continue or resume heparin"]},
{"t":"the table, what to use instead","l":["Fondaparinux by weight: 5, 7.5 or 10 mg every 24 hours","Argatroban 2 micrograms per kilogram per minute, 1 in the critically ill, 0.5 in Child B, 0.25 in Child C, ECMO or heart failure","Bivalirudin 0.15, 0.08 or 0.05 mg per kilogram per hour by clearance","Then by PTT: add 20 per cent, continue, subtract 20 per cent, or hold 1 hour and restart at half"]},
{"t":"Thrombotic microangiopathy and TTP","l":["Thrombocytopenia, hemolysis with schistocytes, renal dysfunction, neurologic abnormalities","Rule out Shiga-toxin HUS, complement-mediated HUS, secondary TMA first","ADAMTS13 activity below 10 per cent is diagnostic"]},
{"t":"the table, the PLASMIC score","l":["One point each: platelets under 30, the hemolysis variables, no active malignancy, no transplant, MCV under 90, INR under 1.5, creatinine under 2","4 or less low, 5 to 6 intermediate, 6 to 7 above 80 per cent"]},
{"t":"the figure, the workup","l":["Hemolysis box beside the normal hemostasis box","Causes box beside the organ dysfunction box","Above 10 per cent: non-TTP, primary HUS or drug, secondary DIC, infection, pre-eclampsia or HELLP, transplant, B12, malignancy, antiphospholipid","Below 10 per cent: TTP, hereditary gene mutation or acquired antibodies"]},
{"t":"the figure, the treatment","l":["Plasma exchange within 6 hours, daily until platelets stay above 150 for 48 hours, 1.5 times blood volume","Methylprednisolone 1 g a day for 3 days, then prednisone 1 mg per kilogram for 21 days","Rituximab and caplacizumab: first line in severe, second line in refractory","Splenectomy for refractory disease","Support: folate, prophylaxis above 50, platelets only for severe bleeding","Severe: age over 60, cerebral, cardiac, persistent high LDH","Refractory: no platelet normalization by day 5"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["Under 100,000 defines it, and 20 to 50 per cent of ICU patients have it","Platelets 100,000 for brain or eye surgery, 50,000 for the rest","10,000 for routine prophylaxis","4Ts 4 or more means stop heparin","ADAMTS13 below 10 per cent means TTP","PLASMIC 6 to 7 is above 80 per cent","Platelets above 150 for 48 hours before exchange stops"]},
{"h":"The two diseases in one line each","flow":["HIT: falling platelets, 5 to 10 days after heparin, thrombosis, stop all heparin","TTP: schistocytes, hemolysis, renal and brain signs, exchange plasma fast"]},
{"h":"The order of the workup","flow":["Film first: clumping or schistocytes","Screen second: PT, PTT, fibrinogen, D-dimer","Heparin history next","Marrow only at the end"]},
{"h":"The drugs to use instead of heparin","flow":["Fondaparinux by weight","Argatroban by liver function","Bivalirudin by clearance, then by PTT"]}
]},
"40": {"style":"flow","map":{"c":"Coagulopathy in critically ill","b":[
{"t":"What this chapter is","l":["One word for a system that has lost its balance","It can bleed, it can clot, and often it does both","Two phenotypes, four causes, two scores, and one treatment column"]},
{"t":"The definition","l":["Coagulopathy: any alteration or disturbance of hemostasis due to multiple causes resulting in bleeding, clotting, or both","Classified by the dominant clinical phenotype: hemorrhagic and thrombotic"]},
{"t":"The hemorrhagic side","l":["Non-malignant: trauma and peripartum, where bleeding at the site gives a hypocoagulable state with activated fibrinolysis","Worsened by uncontrolled bleeding and hemodilution","Malignant: leukemia and pancreatic cancer, tumor tissue factor with hyperfibrinolysis overwhelming it"]},
{"t":"The thrombotic side","l":["Sepsis-induced: fibrin formation, microangiopathic thrombosis, depletion of factors and platelets","Progresses from sepsis-induced coagulopathy, the non-overt stage, to overt DIC","Solid cancer: minimal symptoms, mild or chronic consumption"]},
{"t":"The workup","l":["History of systemic conditions linked to coagulation disorders","CBC, PT, PTT, INR, fibrinogen, FDP, D-dimer, renal and liver function","Commonest abnormality: thrombocytopenia, then high FDPs, long PT, long PTT, low fibrinogen"]},
{"t":"the table, the two scores","l":["Platelets: 2 points under 100 and under 50","D-dimer: 3 points above 4000, 2 points from 400 to 4000","INR: 2 points above 1.4 and above 1.7","Fibrinogen 1 point, SOFA 2 and 1 points","4 or more for sepsis-induced coagulopathy, 5 or more for overt DIC"]},
{"t":"the table, reading the screen","l":["Long PT, normal aPTT: factor VII, mild vitamin K deficiency, mild liver insufficiency, low dose vitamin K antagonist","Normal PT, long aPTT: factor VIII, IX or XI, unfractionated heparin, antiphospholipid antibody","Both long: factor X, V, II or fibrinogen, severe vitamin K deficiency, vitamin K antagonists, global deficiency from liver failure, massive hemorrhage or consumption"]},
{"t":"the figure, the treatment column","l":["Treat the cause; transfuse for bleeding, not for numbers","Normothermia, normocapnia, normal pH","Tranexamic acid within 3 hours of trauma, 1 g then 1 g over 8 hours","Platelets under 50,000: 6 to 12 units","Fibrinogen under 1.5 g: concentrate 25 to 50 mg per kilogram or 8 to 10 units of cryoprecipitate","INR above 1.7: fresh frozen plasma if hypovolemic, prothrombin complex concentrate if on a new oral anticoagulant or refractory","Heparin only for clot prophylaxis; thrombomodulin and sivelestat under trial"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["4 or more for sepsis-induced coagulopathy, 5 or more for overt DIC","D-dimer 4000 and 400 nanograms per millilitre","Platelets 50,000 for transfusion","Fibrinogen 1.5 g","INR 1.7","Tranexamic acid within 3 hours, 1 g and 1 g"]},
{"h":"The one rule to remember","flow":["Treat the cause first","Laboratory numbers alone do not transfuse","Bleeding transfuses"]},
{"h":"The two phenotypes on one line each","flow":["Hemorrhagic: trauma, peripartum, leukemia, pancreatic cancer","Thrombotic: sepsis-induced and solid cancer"]}
]},
"41": {"style":"flow","map":{"c":"Anemia","b":[
{"t":"How common","l":["60% of ICU admissions are anaemic, and 20-30% have a first hemoglobin under 9.0 g/dL","After 7 days 80% are under 9.0 and 30-50% have received red cells"]},
{"t":"The causes","l":["Iron deficiency, bleeding, infection, cancer","Chemotherapy, medication","Reduced erythropoietin production, hemolysis"]},
{"t":"The workup","l":["Complete blood picture and reticulocyte count","Bilirubin, LDH and haptoglobin when retics are high","Coomb's test to exclude hemolytic anemia","Ferritin and transferrin saturation, creatinine and TSH"]},
{"t":"The trigger","l":["Acute bleeding with instability, or inadequate oxygen delivery shown by high lactate or base deficit","Non-bleeding: 7.0 g/dL or below, target 7.0 to 9.0","One unit, then review the indication","Ceiling 9.0, and 10 in brain injury and acute coronary syndrome","Subarachnoid hemorrhage: individualized"]},
{"t":"The stimulating agent","l":["Critically ill anemic, hemoglobin 10.0 to 12.0 g/dL or less, and/or trauma, no contraindication","40,000 IU subcutaneously once weekly with an iron supplement","Iron alone is not recommended except in that combination"]},
{"t":"the figure, the tree","l":["Under 13 g/dL in men, under 12 in women","Low retics: microcytic iron workup, normocytic creatinine and CRP, macrocytic TSH","High retics: hemolysis workup, then occult blood for GIT bleeding"]},
{"t":"The table of two anemias","l":["Iron deficiency: low MCV, low MCH, high transferrin, low ferritin","Anemia of inflammation: normal MCV, normal MCH, low transferrin, high ferritin"]},
{"t":"the figure, the bands","l":["Low bound starts, upper bound stops, interrupted bound is uncertainty","General intensive care 7 to 9, trauma 7 to 9","Brain injury 7 to 10, acute coronary syndrome 8 to 10"]},
{"t":"the figure, the doses","l":["Epoetin alpha to darbepoetin alpha by the printed table, 6.25 to 200 micrograms","Epoetin alpha 300 IU/kg three times weekly or 600 IU/kg weekly","Iron deficit = weight × (target - actual Hb) × 2.4, plus 10 mg/kg for stores"]},
{"t":"the figure, iron deficiency","l":["Ferritin under 30: IV iron","30 to 100 with transferrin under 20% and CRP over 5: IV iron, then add erythropoietin if no response","Over 100 with the same pattern: IV iron plus erythropoietin"]},
{"t":"the figure, postoperative","l":["Deficiency: ferritin under 100, or under 300 with saturation under 20% or reticulocyte hemoglobin under 28 pg","Blood loss over 500 cc or over 2 hours: check hemoglobin and iron status","Mild 11 or above and moderate 8-11: IV iron and search for a cause","Severe under 8: IV iron if asymptomatic, transfusion if symptomatic"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["Trigger 7.0, target 7.0 to 9.0, ceiling 9.0 and 10","Stimulating agent 40,000 IU weekly with iron","Ferritin 30 and 100, transferrin 20%, CRP 5","Iron deficit weight × deficit × 2.4 plus 10 mg/kg","Postoperative ferritin 100 and 300, hemoglobin 11, 10 and 8"]},
{"h":"The one rule to remember","flow":["A stable non-bleeding patient waits at 7.0","One unit, then ask whether another is needed","An unstable bleeding patient is transfused on the clinical picture, not the number"]},
{"h":"The two traps","flow":["A high ferritin with a low transferrin in sepsis is inflammation, not iron deficiency","Iron alone does not help; it travels with the stimulating agent"]},
{"h":"The postoperative rule","flow":["Check after big or long operations","Treat iron deficiency in its own right","Always search for another cause"]}
]},
"42": {"style":"flow","map":{"c":"Fluid therapy and electrolyte replacement protocol","b":[
{"t":"The four definitions","l":["Crystalloids: small molecular weight solutes","Colloids: larger molecules, albumin and starch","Balanced: they do not significantly alter the homeostasis of the extracellular compartment","Osmolarity in mOsm per litre; tonicity has no units and cannot be measured"]},
{"t":"Why osmolarity is not tonicity","l":["Osmolarity counts every solute, including dextrose that enters the cell","Tonicity counts only solutes that stay outside and are osmotically active"]},
{"t":"the table, plasma and the isotonic group","l":["Normal plasma: Na 142, osmolarity 291","0.9% saline 154 and 308; Plasma-Lyte 148 with acetate 27","Ringer acetate with acetate 36.8; D5% 0.9% NS at 506","Isotonic bicarbonate at 514, made from 150 mL of 8.4% in 850 mL of D5%"]},
{"t":"the table, hypotonic and hypertonic","l":["D5% 278; D5% 0.45% NS 406; 0.45% NaCl 154","0.18% saline in 4% dextrose 284","Hartmann's 278 and Lactated Ringer's 273, both with lactate","NaCl 3% at 1027"]},
{"t":"Resuscitation fluid","l":["Crystalloids with sodium 130 to 154 mmol/l, 500 ml over 15 to 30 minutes","Sepsis: saline or balanced, never hydroxyethyl starches, albumin when lots of crystalloid is needed","Trauma: isotonic or balanced, avoid excessive 0.9% NaCl","Brain injury: normal saline, avoid hypotonic fluid and albumin","AKI with hypovolemia: albumin 20%","Burn: Lactated Ringer for Parkland","Acidosis: isotonic bicarbonate; alkalosis: normal saline"]},
{"t":"Maintenance","l":["25-30 ml/kg/day of water","About 1 mmol/kg/day of potassium, sodium and chloride","50-100 g/day of glucose to limit starvation ketosis","D5% 0.2% NS with 40 mmol/l potassium, or two bags of 5% glucose to one of 0.9% saline"]},
{"t":"Replacement","l":["Diarrhea, vomiting, fistula, polyuric phase of acute renal failure, sweating","Polyuria and sweating: more maintenance hypotonic fluid","Gastrointestinal losses rich in sodium chloride: balanced solution such as Lactated Ringer"]},
{"t":"the table","l":["Gastric and small bowel: 0.45% NaCl with KCl 10 meq/L","Biliary: Ringer Lactate or acetate","Large bowel diarrhea: 0.45% NaCl with KCl 20 meq/L","Urine: 0.45% NaCl with KCl 10 meq/L"]},
{"t":"Who may enter the protocols","l":["Creatinine under 2 mg/dL and weight over 40 kg"]},
{"t":"Potassium","l":["Normal 3.6-5.5; mild 3.0-3.5, moderate 2.5-3.0, severe under 2.5","Rate 10 mEq/h, maximum 20 with ECG, 40 in an emergency","Central 20 mEq/50 ml, peripheral 10 mEq/50 ml","the table: 40, 60, 80, 100 mEq by band"]},
{"t":"Magnesium","l":["Normal 1.7-2.5; mild 1.5-1.9, moderate 1.0-1.5, severe under 1.0","No faster than 1 g over 30-60 minutes; 1 g/100 mL and 2 g/50 mL","1 mmol = 2 mEq = 24 mg elemental = 240 mg magnesium sulphate","the table: 1-2 g, 2-4 g, 4-8 g, and 1-2 g over 2-15 minutes if unstable"]},
{"t":"Phosphate","l":["Normal 2.8-4.5; mild 2.0-2.5, moderate 1.0-2.0, severe under 1.0","Central 15 mmol/h, peripheral about 6.5 mmol/h","Potassium under 4: K-Phos; above 4: Na-Phos","the table: 15, 30 and 45 mmol","It can precipitate with calcium and cause hypocalcemia and arrhythmia"]},
{"t":"Calcium","l":["Corrected calcium = measured total + 0.8 x (4 - albumin)","Mild 3.5-4.3 ionized and 8-8.5 total; moderate 2.5-3.4 and 7.5-8.0; severe under 2.5 and under 7.5","Chloride has three times the elemental calcium and goes centrally, 1 g over 10 minutes","Gluconate goes centrally or peripherally, 3 g over 10 minutes","the table: 2, 4, 6 and 8 g"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["Sodium 130-154 for resuscitation, bolus 500 ml over 15-30 minutes","Maintenance 25-30 ml/kg/day, 1 mmol/kg/day, 50-100 g glucose","Potassium 10, 20, 40 mEq/h and 20 or 10 mEq/50 ml","Magnesium 1 g over 30-60 minutes","Phosphate 15 mmol/h central","Calcium 2 g/hour, 1 g chloride or 3 g gluconate over 10 minutes"]},
{"h":"The one rule to remember","flow":["Match the fluid to the loss and the patient","Numbers decide the dose, the line decides the concentration","Recheck time is part of every protocol"]},
{"h":"The two traps","flow":["Osmolarity is not tonicity: dextrose raises the first, not the second","IV phosphate can precipitate with calcium"]},
{"h":"The four tables in one line each","flow":["42-3 potassium by band","42-4 magnesium by band, with the unstable exception","42-6 phosphate by band","42-8 calcium gluconate by band"]}
]},
"43": { style: "flow",
  map: { c: "Sodium imbalance", b: [
    {t:"Four ways to describe the same low sodium", l:["By severity: mild 130 to 135, moderate 125 to 129, profound under 125", "By time: acute under 48 hours, chronic 48 hours or more; unclassifiable counts as chronic unless clinical or anamnestic evidence says otherwise", "By symptoms: moderately severe is any biochemical degree with nausea without vomiting, confusion or headache; severe is any biochemical degree with vomiting, cardiorespiratory distress, seizures or coma with a Glasgow coma scale of 8 or less", "By etiology: non-hypotonic at a measured osmolality of 275 or more, hypotonic under 275"]},
    {t:"Diagnosis in three steps", l:["Serum osmolality splits non-hypotonic from hypotonic at 275", "Urine osmolality under 100 means low sodium intake or polydipsia; over 100 means measure urinary sodium", "Urinary sodium under 30 means ADH is appropriately secreted: hypovolemia from vomiting or diarrhea, hypervolemia from liver failure, heart failure or nephrotic syndrome", "Urinary sodium of 30 or more means check volume status: hypovolemia with diuretics, salt losing nephropathy or cerebral losing nephropathy; euvolemia with thyroid dysfunction, corticosteroid deficiency or SIADH"]},
    {t:"the table, the criteria for SIADH", l:["Essential: effective osmolality under 275, urine osmolality over 100, clinical euvolemia, urine sodium over 30 on normal salt and water, no adrenal, thyroid, pituitary or renal insufficiency, no recent diuretics", "Supplemental: uric acid under 0.24 mmol/L, urea under 3.6, failure to correct after 0.9% saline, fractional sodium excretion over 0.5%, fractional urea excretion over 55%, fractional uric acid excretion over 12%, correction by fluid restriction"]},
    {t:"the table, SIADH against cerebral salt wasting", l:["Urea normal to low against normal to high; uric acid low in both", "Urine volume normal to low against normal to high", "Blood pressure normal against normal with orthostatic hypotension; central venous pressure normal against low"]},
    {t:"Non-hypotonic hyponatremia and glucose", l:["It does not cause brain edema, and it is managed differently", "Excess effective osmoles pull water out of the cells, giving dilutional hyponatremia with no edema risk", "Corrected sodium equals the measured sodium plus 2.4 times the glucose in mg/dL minus 100, divided by 100", "Tonicity equals twice the sodium plus the glucose in mmol/L; keep the glucose fall under 50 to 70 mg/dL and the tonicity fall under 3 to 8 mOsm/L per hour"]},
    {t:"Severe symptoms, the protocol", l:["Two boluses of 3% saline over 20 minutes each, to raise the sodium by 5 mmol/L", "If symptoms improve: stop the hypertonic saline, run 0.9% saline at a lower rate until the workup is complete, check sodium at 6, 12 and every 24 hours", "If they do not improve: continue 3% to raise the sodium by 1 mmol/L per hour, predict with Adrogue-Madias, check sodium every 4 hours", "Stop when symptoms improve, when sodium has risen by 10 mmol, or when it reaches 130; the ceiling is 10 mmol in the first 24 hours and 8 more in each 24 hours until 130"]},
    {t:"Moderately severe symptoms, the protocol", l:["One bolus of 3% saline over 20 minutes, to raise the sodium by 5 mmol/L", "Check sodium at 1, 6 and 12 hours", "Same ceiling: 10 mmol in the first 24 hours, 8 more in each 24 hours until 130"]},
    {t:"the table, the calculator", l:["Total body water from weight: 0.6 of body weight for a man under 65, 0.5 for a man over 65 or a woman under 65, 0.45 for a woman over 65", "Maximum infusion rates of 0.9% saline and 3% saline for a rise of 0.5 or 1 mEq/L per hour", "Initially cap 3% at 75 mL per hour for 0.5 and 150 mL per hour for 1", "Deficit: total body water times the goal minus the current sodium, divided by the fluid sodium per litre, times 1000"]},
    {t:"Non-symptomatic hyponatremia by volume", l:["Acute asymptomatic: stop the provoking medication and fluids, and if the drop is over 10 mmol infuse 150 ml of saline over 20 minutes, then check sodium after 4 hours", "Chronic asymptomatic: no more than 10 mmol in the first 24 hours, 8 more in each 24 hours after", "Hypovolemic: 0.9% saline or balanced crystalloid at 0.5 to 1.0 ml/kg per hour, and hemodynamic instability overrides the risk of a fast rise", "Hypervolemic: fluid restriction, loop diuretics, cause-specific treatment, dialysis or ultrafiltration if refractory", "Euvolemic: fluid restriction, urea 0.2 to 0.5 g/kg, low dose loop diuretics with oral sodium chloride; vaptans and demeclocycline are controversial"]},
    {t:"Overcorrection and osmotic demyelination", l:["Risk rises above 10 mmol in the first 24 hours and 18 mmol in 48 hours, and is greater under 120 mmol/L and beyond 48 hours", "Central pontine myelinolysis: quadriparesis, ataxia, nystagmus, dysarthria, ophthalmoplegia, dysphagia, pseudobulbar palsy, locked-in syndrome", "Extra-pontine, mainly cerebellar: extrapyramidal syndrome, dystonia, choreoathetosis, myoclonus, opsoclonus, akinetic-rigid state, akinetic mutism, emotional lability", "the table: stop the active treatment, give 10 ml/kg of electrolyte-free water over 1 hour under strict urine and balance monitoring, add intravenous desmopressin 2 micrograms, not repeated within 8 hours"]},
    {t:"Hypernatremia, the definition and causes", l:["Serum sodium above 145 mmol/L, typically developing during ICU admission from inadequate free water, and untreated it is a hallmark of low-quality ICU care", "Three categories: water and solute deficit, pure water deficit, solute gain", "The most important cause in the critically ill is inadequate water intake", "The differential depends on assessing extracellular fluid with and without urinary sodium and potassium"]},
    {t:"Hypernatremia, the management", l:["In hypotension, restore intravascular volume with isotonic saline before any free water", "Water deficit equals total body water times the corrected sodium divided by the target sodium, minus 1", "Electrolyte free water equals the urinary volume times 1 minus the urinary sodium plus potassium divided by the serum sodium", "Replace the deficit plus the daily requirement plus ongoing losses at no more than 0.5 mEq/L per hour, to 10 to 12 mEq per day"]},
    {t:"the figure, the three columns", l:["Water and solute deficit: renal loss with loop or osmotic diuretics, post-obstruction, acute and chronic kidney; extra-renal loss with fever, exercise, GI loss, burn", "Pure water deficit: central or nephrogenic diabetes insipidus; low water intake, fever, mechanical ventilation", "Solute gain: hypertonic saline, sodium bicarbonate, mechanical ventilation, correction of water loss with 0.9% saline", "Treatment: restore volume if hypoperfused, restore the deficit, treat the cause; water orally, D5% or 0.45% saline; no more than 12 mmol per day"]},
    {t:"the table, the worked example", l:["A 50 year old man of 70 kg, sodium 150, glucose 300 mg/dL, urine 2000 ml in 24 hours, urinary sodium and potassium 40", "Corrected sodium 150 plus 2.4 times 2, which is 157", "Free water deficit 42 times 157 over 145 minus 1, which is 3.47 litres", "Daily requirement 2000 times 1 minus 40 over 157, which is 1.5 litres; total 5 litres, as oral water or D5%"]},
    {t:"Diabetes insipidus, the two types", l:["Central: DDAVP orally, intranasally, subcutaneously or intravenously; ten micrograms by nasal insufflation or 4 micrograms subcutaneously or intravenously in adults", "Nephrogenic: correct the cause and stop the offending agent such as lithium, low solute diet, thiazide diuretics, DDAVP with NSAIDs"]}
  ] },
  blocks: [
    {h:"The whole chapter in one breath", flow:["Sodium is the number, but osmolality is the question: only the hypotonic forms threaten the brain, and only the symptomatic ones need hypertonic saline", "Below 275 the tree runs through urine osmolality and urinary sodium to volume status, and the answer names the cause", "Above 275 the sodium is a dilution, and the corrected sodium plus a watch on tonicity is the whole treatment"]},
    {h:"The two ceilings that keep the brain safe", flow:["Going up: 10 mmol in the first 24 hours, 8 more in each 24 hours after, until 130", "Going down, in hypernatremia: 0.5 mEq/L per hour, 10 to 12 mEq per day", "Cross either and the myelin pays: pontine and extra-pontine signs appear days later"]},
    {h:"What decides the first bolus", flow:["Vomiting, cardiorespiratory distress, seizures or coma: two boluses of 3% saline", "Nausea without vomiting, confusion or headache: one bolus", "No symptoms at all: no hypertonic saline, and the volume status chooses the fluid"]},
    {h:"Where the traps are", flow:["A high glucose makes the measured sodium a lie; correct it before you treat", "A urinary sodium under 30 means the body is doing the right thing for a low volume, so give volume, not restriction", "A urine osmolality under 100 means the ADH is off, so look for intake and polydipsia rather than SIADH"]}
  ] },
"44": {"style":"flow","map":{"c":"High K, Ca, PO4 serum level","b":[
{"t":"Hyperkalemia and its two mechanisms","l":["Plasma potassium above 5.5 mmol/L; severe above 6.5", "Two mechanism groups: causes that increase extracellular potassium, and causes that decrease potassium elimination"]},
{"t":"the table, the increasing column","l":["Tissue injury: hemolysis, rhabdomyolysis, tumor lysis syndrome", "Shift out of the cell: mineral acidosis, succinylcholine", "Inability to enter the myocyte: diabetes, hyperglycemia, hypertonicity, B2-receptor antagonists, aldosterone blockers, cardiac glycosides", "High acute iatrogenic load: dietary intake, blood transfusion, error of injection"]},
{"t":"the table, the elimination column","l":["AKI, hypovolemia, sepsis, acidosis treatment", "RAAS inhibitor, calcineurin inhibitor, cardiac glycosides"]},
{"t":"The rule that picks the route","l":["ECG changes present: drugs acting on membrane stabilizers and intracellular shift", "No ECG changes: interventions that enhance potassium excretion"]},
{"t":"the figure, bands and ECG","l":["Mild 5.5-5.9, moderate 6-6.4, severe 6.5 and above", "At 6 mmol/L a tented T wave, at 7 loss of the P wave, at 8 a wide QRS, above 8 a sine wave"]},
{"t":"Protect the heart","l":["Calcium chloride 10 ml or calcium gluconate 30 ml intravenously over 5-10 minutes", "Hypertonic saline 3% 50 ml over 5 minutes"]},
{"t":"Shift potassium into the cell","l":["Nebulized salbutamol 10 mg", "Rapid insulin 5-10 units with 100 ml of D25% over 30 minutes", "NaHCO3 8.4% 100 ml intravenously"]},
{"t":"Remove potassium from the body","l":["Furosemide 0.2-0.4 mg/kg without AKI and 1-1.5 mg/kg with AKI; intravenous loop diuretics when hypervolemic and making urine", "IHD blood flow 250 ml/min with dialysate 500 ml/min; CRRT ultrafiltration 45 ml/kg/hr then 25", "Gut: sodium zirconium cyclosilicate 10 g, sodium polystyrene sulfonate 15-60 g, patiromer 8.4-25.2 g", "Treat the cause and prevent recurrence"]},
{"t":"Hypercalcemia and the albumin correction","l":["Total calcium above 10.5 mg/dL, or ionized above 5.6 mg/dL or 1.4 mmol/L", "Corrected calcium equals 4.0 minus the albumin in g/dL, times 0.8, plus the measured calcium"]},
{"t":"the table, the two cause groups","l":["Parathyroid-dependent: primary hyperparathyroidism with adenoma, hyperplasia or rare carcinoma; tertiary hyperparathyroidism; familial hypocalciuric hypercalcemia; lithium", "Parathyroid-independent: malignancy through local osteolytic osteolysis or humoral parathyroid hormone-related protein and 1.25 dihydroxyvitamin D; granulomatous disease; hyperthyroidism; adrenal insufficiency; thiazide, vitamin D, calcium, vitamin A and teriparatide; immobilization"]},
{"t":"the table, stones, bones, moans, groans","l":["Stones: nephrolithiasis, diabetes insipidus, polyuria, polydipsia", "Bones: bone pain, arthritis, osteoporosis", "Abdominal moans: nausea, vomiting, anorexia, constipation, abdominal pain", "Psychic groans: impaired memory, confusion, muscle weakness; and cardiovascular: shortened QT, bradycardia, bundle branch block"]},
{"t":"the figure, the PTH branch","l":["Low PTH: malignancy work-up, with PTHrP in lung cancer, alkaline phosphatase in breast cancer, myeloma screen, calcitriol in lymphoma; if negative, TSH, T4, cortisol and insulin-like growth factor-1", "High PTH: 24 hour urinary calcium, low for familial hypocalciuric hypercalcemia and high for primary or tertiary hyperparathyroidism"]},
{"t":"Treatment of hypercalcemia, in order","l":["Isotonic saline 1-2 litres over an hour, then about 4-6 litres a day", "Furosemide 20-40 mg every 2 hours after dehydration is corrected, expecting a fall of 0.25-0.75 mmol/L in 24 hours", "Phosphate by mouth under 3 mg/dL and intravenously under 1.5 mg/dL", "Then a bisphosphonate, then calcitonin, and steroids for vitamin D toxicity, myeloma, lymphoma or granulomatous disease"]},
{"t":"The calcium lowering drugs","l":["Zoledronate 4 mg in 50 ml over 5-15 minutes, effect in 2 days, median 33 days, not repeated within 7 days", "Pamidronate 60-90 mg in 50-200 ml, maximum effect in 2-4 days, median 2-4 weeks, not repeated within 7 days", "Calcitonin 4-8 IU/kg every 12 hours, additive with a bisphosphonate, at most 0.3-0.5 mmol/L, tachyphylaxis in 2-3 days", "Hydrocortisone 200-300 mg for 3-5 days or prednisone 60 mg a day for 10 days; dialysis at 4.5-5.0 mmol/L with symptoms, heart failure or renal insufficiency"]},
{"t":"Hyperphosphatemia","l":["Significant above 1.6 mmol/L, which is 5 mg/dL", "Pseudohyperphosphatemia: myeloma, Waldenstrom, monoclonal gammopathy, extreme hypertriglyceridemia, in vitro hemolysis, hyperbilirubinemia", "Massive acute load: rhabdomyolysis, tumour lysis, leukemias, hemolysis, malignant hyperthermia, ischemic bowel, lactic acidosis, ketoacidosis, hyperglycemia, vitamin D, phosphate salts", "Renal failure with GFR under 20-25: hypoparathyroidism, pseudohypoparathyroidism, vitamin D, acromegaly, thyrotoxicosis, steroid withdrawal, tumoral calcinosis, bisphosphonates, magnesium deficiency", "Treatment: saline, a diuretic with acetazolamide, stop the offending drug, dextrose insulin to shift, and dialysis if life threatening"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["Potassium 5.5 defines it and 6.5 makes it severe; 6, 7, 8 and above 8 are the ECG steps", "Calcium 10.5 mg/dL total, 5.6 mg/dL or 1.4 mmol/L ionized", "Phosphate 1.6 mmol/L or 5 mg/dL"]},
{"h":"The order in hyperkalemia","flow":["Look at the ECG first", "Stabilize the membrane, then shift, then remove", "Treat the cause so it does not come back"]},
{"h":"The order in hypercalcemia","flow":["Volume first with saline", "Then furosemide once dehydration is corrected", "Then a bisphosphonate, with calcitonin while you wait and steroids only for the steroid responsive causes"]},
{"h":"The two traps","flow":["A normal total calcium with a low albumin can still be hypercalcemia, so correct it", "A high phosphate can be a laboratory artifact, so read the table before treating"]}
]},
"47": {"style": "flow", "map": {"c": "Atrial fibrillation", "b": [{"t": "The five patterns", "l": ["First diagnosed: never diagnosed before, whatever the duration or symptoms", "Paroxysmal: terminates spontaneously or with intervention within 7 days", "Persistent: continuous beyond 7 days", "Long-standing persistent: continuous beyond 12 months", "Permanent: patient and clinician decide to stop restoring sinus rhythm"]}, {"t": "How it presents", "l": ["Asymptomatic: found on a 12 lead ECG", "Symptomatic: palpitation, dyspnea, fatigue, chest tightness, poor effort tolerance, disordered sleep", "Unstable: hypotension, heart failure, pulmonary edema, myocardial ischemia"]}, {"t": "The evaluation", "l": ["History and examination to date the first discovery", "ECG: confirm rhythm, LVH, prior MI, pre-excitation", "Transthoracic echo: atrial size, ventricular size and function, RV pressure, LA thrombus, pericardium", "Blood: thyroid, renal and hepatic function"]}, {"t": "the table, the two scores", "l": ["CHA2DS2-VASc: age 75 or more 2, age 65-74 1, heart failure 1, stroke or TIA 2, hypertension 1, vascular disease 1, female 1", "HAS-BLED: hypertension, abnormal liver or renal function, stroke or TIA, bleeding history, labile INR, age over 65, drugs or alcohol", "Bands: 0 in men or 1 in women no anticoagulation; 1 in men or 2 in women may be considered; 2 in men or 3 in women recommended"]}, {"t": "The bleeding rule", "l": ["HAS-BLED 3 or more is high bleeding risk", "High bleeding risk does not withhold anticoagulation", "The score modifies the dose with concomitant antiplatelet therapy"]}, {"t": "The two pathways", "l": ["Rate control is a heart rate under 110 b/min", "Rhythm control is restoration of normal sinus rhythm", "The choice depends on symptoms and quality of life", "Rhythm control for the unstable patient and for symptoms that reduce quality of life"]}, {"t": "the figure, the tree", "l": ["Unstable: emergent cardioversion", "Stable: symptoms decide, and palpitation, dyspnea, fatigue, chest pain, dizziness or syncope go to rhythm control", "Rhythm control: electrical or pharmacological, EF under 40% amiodarone, EF 40% or more propafenone or flecainide, sotalol for maintenance", "Rate control: unstable amiodarone and digoxin, EF under 40% beta blocker amiodarone digoxin, EF over 40% beta blocker calcium blocker digoxin, COPD calcium blocker amiodarone digoxin"]}, {"t": "Electrical cardioversion", "l": ["Indications: instability with AF or flutter, failed drugs with ongoing ischemia or heart failure, selected persistent AF", "Anteroposterior paddles are more effective than anterolateral", "AF 120-150 joules biphasic, atrial flutter 70-120 joules", "Pre-treat with amiodarone, flecainide or propafenone to improve success"]}, {"t": "Pharmacological cardioversion and the table", "l": ["Only in a stable patient, after the thromboembolic risk is considered", "Flecainide and propafenone when there is no structural heart disease, and not in atrial flutter", "Vernakalant and amiodarone in mild heart failure class I or II", "Only IV amiodarone with LVEF under 40% or significant aortic stenosis", "Amiodarone 5-7 mg/kg over 1-2 h then 50 mg/hr to 1.2 g in 24 h; ibutilide 1 mg over 10 min, not with a prolonged QT"]}, {"t": "Maintaining sinus rhythm", "l": ["Amiodarone for long term rhythm control in all AF patients", "Flecainide or propafenone with a normal LV and no structural disease", "Sotalol may be considered with a normal LV"]}, {"t": "Rate control by patient group", "l": ["LVEF 40% or more: beta blocker, diltiazem or verapamil first choice", "EF under 40%: beta blocker and/or digoxin", "Severe asthma or COPD: diltiazem, verapamil and/or digoxin", "Unstable or severely depressed LVEF: intravenous amiodarone for acute control"]}, {"t": "the table and the pre-excitation trap", "l": ["Verapamil 2.5-10 mg over 5 min then 40 mg b.i.d. to 480 mg; contraindicated in heart failure with reduced EF", "Diltiazem 0.25 mg/kg over 5 min then 5-15 mg/h, oral 60 mg t.i.d. to 360 mg", "Digoxin 0.5 mg bolus or 0.75-1.5 mg in 24 h, then 0.0625-0.25 mg daily; check renal function", "Amiodarone 300 mg in 250 mL of 5% dextrose over 30-60 min, then 900-1200 mg over 24 h", "Pre-excitation: no digoxin, no non-dihydropyridine calcium channel antagonist, no beta blocker, no intravenous amiodarone"]}, {"t": "Stroke prevention without cardioversion", "l": ["Mechanical valve or moderate to severe mitral stenosis: vitamin K antagonist", "New oral anticoagulant preferred over a vitamin K antagonist", "Target INR 2.0-3.0 if a vitamin K antagonist is used", "Antiplatelet monotherapy is not recommended at any stroke risk"]}, {"t": "Anticoagulation around cardioversion", "l": ["Unstable: emergency synchronized cardioversion", "Stable on therapeutic anticoagulation: immediate or elective", "Stable not anticoagulated: 3 weeks of therapeutic anticoagulation or a transesophageal echocardiogram", "High risk: duration over 48 hours or unknown, prosthetic valve, moderate to severe mitral stenosis, prior thromboembolism", "After cardioversion: 4 weeks, or omitted if 24 hours or less with a score of 0 in men or 1 in women"]}, {"t": "the figure, the special populations", "l": ["ACS with PCI: triple therapy 1 month or less, then dual therapy up to 12 months", "Chronic coronary syndrome with PCI: dual therapy up to 6 months; medically treated ACS up to 6 months", "High bleeding risk: rivaroxaban 15 mg, dabigatran 110 mg twice daily", "Stroke: start at 48 hours for TIA or mild, 5-7 days moderate, 10-14 days severe", "Intracerebral hemorrhage: modify risks, then start after 2-4 weeks"]}]}, "blocks": [{"h": "The four decisions", "flow": ["What is the stroke risk, which decides whether to anticoagulate at all", "What is the bleeding risk, which modifies the dose but never removes the indication", "Are there symptoms that reduce the quality of life, which chooses rhythm control", "How long has the AF lasted, which decides what must happen before cardioversion"]}, {"h": "Restoring the rhythm", "flow": ["Unstable: emergent synchronized cardioversion at 120-150 joules for AF and 70-120 for flutter", "Stable: prepare the patient first, 3 weeks of anticoagulation or a transesophageal echocardiogram", "Pharmacological cardioversion only when stable, and the left ventricle chooses the drug", "Maintain with amiodarone in everyone, or flecainide, propafenone or sotalol with a normal left ventricle"]}, {"h": "Controlling the rate", "flow": ["Target a rate under 110 beats per minute", "Beta blocker, diltiazem or verapamil when the ejection fraction is 40% or more", "Beta blocker and/or digoxin when the ejection fraction is under 40%", "Never digoxin, a non-dihydropyridine calcium channel antagonist, a beta blocker or intravenous amiodarone in pre-excited AF"]}, {"h": "Preventing the stroke", "flow": ["A mechanical valve or moderate to severe mitral stenosis means a vitamin K antagonist with an INR of 2.0-3.0", "Everyone else eligible takes a new oral anticoagulant in preference", "The score sets the band, and the bleeding score sets the dose", "Aspirin alone is never the answer, and after a stroke the timing is graded by severity"]}]},
"46": {"style": "flow", "map": {"c": "Tachyarrhythmia and bradyarrhythmia", "b": [{"t": "The definitions", "l": ["Tachyarrhythmia: heart rate above 100 /min", "Narrow complex: QRS < 0.12 sec", "Wide complex: QRS 0.12 sec or more", "Bradyarrhythmia: heart rate below 60 beats/min"]}, {"t": "The unstable list", "l": ["Hypotension, syncope, light-headedness", "Heart failure, shock", "Myocardial infarction, pulmonary edema", "Any one of them makes the tachycardia unstable"]}, {"t": "the figure, the regular ones", "l": ["Sinus tachycardia: SA node, constant P wave positive in lead II", "Atrial tachycardia: ectopic atrial focus, retrograde P in lead II", "AVNRT: P hidden in the QRS or after it", "AVRT: orthodromic narrow without a delta wave, antidromic wide with one", "Atrial flutter: single re-entry, saw tooth F waves"]}, {"t": "the figure, the irregular ones", "l": ["Atrial fibrillation: multiple re-entry, no P wave, fibrillatory f waves, total irregularity", "Multifocal atrial tachycardia: several foci, P morphology varies beat to beat", "Flutter with variable block is irregular too"]}, {"t": "the figure, the narrow tree", "l": ["QRS under 120 ms, then regular or irregular", "Regular with P visible and atrial rate above ventricular rate: atrial tachycardia or flutter", "Short RP under 70 ms: AVNRT or atrial tachycardia; over 70 ms: AVRT or atypical AVNRT", "Long RP with a retrograde P: atrial tachycardia, AVRT, atypical AVNRT; positive P: sinus tachycardia"]}, {"t": "the figure, three calls for VT", "l": ["Concordance: monophasic, same polarity in all precordial leads", "AV dissociation: fusion or capture beats", "QRS in V1 and V6 not fitting LBBB or RBBB", "Consistent with LBBB or RBBB argues for SVT"]}, {"t": "the figure, the unstable branch", "l": ["ABCDE: oxygen if SpO2 under 94%, monitor, treat reversible causes", "Synchronized shock up to 3 attempts", "Amiodarone 300 mg IV over 10-20 min or procainamide 10-15 mg/kg over 20 min", "Then repeat the synchronized shock"]}, {"t": "the figure, stable narrow regular", "l": ["Vagal manoeuvre, then adenosine 6 mg, 12 mg, 18 mg rapid IV bolus", "If it fails: broad QRS amiodarone 300 mg over 20 min or procainamide 10-15 mg/kg over 20 min", "Narrow QRS: verapamil, diltiazem or a beta blocker", "If it fails: synchronized shock up to 3 attempts"]}, {"t": "the figure, the other two stable sides", "l": ["Narrow irregular is probable AF: rate control with a beta blocker or diltiazem", "Digoxin or amiodarone when there is heart failure", "Broad irregular: treat as narrow if AF with bundle branch block", "2 g MgSO4 over 10 min for torsades de pointes"]}, {"t": "the table, the energies", "l": ["Narrow regular 50-100 J", "Narrow irregular 120-200 J biphasic or 200 J monophasic", "Wide regular 100 J", "Wide irregular: defibrillation, not synchronized"]}, {"t": "the table, the drugs", "l": ["Verapamil 5-10 mg over 2 min then 10 mg; diltiazem 0.25 then 0.35 mg/kg", "Metoprolol 2.5-5 mg then 5 mg every 5 min to 15 mg", "Procainamide 20-50 mg/min to 17 mg/kg, stop at QRS over 70 ms; amiodarone 150 mg every 10 min to 2.2 g in 24 h", "Sotalol 100 mg over 5 min, avoid with a prolonged QT; DC cardioversion when drugs fail"]}, {"t": "Bradyarrhythmia and its types", "l": ["Sinus rhythm: upright P in I, II, aVF, inverted in aVR", "Sick sinus syndrome: sinus bradycardia, sinus arrest, tachy-brady", "First degree: PR prolongation, rarely symptomatic", "Second degree type 1: progressive PR then a dropped beat; type 2: fixed PR with a dropped beat", "Third degree: atrioventricular dissociation"]}, {"t": "Slow AF and the bedside questions", "l": ["Slow AF: irregular RR interval without a recognizable P wave", "History: fever or travel, chest pain, cold intolerance and weight gain", "Headache, AMS, trauma, abdominal pain and distension, medication changes", "Examination: perfusion, fistula or dialysis catheter, existing device for malfunction"]}, {"t": "the figure, the slow algorithm", "l": ["Heart rate under 50, then ABCDE", "Life threatening features: atropine 0.5 mg, repeat every 3-5 min to 3 mg", "If ineffective: transcutaneous pacing, dopamine 2-20 µg/kg/min, or epinephrine 2-10 µg/min", "Hs and Ts: hypovolemia, hypoxia, acidosis, hypoglycemia, hyperkalemia, hypothermia, tension pneumothorax, tamponade, toxins, pulmonary and cardiac thrombosis"]}]}, "blocks": [{"h": "The two cuts that decide everything", "flow": ["The QRS width says where the rhythm comes from: under 0.12 sec narrow, 0.12 sec or more wide", "The patient says whether it is stable: hypotension, syncope, light-headedness, heart failure, shock, myocardial infarction or pulmonary edema", "Width chooses the drug, stability chooses the shock"]}, {"h": "Reading the strip", "flow": ["Rate first, then QRS width, then regularity, then the P wave", "Regular narrow with a P wave: sinus or atrial tachycardia, flutter", "Narrow with no P wave: AF if irregular, AVNRT or AVRT if regular", "Wide: concordance, AV dissociation, or a morphology that fits neither bundle branch means VT"]}, {"h": "Treating the fast rhythm", "flow": ["Unstable: synchronized shock, up to 3 attempts, then amiodarone or procainamide, then shock again", "Stable narrow regular: vagal manoeuvre, adenosine 6 then 12 then 18 mg", "Then the agents by width, and cardioversion when they fail", "Narrow irregular: rate control, with digoxin or amiodarone in heart failure", "Wide irregular: defibrillate, and magnesium for torsades"]}, {"h": "Treating the slow rhythm", "flow": ["Rate under 60 by definition, and the algorithm enters at 50", "ABC and oxygen, then atropine 0.5 mg every 3-5 min to 3 mg", "Then pacing, dopamine 2-20 µg/kg/min, or epinephrine 2-10 µg/min", "Look for the Hs and Ts, and treat the toxin with its antidote"]}]},
"45": {"style":"flow","map":{"c":"Nutrition protocol","b":[
{"t":"The stepwise start","l":["Assess on admission: energy 25-30 kcal/kg/d, protein 1.2-2.0 g/kg/d", "20% fewer calories if sedated or paralyzed", "Stable and able to eat: oral within 24 hours; not able: enteral within 48 hours", "Enteral contraindicated: no malnutrition risk waits 7-10 days for parenteral, high risk starts it as soon as possible"]},
{"t":"the figure, the branches","l":["Oral diet plus supplement, and if 60-70% of the target is not met within 5 days, enteral plus oral", "Low risk of malnutrition initiates total parenteral nutrition after 7 days, high risk as early as possible", "High risk by scores: Nutric 5 or more, MUST 2 or more, NRS-2002 5 or more; or ICU stay over 2 days, ventilated, underfed over 5 days"]},
{"t":"Contraindications to enteral nutrition","l":["Uncontrolled shock, uncontrolled life threatening hypoxemia, hypercapnia or acidosis", "Overt bowel ischemia, active upper GI bleeding, abdominal compartment syndrome", "High output fistula with no reliable access distal to it", "Gastric aspirate above 500 ml per 6 hours, intractable vomiting and diarrhea"]},
{"t":"Energy estimation and the route","l":["Indirect calorimetry from 100% of the measurement, predictive equation from 70%, volumetric CO2 from 100% of VCO2", "Gastric route is the standard of care; post-pyloric for high aspiration risk or gastric intolerance"]},
{"t":"Initiation and advancement","l":["Start at 25% of the feeding target, reach 60-70% within 3-5 days", "Divide the volume over 20 hours as a continuous infusion", "Supplemental parenteral nutrition if 60% is not met after 7 days"]},
{"t":"Tolerance and gastric residual volume","l":["Assess vomiting, pain, distension, rising intra-abdominal pressure and a high residual", "Residual volume is not part of routine care; do not hold feed above 500 ml without other signs", "200-500 ml raises concern and calls for aspiration precautions", "Pain, distension or an x-ray of intolerance: withhold until resuscitated and stable"]},
{"t":"Diarrhea and the figure","l":["Diarrhea is above 200 g a day or 3 or more liquid stools a day; consider a small peptide formula", "Address hyperosmolar drugs, C. difficile, formula components and aseptic technique", "Gastric intolerance: low rate or stop, prokinetics, then post-pyloric; bowel paralysis: low rate, measure intra-abdominal pressure, laxative and prokinetics; lower bowel: keep a low rate, stop laxatives, exclude infection, stop hyperosmolar drugs"]},
{"t":"the figure, the monitors","l":["Thiamine 100-200 mg intravenously a day and a screen for refeeding", "Intolerance: gastric distension, vomiting, residual above 500 ml, answered with metoclopramide and erythromycin", "Refeeding: daily potassium, magnesium and phosphate; phosphate under 0.65 or a fall over 0.16 restricts energy for 48 hours", "Count non-nutritional energy: 500 ml of glucose 5% is 85 kcal, 100 ml of Dipeptiven 55, 100 ml of propofol 110"]},
{"t":"Refeeding syndrome","l":["Phosphate under 0.65 mmol/L or a fall of more than 0.16 within 72 hours of starting enteral nutrition", "Profound hypophosphatemia, hypokalemia and hypomagnesemia", "Nausea, lethargy, respiratory and cardiac failure, hypotension, arrhythmia, delirium, coma, death"]},
{"t":"the figure, risk and the feeding ladder","l":["Minor: BMI under 18.5, weight loss over 10% in 3-6 months, little or no intake over 5 days, alcohol or drugs including insulin, chemotherapy, antacids, diuretics", "Major: BMI under 16, weight loss over 15%, intake under 10 days, low phosphate, potassium or magnesium", "Very high: BMI under 14, intake over 15 days, low phosphate, potassium or magnesium", "Low risk 15-25 then 30; high risk 10-15, 15-25, 25-30; very high risk 5-10, 10-20, 20-30; sodium under 1 mmol/kg/d and thiamine 200-300 mg a day"]},
{"t":"Parenteral nutrition, when and how much","l":["Withheld 7 days in the low risk patient; on admission for high risk or severe malnutrition when enteral is not feasible; to supplement after 7-10 days under 60%", "20 kcal/kg/d or 80% of estimated needs with protein 1.2 g/kg/d, and no routine parenteral glutamine", "Carbohydrate 60-70% as dextrose at 3.4 kcal/g, at most 5 mg/kg/min, which is 500 g a day at 70 kg", "Fat 30-40% at 9 kcal/g, tolerance 2.5 g/kg and 60% of energy; protein from 1.2 g/kg/d; fluid 30 ml/kg/d"]},
{"t":"the figure, the calculation","l":["70 kg: energy 70 times 25 is 1750 kcal, protein 70 times 1.5 is 100 g", "70% carbohydrate is 1225 kcal, which is about 1400 cc of D25%; 30% fat is 525 kcal, about 60 cc of fat 2%", "Amino acid 10% is 1000 cc; total 2460 cc", "High osmolarity needs a central line; under 850 mOsm/L a dedicated peripheral line"]},
{"t":"the table and the table","l":["Baseline, then daily in week one, then weekly: glucose, sodium, potassium, calcium, magnesium, phosphate, urea and creatinine", "Liver panel: ALT and AST weekly, alkaline phosphatase, bilirubin and albumin twice weekly then weekly; CBC and triglycerides weekly", "Copper, zinc and ferritin after a month then every 3 months; thyroid function every 6 months", "Access: short peripheral under 600 mOsm/L, midline under 900, PICC for 3 months, nontunnelled and tunnelled central lines for the rest"]},
{"t":"Special populations","l":["Obese: 11-14 kcal/kg actual weight at BMI 30-50, 22-25 of ideal above 50; protein 2.0 g/kg ideal at 30-40 and 2.5 above 40", "Burns: glucose 5-7 mg/kg/min as half the calories, protein 1.5-2 g, glutamine 0.3-0.5 g/kg for 10-15 days above 20% surface area", "Liver failure: standard formulas, no benefit from branched-chain amino acids; respiratory failure: high lipid low carbohydrate not recommended", "Acute kidney injury: standard formula, protein 1.2-2 g/kg, up to 2.5 on dialysis or continuous replacement, never restricted to delay dialysis"]},
{"t":"the figure, the four phases","l":["Acute days 1-4: progressive feeding, protein at 25%, 50% and 75%", "Post acute ICU beyond day 5: 70% of the predictive equation or 100% of calorimetry, protein at least 1.3 g/kg", "Post ICU: 125% of the predictive equation or 30 kcal/kg, protein 1.5-2 g/kg", "After discharge: 150% or 35 kcal/kg, protein 2-2.5 g/kg, with oral supplements"]}
]},"blocks":[
{"h":"The numbers to carry","flow":["25-30 kcal/kg/d and 1.2-2.0 g of protein, with 20% less when sedated", "Start at 25% and reach 60-70% in 3-5 days over 20 hours", "Phosphate under 0.65 or a fall over 0.16 means refeeding, and energy is restricted for 48 hours"]},
{"h":"The order in enteral feeding","flow":["Can the patient eat, and is enteral nutrition contraindicated", "Set the target, then the route, then the rate", "Watch tolerance and watch refeeding, and count non-nutritional calories"]},
{"h":"The order in parenteral nutrition","flow":["Only when enteral is contraindicated or insufficient after 7-10 days", "Energy first, then carbohydrate at 60-70%, fat at 30-40%, protein from 1.2 g/kg", "The osmolarity chooses the line, and the table chooses the labs"]},
{"h":"The two traps","flow":["A gastric residual alone is not a reason to stop feeding; the other signs decide", "Propofol, glucose and citrate are calories too, so count them or you overfeed"]}
]},
};

window.SUMMARIES[37].map.b.push({ t: "the figure, the algorithm", l: [
  "Population table: medical Padua 4, surgical Caprini 5, critically ill almost all at high risk",
  "Orthopedic is the operation itself, trauma is AIS 3 or ISS 10",
  "Bleeding risk high: mechanical, bleeding risk low: pharmacological",
  "BMI 40 or weight 100 kg, then the creatinine clearance, then the drug",
  "Durations: medical and critically ill until discharge, surgical 28 days, orthopedic 35 days",
  "Trauma: 6 weeks for limb or pelvis, 3 months for spinal cord, 6 weeks for spine fracture"] });
window.SUMMARIES[37].blocks.push({ h: "The algorithm in five questions", flow: [
  "What population is this, which decides the score",
  "Is the VTE risk high, which decides whether to act at all",
  "Is the bleeding risk high, which decides drug or machine",
  "Is the patient above 100 kg or a BMI above 40, which changes the dose",
  "What is the creatinine clearance, which chooses the agent",
  "How long, which the population also decides"] });
window.SUMMARIES[41].map.b.push({t:"TRALI and TACO", l:["TRALI: new acute lung injury during or within six hours of transfusion, not explained by another risk factor","Type I: no ARDS risk factors, P/F 300 or less or SpO2 under 90%, bilateral edema, no left atrial hypertension","Type II: ARDS risk factors or mild ARDS, worse on transfusion, stable 12 hours before","the figure: every overload marker yes in TACO, no in TRALI"]});
window.SUMMARIES[41].blocks.push({h:"Telling TRALI from TACO", flow:["Timing does not decide it; the overload markers do","BNP above 250, wedge above 18, E/e' above 14, pedicle above 65 mm, effusions, positive balance, response to diuretic","TRALI: all of those are no"]});


window.SUMMARIES[48] = {"style": "flow", "map": {"c": "Acute coronary syndrome", "b": [
{"t": "The spectrum", "l": ["Acute coronary syndrome: recent changes in symptoms or signs, with or without ECG changes, with or without a troponin rise", "The two final diagnoses are acute myocardial infarction and unstable angina", "Myocardial injury is troponin release from a cause other than ischemia, not meeting the infarction criteria", "Unstable angina: ischemia at rest or on minimal exertion without cardiomyocyte injury"]},
{"t": "The fourth universal definition", "l": ["A rise and/or fall of troponin with at least one value above the 99th percentile upper reference limit", "Plus one of: symptoms, new ischemic ECG changes, pathological Q waves", "Or imaging evidence of new loss of viable myocardium or a new regional wall motion abnormality", "Or a coronary thrombus at angiography or autopsy"]},
{"t": "The clinical findings of unstable angina", "l": ["Prolonged angina at rest, more than 20 min", "New onset of severe angina", "Angina increasing in frequency, longer in duration, or lower in threshold", "Angina after a recent myocardial infarction"]},
{"t": "The five types", "l": ["Type 1: spontaneous, plaque rupture", "Type 2: ischemic imbalance, increased demand or decreased supply, as anemia, tachyarrhythmia, coronary spasm", "Type 3: death with biomarkers unavailable", "Type 4a: related to percutaneous coronary intervention, troponin above 5 times the 99th percentile; type 4b: stent thrombosis", "Type 5: related to bypass grafting, above 10 times the 99th percentile plus new Q waves, block, occlusion or imaging loss"]},
{"t": "the figure, the presentation", "l": ["Asymptomatic or mild, then increasing chest pain, then persistent chest pain, then cardiogenic shock or acute heart failure, then cardiac arrest", "ECG normal or ST depression on the non-ST-elevation side, ST elevation or arrhythmia on the ST-elevation side", "Working diagnosis: non-ST-elevation acute coronary syndrome or ST-elevation myocardial infarction", "Final diagnosis: unstable angina, non-ST-elevation myocardial infarction, or ST-elevation myocardial infarction"]},
{"t": "The chest pain and the extra symptoms", "l": ["Retrosternal pain, pressure or heaviness radiating to the left arm, both arms, the right arm, the neck or the jaw", "Intermittent, usually several minutes, or persistent", "Additional: sweating, nausea, vomiting, epigastric pain, dyspnea, syncope", "the table mimics: cardiac, pulmonary, vascular, gastrointestinal, orthopedic, anxiety"]},
{"t": "the figure, the diagnostic algorithm", "l": ["Chest pain, then the ECG, then the baseline troponin and its change at 1, 2 and 3 hours", "Normal ECG, negative troponin, no change: ruled out, non-cardiac", "T wave inversion or ST depression, borderline troponin with change: observation, unstable angina or other cardiac", "ST elevation, high troponin with change: ruled in, non-ST-elevation or ST-elevation myocardial infarction"]},
{"t": "the table, the patterns", "l": ["ST elevation above 1 mm in 2 contiguous leads except V2-V3", "V2-V3: 2.5 mm in a male under 40, 2.0 mm in a male of 40 or more, 1.5 mm in a female at any age", "Posterior: ST depression in V1-V3 with a positive terminal T wave, confirmed by 0.5 mm or more in V7-V9", "Wellens: type A biphasic T, type B deeply and symmetrically inverted, critical left anterior descending stenosis", "LBBB or paced: concordant ST elevation 1 mm or depression 1 mm in V1-V3, or a discordant ST to S ratio of 0.25 or more", "Left main: ST depression 1 mm or more in eight or more leads with ST elevation in aVR and/or V1"]},
{"t": "Reperfusion in STEMI", "l": ["Under 12 hours: primary PCI if within 120 min of the diagnosis, otherwise fibrinolysis with no contraindication", "Fibrinolysis failure: under 50% ST resolution at 60-90 min, or instability or worsening ischemia at any time, then rescue PCI", "Routine PCI 2 to 24 hours after successful fibrinolysis", "12 to 48 hours: primary PCI with ongoing ischemia, heart failure, instability or life-threatening arrhythmia, and consider it in the stable asymptomatic patient", "Beyond 48 hours: the same indications, and routine PCI not indicated in the stable asymptomatic patient"]},
{"t": "the figure, the pathway", "l": ["Diagnosis, then time to PCI: 120 min or less to primary PCI", "More than 120 min: fibrinolysis with a bolus, then transfer to a PCI centre", "Wire crossing is reperfusion at 90 min", "Criteria met: routine PCI; not met: rescue PCI"]},
{"t": "the table, the fibrinolytics", "l": ["Alteplase accelerated: 15 mg bolus, then 0.75 mg/kg to 50 mg over 30 min, then 0.5 mg/kg to 35 mg over 60 min", "Tenecteplase single bolus over 5-10 sec: 30 mg under 60 kg, 35 mg 60-69, 40 mg 70-79, 45 mg 80-89, 50 mg 90 or more", "Reteplase 10 units over 2 min, then 10 units at 30 min", "Streptokinase 1.5 million units over 30-60 min, cheaper, inferior, neutralizing antibodies and hypersensitivity on repeat use"]},
{"t": "the figure, the periprocedural drugs", "l": ["Primary PCI: aspirin plus a P2Y12 inhibitor plus heparin, enoxaparin or bivalirudin", "Aspirin 150-300 mg loading, 75-100 mg maintenance; clopidogrel 600 mg loading, 75 mg maintenance; prasugrel 60 then 10 mg; ticagrelor 180 then 90 mg twice daily", "Heparin 70-100 IU/kg, or 50-70 with a glycoprotein IIb/IIIa inhibitor; enoxaparin 0.5 mg/kg; bivalirudin 0.75 mg/kg then 1.75 mg/kg/hr", "Fibrinolysis: aspirin plus clopidogrel 300 mg plus heparin 60 IU/kg to 4000 IU then 12 IU/kg/hr, or enoxaparin, or fondaparinux with streptokinase only"]},
{"t": "the figure, the long term regimen", "l": ["Default: aspirin plus a P2Y12 inhibitor for 1 month, then a choice at 3, 6 and 12 months", "High ischemic risk follows the same ladder", "After 12 months aspirin alone, or aspirin with rivaroxaban in the high risk patient, or a P2Y12 inhibitor alone"]},
{"t": "the table, the medical therapy", "l": ["Intravenous beta blocker at presentation for primary PCI, no acute heart failure, systolic above 120 mmHg; oral with heart failure or an ejection fraction of 40% or less", "Intravenous nitrates with hypertension or heart failure, routine use not recommended; contraindicated in hypotension, right ventricular infarction, and phosphodiesterase type 5 inhibitors within 48 hours", "High intensity statin, LDL under 1.8 mmol/L or a 50% reduction", "ACE inhibitor within 24 hours with heart failure, systolic dysfunction, diabetes or an anterior infarct, with an ARB if intolerant", "Mineralocorticoid receptor antagonist with an ejection fraction of 40% or less plus heart failure or diabetes, no renal failure or hyperkalemia"]},
{"t": "NSTEMI and the figure", "l": ["Criteria: persistent chest discomfort or ischemic symptoms, ECG criteria, and the troponin level", "ECG: ST depression 0.5 mm or more in 2 contiguous leads, and/or T wave inversion 1 mm or more in 2 contiguous leads", "Rapid troponin algorithms 0/1 hour and 0/2 hours, repeat sampling with ongoing or recurrent pain", "Immediate invasive in under 2 hours: instability or shock, refractory pain, life-threatening arrhythmia, acute heart failure, ST depression over 1 mm in 6 leads with ST elevation in aVR and/or V1", "Early invasive in under 24 hours: confirmed NSTEMI, dynamic ST changes, GRACE above 140, transient ST elevation; selective invasive for the rest"]}
]}, "blocks": [
{"h": "The four decisions", "flow": ["Is this acute coronary syndrome at all, and which final diagnosis", "Is the ST segment elevated, which chooses the pathway", "How long has the pain lasted, which decides reperfusion", "Is the patient stable, which decides how fast the angiography must be"]},
{"h": "The STEMI pathway", "flow": ["Diagnose with ST elevation above 1 mm in 2 contiguous leads, respecting the V2-V3 thresholds", "Under 12 hours: primary PCI within 120 min, otherwise fibrinolysis", "Fibrinolysis failed: rescue PCI at once; fibrinolysis succeeded: routine PCI in 2 to 24 hours", "Over 12 hours: intervene for ongoing ischemia, heart failure, instability or arrhythmia, and not routinely in the stable patient beyond 48 hours"]},
{"h": "The drugs", "flow": ["Periprocedural: aspirin, a P2Y12 inhibitor, and an anticoagulant, chosen by whether it is intervention or lysis", "Long term: aspirin plus a P2Y12 inhibitor for a year, then aspirin alone or with rivaroxaban in the high risk patient", "the table: beta blocker, nitrate, statin, ACE inhibitor or ARB, and a mineralocorticoid receptor antagonist by indication", "Never a nitrate in hypotension, right ventricular infarction, or recent phosphodiesterase type 5 inhibitor"]},
{"h": "The traps", "flow": ["A posterior infarct hides as ST depression in V1-V3, so look at V7-V9", "Left bundle branch block needs the concordant and discordant criteria, not the ST segment alone", "A pacemaker prevents ST interpretation, and the patient may need urgent angiography", "A raised troponin alone is injury, not infarction, so the definition needs the whole picture"]}
]};


window.SUMMARIES[49] = {"style": "flow", "map": {"c": "Hypertensive emergencies", "b": [
{"t": "The definition", "l": ["Severely elevated blood pressure, usually systolic above 180 mmHg and/or diastolic above 120 mmHg", "AND acute, life-threatening organ damage", "The key organs: brain, arteries, retina, kidney, and/or heart", "The two parts are joined by AND, so a number alone is not the diagnosis"]},
{"t": "Urgency against emergency", "l": ["Elevated blood pressure without organ damage is uncontrolled hypertension or hypertensive urgency", "Urgency: no need for reduction, life style modification and oral therapy", "Emergency: a target and an intravenous agent", "The organ damage decides, not the number"]},
{"t": "The initial investigations", "l": ["Complete blood count", "Sodium, potassium, urea and creatinine", "Lactate dehydrogenase", "Electrocardiogram and fundoscopy", "Further tests follow the symptoms and the differential of each associated condition"]},
{"t": "The target ladder", "l": ["The principle is a gradual reduction in a controlled manner", "First hour: a 25% reduction", "4 to 6 hours: under 160/100 mmHg", "24 to 48 hours: under 140/90 mmHg"]},
{"t": "When the ladder is skipped", "l": ["Immediate reduction may be needed in acute coronary syndrome, cardiogenic pulmonary edema, and aortic dissection", "Those three are the exceptions to the gradual principle"]},
{"t": "the table, the beta blocker", "l": ["Esmolol 500-1000 micrograms/kg bolus over 1 min, or 50-250 micrograms/kg/min infusion", "Contraindicated in sinus bradycardia, sick sinus syndrome, second or third degree block, heart failure"]},
{"t": "the table, the mixed blocker", "l": ["Labetalol 0.25-0.5 mg/kg bolus, or 2-4 mg/min infusion, then 5-20 mg/h", "Non-selective alpha-1 and beta blocker", "Contraindicated in asthma, heart failure, second or third degree block, cardiogenic shock"]},
{"t": "the table, the arterial dilators", "l": ["Nicardipine 5 mg/h, up by 2.5 mg/h every 15 min to 15 mg/h; contraindicated in liver failure", "Clevidipine 1-2 mg/h, increased every 2 min; contraindicated in soy and egg allergy, defective lipid metabolism, severe aortic stenosis", "Both are calcium channel blockers acting on arteries, and both cause reflex tachycardia"]},
{"t": "the table, the nitric oxide donors and the alpha blocker", "l": ["Nitroglycerine 5-200 micrograms/min, up by 5 every 5 min; a venous dilator; no severe anemia, no right sided infarct, no phosphodiesterase-5 inhibitor", "Nitroprusside 0.25-10 micrograms/kg/min, maximal dose only 10 min; arterial and venous; thiocyanate, cyanide, acidosis", "Phentolamine 1-10 mg bolus, then 0.5-2 mg/min if needed; non-selective alpha blocker; tachyarrhythmias, orthostatic hypotension, chest pain", "In neurological emergency the recommended agents are nicardipine, clevidipine and labetalol"]}
]}, "blocks": [
{"h": "The three questions", "flow": ["Is there acute organ damage, which separates emergency from urgency", "Is there one of the three exceptions, which skips the gradual ladder", "Which organ is damaged, which chooses the agent"]},
{"h": "The ladder", "flow": ["First hour: 25% down", "4 to 6 hours: under 160/100 mmHg", "24 to 48 hours: under 140/90 mmHg", "Neurological involvement: nicardipine, clevidipine or labetalol, and recheck the neurology"]},
{"h": "The drugs by site of action", "flow": ["Beta-1: esmolol", "Alpha-1 and beta: labetalol; alpha only: phentolamine", "Calcium channel, arterial: nicardipine and clevidipine", "Nitric oxide donors: nitroglycerine venous, nitroprusside arterial and venous"]}
]};


window.SUMMARIES[50] = {"style": "flow", "map": {"c": "Acute and chronic heart failure", "b": [
{"t": "Acute heart failure", "l": ["Rapid or gradual onset of symptoms or signs leading to urgent attention, unplanned admission or an emergency visit", "Acute decompensated in a known patient, de novo in a new one", "Four profiles by congestion and perfusion: wet-warm 70%, wet-cold 20%, dry-warm 9%, dry-cold 1%"]},
{"t": "The 7 Ps", "l": ["Phenotypes: the four subtypes", "Pathophysiology: vasodilator and diuretic for congestion, inotrope for perfusion", "Precipitants, pathology, polymorbidities", "Iatrogenic harms, and preferences and ethics evaluated early"]},
{"t": "the table by profile", "l": ["Warm-dry: up-titrate oral therapy, treat comorbidities", "Warm-wet: vasodilator for redistribution, diuretic for accumulation, consider renal replacement", "Cold-dry: fluid challenge if responsive, inotrope", "Cold-wet: vasodilator if the pressure allows, inotrope, vasopressor for refractory hypotension, diuretics once perfusion returns, mechanical support if refractory"]},
{"t": "the figure, congestion and perfusion", "l": ["Congestion yes or no, then perfusion adequate or inadequate", "Congestion: crackles, edema, raised JVP; dilated IVC, B-lines, high VExUS; CVP above 12, wedge above 15", "Hypoperfusion: pulse pressure under 25%, altered mentation, delayed refill; low LVOT VTI; lactate above 2, power under 0.6 W, gap above 6"]},
{"t": "the figure, the ultrasound", "l": ["E/e' is left ventricular pressure, B-lines are lung water", "Neither raised: normal", "E/e' alone: hemodynamic congestion", "Both: hemodynamic and pulmonary; B-lines alone: pulmonary without hemodynamic, so look for another cause"]},
{"t": "The diuretic rules", "l": ["Loop diuretics are the backbone", "Naive: at least 20-40 mg furosemide equivalent IV", "On oral at home: 2 times the home dose, at least 80 mg a day", "Insufficient: sodium under 50-70 mEq/L at 2 h, or output under 100-150 mL/hour in 6 h"]},
{"t": "Doubling and combining", "l": ["Double and repeat up to 400-600 mg of furosemide", "At the maximum with congestion: thiazide, acetazolamide, spironolactone", "the figure: first 24 hours by starting dose and response, after 24 hours by the 24 hour output"]},
{"t": "the table, the three loops", "l": ["Potency furosemide 40, bumetanide 1, torsemide 20", "Maximum daily IV: 600 mg, 10 mg, 200 mg", "Metabolism: 50% renal, 50% hepatic, 80% hepatic", "Effect: 6-8 h, 4-6 h, 6-8 h"]},
{"t": "the table, the steps", "l": ["Step 1: 40 mg plus 5 mg/hr, no metolazone", "Step 2: 80 mg plus 10 mg/hr, metolazone 5 mg once daily", "Step 3: 80 mg plus 20 mg/hr, 5 mg twice daily", "Step 4: 80 mg plus 30 mg/hr, 5 mg twice daily; move up if output is under 3 L a day"]},
{"t": "Chronic heart failure", "l": ["A syndrome of symptoms or signs from a structural or functional abnormality with raised natriuretic peptide or congestion", "Reduced 40% or less, mildly reduced 41-49%, preserved 50% or more"]},
{"t": "The four stages", "l": ["A: at risk, no symptoms, no structural disease, no biomarkers", "B: pre-heart failure, structural disease or raised filling pressures or biomarkers", "C: structural disease with current or previous symptoms", "D: marked symptoms despite optimized therapy"]},
{"t": "the figure, stage A and B", "l": ["A: control pressure, SGLT2 inhibitor in diabetes and vascular disease, manage vascular disease, genetic counselling, natriuretic peptide screening and a risk score", "B: ACE inhibitor or ARB, beta blocker", "B with EF 30% or less, over 1 year survival and over 40 days after infarction: defibrillator", "Non-ischemic cardiomyopathy: genetic counselling"]},
{"t": "the figure, stage C", "l": ["Reduced EF: ARNI in NYHA II-III or ACE inhibitor or ARB in II-IV, beta blocker, MRA, SGLT2 inhibitor, diuretic as needed", "Persistent: hydralazine nitrate, defibrillator, resynchronization with defibrillator", "Preserved EF: diuretic, SGLT2 inhibitor, ARNI, MRA, ARB", "Stage D: mechanical device, transplant"]},
{"t": "the figure, the special population", "l": ["Ivabradine: NYHA II-III, sinus rhythm above 70 on maximal beta blockers", "Vericiguat: NYHA II-IV, EF under 45%, recent heart failure or IV diuretics, raised peptides", "Digoxin: symptomatic reduced EF", "Potassium binder: hyperkalemia on a renin-angiotensin-aldosterone inhibitor"]}
]}, "blocks": [
{"h": "The two questions at the bedside", "flow": ["Is the patient wet, meaning congested", "Is the patient cold, meaning hypoperfused", "The pair of answers is the profile, and the profile is the treatment"]},
{"h": "The diuretic ladder", "flow": ["Start at 20-40 mg if naive, or 2 times the home dose", "Check sodium at 2 hours and volume at 6 hours", "Double to 400-600 mg, then combine with a thiazide", "After 24 hours the output decides, and an SGLT2 inhibitor is the third add-on"]},
{"h": "The long term", "flow": ["Find the stage first, then the ejection fraction", "Reduced: ARNI or ACE inhibitor or ARB, beta blocker, MRA, SGLT2 inhibitor", "Preserved: diuretic, SGLT2 inhibitor, ARNI, MRA, ARB", "Then the special drugs by their own criteria"]},
{"h": "The traps", "flow": ["A low saturation is not the same as low perfusion", "A high pressure is not the same as warm", "The naive patient and the home-diuretic patient start at different doses", "The combination comes only at the maximum dose"]}
]};


window.SUMMARIES[51] = {"style": "flow", "map": {"c": "Traumatic brain injury", "b": [
{"t": "Grades and the goal", "l": ["Mild 13-15, moderate 9-12, severe 8 or less", "The goal is to prevent the physiological derangement that leads to secondary brain injury"]},
{"t": "the table, the targets", "l": ["Oximetry 90% or more, PaO2 above 60, PaCO2 35-45", "Systolic above 100, ICP 20-25, PbtO2 15 or more, CPP 60 or more", "pH 7.35-7.45, glucose 80-180, sodium 135-145", "INR 1.4 or less, platelets 75 thousand or more, hemoglobin 8 or more, temperature 36-38"]},
{"t": "Airway", "l": ["Intubate at a score of 8 or less", "Short acting agents, because the neurological assessment is temporal", "Propofol is strongly recommended; succinylcholine and rocuronium for induction"]},
{"t": "Breathing", "l": ["PaO2 100 or more and saturation 90% or more", "PaCO2 35-40", "No hyperventilation in the first 24 hours, cerebral blood flow is critically low", "Brief hyperventilation only for herniation or refractory pressure, with jugular venous oxygen"]},
{"t": "Circulation and volume", "l": ["Systolic 100 or more; normal saline first; norepinephrine if CPP under 60 despite volume", "Euvolemia, CVP 5-7, invasive monitoring in severe injury", "Volume is not withheld for fear of edema, and hypervolemia is avoided because of ARDS"]},
{"t": "Blood and coagulation", "l": ["Hemoglobin above 8 g/dL", "INR 1.4 or less, with FFP, vitamin K, factor VII as indicated", "Correct INR and platelets before ventriculostomy or intracranial surgery", "Transfuse platelets under 75 thousand"]},
{"t": "Seizures, tracheostomy, Berne-Norwood", "l": ["Seizures are immediate, early 0-7 days, or late beyond 7 days", "VISAGE 3 or more predicts weaning; tracheostomy within 7 days", "Berne-Norwood moderate: hematoma above 8 cm, contusion above 2 cm, multiple contusions, progression at 24 h, SAH with abnormal CTA", "High risk: progression at 72 h, craniotomy, ICP monitor"]},
{"t": "Sodium, glucose, nutrition", "l": ["Sodium 135-145 normally, 145-160 with hypertonic saline for pressure", "Glucose 80-180, monitored often once fed, regular insulin first", "Enteral within 24 hours, basal calories by day 5 and not later than day 7", "Parenteral nutrition cautiously, because of the glucose load"]},
{"t": "Surgery and sympathetic activity", "l": ["No non-emergent general anesthesia in moderate or severe injury until stable", "Emergency surgery keeps systolic above 100 and PaO2 100 or more with saturation 90%", "Propranolol 20 mg every 8 h up to 240 mg a day for a rate under 100", "Clonidine, dexmedetomidine, fentanyl as alternatives"]},
{"t": "the figure, the survey", "l": ["Airway and C-spine, breathing, circulation, disability, exposure, adjuncts", "Ventilation 6-8 mL/kg with PEEP 5; fluid 2.5-3 L a day of normal saline, no dextrose saline", "Urine output above 250 mL/hr needs a specific gravity, and sodium under 135 suggests SIADH or salt wasting", "Steroid: no high dose; hydrocortisone 50 mg every 6 h only in induced hypopituitarism"]},
{"t": "ICP monitoring and the tiers", "l": ["Monitor a severe injury with an abnormal CT, or a normal CT with two of age above 40, posturing, systolic under 90", "Treat 22 or more; CPP 60-70; head up 30 degrees; temperature 36-37, no prophylactic hypothermia", "Tier 1: CSF drainage and osmotherapy to sodium 145-150", "Tier 2 within 60 min: repeat CT, sodium 155-160, RASS minus 5, paralysis, CPP above 70, PbtO2 above 20", "Tier 3: repeat CT, craniectomy, mild hypothermia 35-36, barbiturate coma"]},
{"t": "Surgery by lesion", "l": ["Epidural: above 30 cm3, or acute with score under 9 and anisocoria; monitor under 5 mm shift with score above 8", "Subdural: above 10 mm or 5 mm shift regardless of score; smaller if the score drops 2 points, pupils fixed, or ICP above 20", "Intraparenchymal: refractory pressure, above 20 cm3 with 5 mm shift in score 6-8, or above 50 cm3", "SAH with score under 9: ventriculostomy; posterior fossa distortion or hydrocephalus: evacuate"]}
]}, "blocks": [
{"h": "The order at the door", "flow": ["Airway at a score of 8 or less, with the spine held", "Breathing to a PaO2 of 100 and a PaCO2 of 35-40, no hyperventilation in the first day", "Circulation to a systolic of 100 or more, normal saline, norepinephrine if the perfusion pressure falls", "Then the scan, and the operating theatre for the lesion that needs it"]},
{"h": "The numbers to carry", "flow": ["ICP 22 or more is treated, CPP 60-70, PbtO2 above 20", "Sodium 135-145, and 145-160 with hypertonic saline", "Hemoglobin above 8, INR 1.4 or less, platelets above 75 thousand", "Glucose 80-180 in the table and 150-180 in the text"]},
{"h": "The pressure ladder", "flow": ["Tier 0: head up, sedation, sodium 135-140", "Tier 1: CSF drainage, osmotherapy to 145-150", "Tier 2 at 60 minutes: repeat CT, sodium 155-160, deep sedation, paralysis, CPP above 70", "Tier 3: craniectomy, hypothermia 35-36, barbiturate coma"]},
{"h": "The supportive bundle", "flow": ["Feed enterally within 24 hours, basal calories by day 5 to 7", "Propranolol for sympathetic storms, mechanical prophylaxis by Berne-Norwood", "Tracheostomy within 7 days when VISAGE is 3 or more", "No high dose steroid, and no elective surgery until the brain is stable"]}
]};


window.SUMMARIES[52] = {"style": "flow", "map": {"c": "Acute spinal cord injury", "b": [
{"t": "Airway", "l": ["ABCDE first", "Emergency: rapid sequence induction with a videolaryngoscope; succinylcholine usable within the first 48 hours", "Non-emergency: fiberoptic scope if the mouth opens under 2.5 cm"]},
{"t": "The ASIA scores", "l": ["Motor 100 points from 10 key muscles, C5-T1 and L2-S1", "Sensory 112 points from 28 dermatomes"]},
{"t": "NEXUS, when not to image", "l": ["Age under 60 and all five", "No posterior midline tenderness, no deficit, alertness with a score of 15", "No intoxication, no distracting injury"]},
{"t": "Imaging", "l": ["High-quality CT of the cervical spine first", "3-view series if CT is unavailable: anteroposterior, lateral, odontoid", "MRI within 48 hours when feasible"]},
{"t": "The MAP push", "l": ["Treat a systolic under 90", "Mean arterial pressure above 85-90 for 7 days", "Stop early if no improvement after 72 hours, or if the transection is complete", "Volume 1-2 L, dopamine or norepinephrine, atropine 0.5-1.0 mg for bradycardia, and no phenylephrine above T6"]},
{"t": "Respiratory", "l": ["Diaphragm C3-C5, so pulmonary complications are common", "Bundle: abdominal belt, mechanical-assisted insufflation, beta-2 agonist with anticholinergic", "Tracheostomy C2-C5, or C6-C7 after a failed extubation", "Influenza and pneumococcal vaccination"]},
{"t": "Gut, vein and kidney", "l": ["High cervical: reflux and delayed emptying; gallbladder disease above T10; ileus and lost sphincter control", "Fluid and fiber, then rectal stimulation, suppositories, enemas; PPI 20 mg every 12 hours", "Heparin within 72 hours with compression, at least 8 weeks, no routine IVC filter", "Catheter early, then intermittent catheterization, void trial if sensation remains"]},
{"t": "Drugs and pain", "l": ["Methylprednisolone is highly debated, three trials, no level one evidence", "Multimodal analgesia with ketamine and an opioid during surgery", "Neuropathic pain: gabapentinoid and tricyclic antidepressant for 6 months"]}
]}, "blocks": [
{"h": "The order at the door", "flow": ["ABCDE, with the airway planned for the cervical spine", "ASIA score, then NEXUS to decide on imaging", "CT first, MRI within 48 hours", "Then the pressure, the lungs, the gut, the veins and the bladder"]},
{"h": "The numbers", "flow": ["Systolic under 90 is treated; MAP above 85-90 for 7 days", "Motor 100, sensory 112", "At least 8 weeks of thromboprophylaxis", "PPI 20 mg every 12 hours"]},
{"h": "The three controversies", "flow": ["Steroids: no level one evidence, routine use highly controversial", "Inferior vena cava filters: not routine", "Phenylephrine above T6: avoided"]}
]};


window.SUMMARIES[53] = {"style": "flow", "map": {"c": "Acute ischemic stroke and transient ischemic attack", "b": [
{"t": "Recognise and protect", "l": ["Sudden deficit or altered consciousness: consider stroke", "Goal: preserve the ischemic penumbra", "Oxygen only to keep saturation above 94%; no hyperbaric oxygen except air embolism"]},
{"t": "History and scores", "l": ["Time of onset, medications, atrial fibrillation", "Anticoagulant type and last dose", "NIHSS and Glasgow Coma Score"]},
{"t": "Pressure before alteplase", "l": ["Below 185/110 before, below 180/105 for 24 hours", "Labetalol 10 mg then 2-8 mg/min", "Nicardipine 5 mg/h, +2.5 every 5-15 min, max 15", "Clevidipine 1-2 mg/h, doubled every 2-5 min, max 21", "Nitroprusside if uncontrolled or diastolic above 140"]},
{"t": "Tests and imaging", "l": ["Only glucose must precede alteplase", "ECG, troponin, CBC, coagulation, creatinine, beta-HCG must not delay it", "Non-contrast CT in all", "CT or MRI angiography under 6 h; with perfusion at 6-24 h"]},
{"t": "Alteplase", "l": ["Age 18 or more, disabling deficit, 3-4.5 h or wake-up with DWI-FLAIR mismatch", "0.9 mg/kg, max 90 mg; 10% bolus over 1 min, rest over 1 h", "Excluded: recent stroke, trauma, surgery, bleeding, pressure above 185/110, glucose under 50, platelets under 100,000, INR above 1.7"]},
{"t": "Complications", "l": ["Hemorrhage: stop, labs, cryoprecipitate 10 units, tranexamic acid 1000 mg or aminocaproic acid", "Angioedema: stop, oxygen, airway, methylprednisolone 125 mg, diphenhydramine 50 mg, H2 blocker, epinephrine 0.3 mL subcutaneous if worse", "No catheters 4 h; no antithrombotics 24 h; repeat CT at 24 h"]},
{"t": "Thrombectomy", "l": ["0-6 h: stent retriever, mRS 0-1, ICA or M1, age 18 or more, NIHSS 6 or more, ASPECTS 6 or more", "6-24 h: anterior large vessel occlusion meeting DAWN or DEFUSE 3", "Over 24 h: standard care by etiology"]},
{"t": "In hospital", "l": ["Water swallow test; abnormal means nil by mouth and a nasogastric tube", "No urgent anticoagulation; pneumatic compression with aspirin", "Pressure 220/120 or more without reperfusion: lower 15% in 24 h", "Statin to LDL under 70, ezetimibe; glucose 140-180; enteral feeding within 7 days"]},
{"t": "Transient ischemic attack", "l": ["ECG and carotid imaging", "ABCD2: age over 60, BP 140/90, speech 1 or weakness 2, duration 10-59 min 1 or 60+ 2, diabetes", "Under 4 single antiplatelet; 4 or more dual for 90 days then single"]}
]}, "blocks": [
{"h": "Time decides the branch", "flow": ["Under 6 h: alteplase if under 4.5 h, then angiography and thrombectomy", "6-24 h: angiography with perfusion, DAWN or DEFUSE 3", "Over 24 h: standard care by etiology"]},
{"h": "The numbers", "flow": ["185/110 before, 180/105 after", "0.9 mg/kg, max 90 mg", "4 h no catheters; 24 h no antithrombotics", "Glucose 140-180; LDL under 70"]},
{"h": "Secondary prevention, the figure", "flow": ["Non-cardioembolic: dual antiplatelet for 90 days if NIHSS 3 or less within 24 h or ABCD2 4 or more, else single", "Atrial fibrillation: warfarin for moderate-severe mitral stenosis or mechanical valve, otherwise a direct oral anticoagulant", "Sinus rhythm: antiplatelet, warfarin for a mechanical valve", "Left ventricular or atrial thrombus: warfarin; antiphospholipid syndrome and congenital heart disease: warfarin", "Carotid stenosis 50% or more: consider endarterectomy"]}
]};


window.SUMMARIES[54] = {"style": "flow", "map": {"c": "Aneurysmal subarachnoid hemorrhage", "b": [
{"t": "The problem", "l": ["Mortality about 25%, prognosis follows the amount of blood", "Rebleeding and vasospasm are the serious complications", "Four phases: diagnosis, early brain injury, delayed brain injury, recovery"]},
{"t": "Diagnosis", "l": ["Thunderclap headache peaking in 1-5 minutes", "Ottawa: age 40+, neck pain or stiffness, witnessed loss of consciousness, exertion onset, thunderclap, limited flexion", "CT first; positive goes to CTA or DSA", "Over 6 h or deficit with a negative CT: lumbar puncture, xanthochromia to angiography"]},
{"t": "Severity", "l": ["World Federation: GCS 15, 13-15 no deficit, 13-15 deficit, 7-12, 3-6", "Hunt and Hess: asymptomatic to coma", "High grade is 4 and 5"]},
{"t": "General measures", "l": ["Head up 20-35 degrees; sedation for grades 1-2", "Agitation: haloperidol, quetiapine, dexmedetomidine", "Pain: paracetamol, fentanyl, morphine", "Fever below 37.5 C; ibuprofen allowed", "Euvolemia, saline 100 mL/h, no hypervolemia"]},
{"t": "Prevent rebleeding", "l": ["Short-acting antihypertensive; below 160-180; MAP not under 65", "No benefit from antifibrinolytics", "Reverse anticoagulants urgently"]},
{"t": "Hydrocephalus and seizures", "l": ["EVD or lumbar drain for acute symptomatic hydrocephalus", "Anticonvulsant in high-risk groups for 7 days or less", "Not phenytoin"]},
{"t": "Vasospasm", "l": ["Day 2-4 to 21; clinical change plus transcranial Doppler", "MCA: under 120 hyperemia, 120-149 mild, 150-200 moderate, over 200 severe", "Nimodipine oral 60 mg every 4 h for 21 days; IV 1 then 2 mg/h", "Euvolemia; treat with raised BP, intra-arterial vasodilator, angioplasty"]},
{"t": "Supportive and recovery", "l": ["Hyponatremia: fludrocortisone", "Compression on admission; heparin 48-72 h after securing", "Screen anxiety and depression; amantadine, modafinil for coma"]}
]}, "blocks": [
{"h": "The four phases", "flow": ["Diagnosis: headache, CT, lumbar puncture", "Early brain injury: rebleeding, hydrocephalus, seizures", "Delayed brain injury: ischemia, sodium, glucose and temperature", "Recovery: rehabilitation, headache, mood screening"]},
{"h": "The numbers", "flow": ["Pressure below 160-180, MAP not under 65", "Fever below 37.5 C", "Nimodipine 60 mg every 4 h for 21 days", "Vasospasm days 2-4 to 21"]}
]};


window.SUMMARIES[55] = {"style": "flow", "map": {"c": "Intracerebral hemorrhage", "b": [
{"t": "The emergency", "l": ["More than 20% lose 2 or more GCS points early", "ICH score done routinely", "Plan: hemorrhage characteristics, medical, surgical"]},
{"t": "Workup", "l": ["5 minute neurologic exam with GCS", "Anticoagulant type and dose, time of onset, blood pressure", "Glucose, CBC, PT/PTT/INR, creatinine", "Non-contrast CT: mass effect, intraventricular expansion, hydrocephalus"]},
{"t": "CT angiography if", "l": ["Age under 50", "No hypertension", "Lobar location", "No small vessel disease", "Primary intraventricular hemorrhage"]},
{"t": "Volume and ICH score", "l": ["Volume = A x B x C / 2", "GCS 3-4 = 2, 5-12 = 1, 13-15 = 0", "Volume 30 mL or more, IVH, infratentorial, age 80+ = 1 each", "Mortality 0, 13, 26, 72, 94, 100%"]},
{"t": "Blood pressure", "l": ["Systolic 140 or less (130-140)", "Labetalol, nicardipine, clevidipine", "Nitroprusside as alternative"]},
{"t": "Warfarin", "l": ["Stop, check INR, vitamin K 10 mg IV", "Four-factor PCC by INR; superior to FFP", "Dose = (target % - current %) x kg", "INR 7.5 to 1.5 at 80 kg = 2,800", "Repeat INR every 3-6 h"]},
{"t": "Other anticoagulants", "l": ["Dabigatran: charcoal 50 g if under 4 h, idarucizumab 2 x 2.5 g", "Factor Xa inhibitors: charcoal, andexanet alfa", "Heparin: protamine 1 mg per 100 units, max 50 mg"]},
{"t": "Seizures and surgery", "l": ["No prophylactic anticonvulsants; benzodiazepine then anticonvulsant", "Evacuation for GCS 9-12 or delayed deterioration", "Craniectomy for midline shift or refractory ICP", "EVD for IVH with hydrocephalus"]}
]}, "blocks": [
{"h": "Reversal at a glance", "flow": ["Warfarin: vitamin K and PCC", "Dabigatran: idarucizumab", "Xa inhibitors: andexanet alfa", "Heparin: protamine"]},
{"h": "The numbers", "flow": ["Systolic 140 or less", "Volume 30 mL, age 80, GCS 3-4", "Score 4 = 94%, 5-6 = 100%", "Vitamin K 10 mg, protamine max 50 mg"]}
]};


window.SUMMARIES[56] = {"style": "flow", "map": {"c": "Status epilepticus", "b": [
{"t": "Definitions", "l": ["2012: 5 minutes continuous, or recurrent without recovery", "2021 EEG terminology: 10 minutes continuous, or 20% of 60 minutes", "the figure draws the whole pathway"]},
{"t": "Causes", "l": ["Acute: metabolic, infection, CNS infection, stroke, trauma, drug toxicity or withdrawal, non compliance, hypoxia, cardiac arrest", "Chronic: pre-existing epilepsy, withdrawal, alcoholism, CNS tumor, organ failure", "Threshold-lowering drugs: theophylline, carbapenems, cefepime, fluoroquinolones, isoniazid, antidepressants, lithium, cyclosporin"]},
{"t": "Complications", "l": ["Hyperthermia, lactic acidosis, neurogenic pulmonary edema", "Rhabdomyolysis and AKI, hyperkalemia, aspiration, hypertension, glucose swings", "Cardiac, respiratory, neuronal damage and cerebral edema with raised ICP"]},
{"t": "Workup", "l": ["All: CT brain, CBC, calcium, magnesium, glucose, EEG monitor", "Selected: MRI, lumbar puncture, toxicology, liver function, troponin, drug level"]},
{"t": "Critical care", "l": ["Intubation and ventilation, vital signs, IV access", "Vasopressors for hypotension, finger stick glucose", "Thiamine before dextrose"]},
{"t": "Emergent benzodiazepines", "l": ["Lorazepam 0.1 mg/kg up to 4 mg, repeat once after 5-10 min", "Midazolam 10 mg IM above 40 kg, 5 mg at 13-40 kg", "Diazepam 0.15-0.2 mg/kg up to 10 mg, repeat once after 5 min"]},
{"t": "Urgent control", "l": ["Fosphenytoin or phenytoin 20 mg/kg up to 1500 mg", "Valproic acid 40 mg/kg up to 3000 mg", "Levetiracetam 60 mg/kg up to 4500 mg", "Phenobarbital 15 mg/kg; lacosamide 200-400 mg", "Midazolam 0.2 mg/kg then 0.05-2 mg/kg/h"]},
{"t": "Refractory and superrefractory", "l": ["Midazolam, propofol, pentobarbital infusions", "Wean after 24-48 hours of seizure freedom", "Ketamine and trial alternatives: ketogenic diet, resection, steroids, plasmapheresis or IVIG, VNS or DBS"]},
{"t": "Drug cautions", "l": ["Propofol above 80 mcg/kg/min over 48 h risks infusion syndrome", "Phenytoin only in saline, purple glove syndrome", "Valproate: hyperammonemia, pancreatitis, hepatotoxicity, caution in head injury", "Midazolam causes tachyphylaxis; topiramate has no IV form"]}
]}, "blocks": [
{"h": "The four phases of the figure", "flow": ["ABCDE", "Emergent: benzodiazepine", "Urgent: antiseizure drug", "Refractory: continuous infusion", "Superrefractory: ketamine and alternatives"]},
{"h": "The numbers", "flow": ["5 minutes and 10 minutes define status", "Lorazepam 0.1 mg/kg max 4 mg", "Fosphenytoin 20, valproate 40, levetiracetam 60 mg/kg", "Wean after 24-48 hours of seizure freedom"]}
]};


window.SUMMARIES[57] = {"style": "flow", "map": {"c": "Paroxysmal sympathetic activity", "b": [
{"t": "What it is", "l": ["A syndrome after acquired brain injury", "Transient, paroxysmal, simultaneous sympathetic surge", "One third of patients with traumatic brain injury", "Starts within 24 hours to weeks"]},
{"t": "The episodes", "l": ["1 to 10 times per day", "Each 1 to 10 hours", "Syndrome lasts 1 to 2 weeks to several months"]},
{"t": "Symptoms", "l": ["Fever above 38.5 C", "Heart rate above 120, or above 100 on a beta blocker", "Respiratory rate above 20", "Systolic pressure above 160", "Diaphoresis, posturing, severe dystonia, rigidity"]},
{"t": "Differential", "l": ["Sepsis", "Encephalitis", "Seizures", "Hydrocephalus", "Drug withdrawal"]},
{"t": "Goals", "l": ["Shorten the episodes", "Lessen the intensity", "Inhibit central sympathetic outflow", "Inhibit afferent sensory blocking", "Block the end organ response"]},
{"t": "Opioid and beta blockers", "l": ["Morphine 2 to 8 mg from onset, then 1 to 2 mg every 1 to 2 hours", "Propranolol 20 to 60 mg every 4 to 6 hours, maximum 240 mg per day", "Labetalol 10 to 20 mg every hour, maximum 300 mg per day", "Goal systolic below 160; hold if heart rate below 60"]},
{"t": "GABA agents", "l": ["Benzodiazepines: midazolam 1 to 2 mg, lorazepam 2 to 4 mg, diazepam 5 to 10 mg", "Baclofen 5 mg three times a day, maximum 80 mg per day", "Gabapentin 300 to 900 mg per day up to 4800"]},
{"t": "Alpha agonists and dantrolene", "l": ["Clonidine 0.2 to 0.6 mg per day, maximum 2.4 mg", "Dexmedetomidine 0.2 to 0.7 micrograms per kg per hour", "Used instead of propranolol in bronchial asthma", "Dantrolene 0.25 to 2 mg per kg every 6 to 12 hours, maximum 10 mg per kg per day"]},
{"t": "Dopamine antagonists", "l": ["Haloperidol, chlorpromazine, atypical antipsychotics", "Metoclopramide is not recommended"]}
]}, "blocks": [
{"h": "The numbers to remember", "flow": ["38.5 C, 120 beats, 20 breaths, 160 systolic", "Propranolol 240 mg, labetalol 300 mg per day", "Baclofen 80 mg, gabapentin 4800 mg per day", "Dantrolene 10 mg per kg per day"]},
{"h": "One line", "flow": ["Brain injury", "Sympathetic surge", "Exclude the differential", "Opioid, beta blocker, GABA agent", "Alpha agonist in asthma"]}
]};


window.SUMMARIES[58] = {"style": "flow", "map": {"c": "Neuromuscular disorder in critically ill patients", "b": [
{"t": "Guillain-Barre syndrome", "l": ["Also called AIDP", "Autoimmune damage to the myelin sheath", "Acute or subacute, typically monophasic", "Viruses: CMV, EBV, HIV, enteroviruses, herpes simplex, hepatitis A and C", "Bacteria: Mycoplasma, Campylobacter jejuni"]},
{"t": "Its symptoms", "l": ["Sensory disturbance first: paresthesias, radicular or neuropathic pain", "Ascending flaccid paralysis, relatively symmetric", "25 percent develop respiratory failure", "Cranial nerves: facial weakness, ophthalmoplegia, dysphagia", "Dysautonomia with PRES and Takotsubo cardiomyopathy"]},
{"t": "Diagnosis", "l": ["CSF: protein elevated after one week, cells below 50 per cubic millimetre", "EMG and nerve conduction velocity", "MRI"]},
{"t": "Hemodynamics", "l": ["Blood pressure swings are short-lived: avoid treatment when possible", "Avoid beta-blockers because of bradycardia", "Hypotension: fluid if true hypovolemia, then the lowest vasopressor dose", "Hypertension: only for target-organ damage or mean pressure above about 120, with nicardipine or clevidipine"]},
{"t": "Pain", "l": ["Gabapentin for neuropathic pain", "Opioid with caution"]},
{"t": "Specific therapy of Guillain-Barre", "l": ["IVIG 0.4 g/kg/day for 5 days, or plasmapheresis, equally effective", "IVIG has fewer side effects than plasma exchange", "IVIG after plasma exchange adds nothing", "Methylprednisolone with IVIG: minor short-term benefit", "Relapse after IVIG: a second course"]},
{"t": "Myasthenia gravis", "l": ["Autoimmune attack on the acetylcholine receptor complex at the postsynaptic membrane", "20 percent develop myasthenic crisis with respiratory failure", "Ptosis and diplopia, dysphagia and dysarthria"]},
{"t": "Drugs that worsen myasthenia", "l": ["Neuromuscular blocking agents", "Aminoglycosides and macrolides", "Beta-blockers, calcium channel blockers, procainamide", "Quinidine, quinine, corticosteroids, magnesium salts", "Iodinated contrast, d-penicillamine"]},
{"t": "Treatment of myasthenia gravis", "l": ["Plasma exchange: improvement in a few days, removes the antibody", "IVIG: 2 to 3 weeks to work, more sustained, 2 g/kg over 2 or 5 days", "Prednisone 1 mg/kg/day in prolonged crises failing both"]}
]}, "blocks": [
{"h": "The numbers", "flow": ["25 percent respiratory failure in Guillain-Barre", "20 percent myasthenic crisis", "CSF cells below 50", "IVIG 0.4 g/kg/day for 5 days in Guillain-Barre", "IVIG 2 g/kg in myasthenia gravis"]},
{"h": "One line", "flow": ["Ascending symmetric weakness", "CSF and EMG", "IVIG or plasma exchange", "Leave the blood pressure swings alone"]}
]};


window.SUMMARIES[59] = {"style": "flow", "map": {"c": "Post resuscitation care", "b": [
{"t": "Airway and breathing", "l": ["SpO2 94 to 98 percent", "Avoid hypoxemia and hyperoxemia", "Advanced airway", "Normocapnia: PaCO2 35 to 45 millimetres of mercury"]},
{"t": "Circulation", "l": ["12-lead ECG and reliable intravenous access", "Systolic above 100 millimetres of mercury", "Crystalloid to normovolemia", "Intra-arterial monitoring", "Vasopressor or inotrope if needed"]},
{"t": "Temperature", "l": ["32 to 36 degrees Celsius, constant, at least 24 hours", "Avoid fever above 37.7 for at least 72 hours in coma", "Sedation and shivering control"]},
{"t": "Diagnosis of the cause", "l": ["Emergent catheterization and PCI for ST elevation", "Catheterization if high probability of acute coronary syndrome", "Echocardiography", "CT brain with or without CT angiography"]},
{"t": "Intensive care management", "l": ["Short acting sedatives and opioids, no routine paralysis", "Stress ulcer and DVT prophylaxis", "Glucose 140 to 180, avoid below 70", "Trophic enteral feeding during cooling", "No routine prophylactic antibiotics", "Valproate or levetiracetam for seizures"]},
{"t": "Hemodynamics", "l": ["Systolic above 100 or mean pressure above 65", "Urine output 0.5 ml per kg per hour, normalizing lactate", "Norepinephrine with or without dobutamine", "No routine steroids", "Mechanical circulatory support in cardiogenic shock"]},
{"t": "Prognostication", "l": ["Only after confounders are excluded", "Glasgow Motor Score of 3 or less at 72 hours or later", "At least 2 criteria for a poor outcome", "No pupillary and corneal reflex, absent N20, malignant EEG, suppressed background, NSE above 60", "The figure adds status myoclonus and diffuse anoxic injury on CT or MRI"]},
{"t": "Cooling complications", "l": ["Bradycardia, hypotension, decreased cardiac output", "Atrial fibrillation, severe dysrhythmias below 30 degrees", "Prolonged PR, QRS and QT", "Low potassium, magnesium, calcium or phosphate", "Hyperglycemia, slowed drug metabolism"]},
{"t": "Shivering", "l": ["Prevent: wrap head, hands and feet, magnesium 4 grams over 4 hours", "Treat: fentanyl 50 micrograms bolus", "Deepen sedation with propofol or midazolam", "Neuromuscular blocking agent bolus then infusion if needed"]}
]}, "blocks": [
{"h": "The numbers", "flow": ["94 to 98 percent SpO2", "PaCO2 35 to 45", "Systolic above 100, mean above 65", "32 to 36 degrees for 24 hours", "Glucose 140 to 180, avoid below 70", "NSE above 60 micrograms per litre"]},
{"h": "One line", "flow": ["Oxygenate and ventilate", "Restore the pressure", "Cool to 32 to 36", "Find and treat the cause", "Wait 72 hours before prognostication"]}
]};

// Chapter 65 - Stress ulcer prophylaxis protocol, condensed from the chapter's own pages.
window.SUMMARIES[65] = {
 "style": "flow",
 "map": {
  "c": "Stress ulcer prophylaxis protocol",
  "b": [
   {
    "t": "The goal",
    "l": [
     "Prevent bleeding from gastric erosions",
     "Routine prophylaxis for every patient is not recommended: the risk differs between patients",
     "Enteral feeding is increasingly reported as protective to the gastric mucosa"
    ]
   },
   {
    "t": "Acute risk factors: any one starts prophylaxis",
    "l": [
     "Mechanical ventilation",
     "Coagulopathy",
     "Hypoperfusion state and organ dysfunction, septic, hemorrhagic, cardiogenic or shock",
     "Severe head injury or spinal cord injury",
     "Severe burn above 35 percent",
     "High dose corticosteroids, above 250 hydrocortisone a day or its equivalent"
    ]
   },
   {
    "t": "Potential risk factors: two of them, in the patient who is not fed",
    "l": [
     "Concomitant non-steroidal anti-inflammatory drugs",
     "Concomitant corticosteroids",
     "History of peptic ulcers or upper GIT disease",
     "Mild to moderate brain or spinal cord injury"
    ]
   },
   {
    "t": "The regimen",
    "l": [
     "IV ranitidine 50 mg every 8 hours",
     "Oral ranitidine 150 mg every 12 hours once the patient is enterally fed",
     "Renal failure: IV 50 mg every 12 hours, or oral 150 mg every 24 hours"
    ]
   },
   {
    "t": "When the proton pump inhibitor",
    "l": [
     "Indicated with proven ulcers and in patients already on PPI treatment",
     "No renal dose adjustment: not eliminated by the renal route",
     "Active upper GI bleeding: 80 mg loading dose, then 8 mg an hour for 48 to 72 hours, beside endoscopic or surgical management",
     "At least 2 weeks after a clinically significant bleed"
    ]
   },
   {
    "t": "The flow chart",
    "l": [
     "Consider stress ulcer prophylaxis",
     "No risk factor: no prophylaxis, observe for development of risk factors",
     "Risk factor and evidence of GI bleeding: intravenous PPI",
     "Risk factor, no bleeding, on home PPI: intravenous or oral PPI",
     "Risk factor, no bleeding, no home PPI: oral or intravenous ranitidine"
    ]
   },
   {
    "t": "Stopping",
    "l": [
     "Discontinue once the patient tolerates full feeds and has no more risk factors"
    ]
   }
  ]
 },
 "blocks": [
  {
   "h": "The order to work in",
   "flow": [
    "Decide whether a risk factor is present at all: no risk factor means no prophylaxis, only observation",
    "Any acute risk factor means start prophylaxis now",
    "In the patient who is not fed, two potential risk factors are enough",
    "Choose ranitidine as the routine, and drop the dose in renal failure",
    "Move to a PPI when there is a proven ulcer, the patient is already on one, or there is active bleeding",
    "Stop when full feeds are tolerated and the risk factors are gone"
   ]
  },
  {
   "h": "Who gets prophylaxis",
   "groups": [
    {
     "t": "Any acute risk factor",
     "chips": [
      "Mechanical ventilation",
      "Coagulopathy",
      "Hypoperfusion and organ dysfunction",
      "Severe head or spinal cord injury",
      "Burn above 35 percent",
      "High dose corticosteroids, above 250 hydrocortisone a day"
     ]
    },
    {
     "t": "Two potential risk factors, and not fed",
     "chips": [
      "NSAIDs",
      "Corticosteroids",
      "Peptic ulcer or upper GIT disease",
      "Mild to moderate brain or spinal cord injury"
     ]
    }
   ]
  },
  {
   "h": "Doses",
   "groups": [
    {
     "t": "Ranitidine",
     "chips": [
      "IV 50 mg every 8 hours",
      "Oral 150 mg every 12 hours when fed",
      "Renal failure: IV 50 mg every 12 hours or oral 150 mg every 24 hours"
     ]
    },
    {
     "t": "Proton pump inhibitor",
     "chips": [
      "80 mg loading dose, then 8 mg an hour for 48 to 72 hours in active bleeding",
      "At least 2 weeks after a clinically significant bleed",
      "No renal dose adjustment"
     ]
    }
   ]
  }
 ]
};
