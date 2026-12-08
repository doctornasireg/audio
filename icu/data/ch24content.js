/* Chapter 24 - Bacterial resistance: mechanism and management. The written side is built from the
   photographed pages 43 to 51 of this topic: definitions and the CRE principles on p44, the CRE and
   Pseudomonas tables on p45 and p46, the Acinetobacter regimen and its doses on p46 and p47, the
   algorithm on p48 and the renal dose table on p49 and p50. Every part carries its page reference. */

window.CH24_DEFS = [
  { term: "Multidrug resistant gram negative bacteria (MDR-GNB)", page: "p44",
    text: "Multidrug resistance gram negative bacteria (MDR-GNB) is defined as an isolate that is non-susceptible to at least one agent in at least three antimicrobial categories, which are potentially active against the respective GNB." },
  { term: "Extensively drug resistance (XDR)", page: "p44",
    text: "Extensively drug resistance (XDR) is defined as isolate that is non-susceptible to at least one agent in all but two or fewer antimicrobial categories, which are potentially active against the respective GNB." },
  { term: "Pandrug resistance (PDR)", page: "p44",
    text: "Pandrug-resistance (PDR) is defined as isolate that is non-susceptible to all agents in all antimicrobial categories for this isolate." },
  { term: "Combination therapy", page: "p44",
    text: "Combination therapy is the mainstay of treatment of XDR and PDR gram negative bacteria, and it works through maximizing bacterial killing, minimizing emergence of resistance, enabling a shorter therapy duration and improving the clinical and microbiological outcome." }
];

window.CH24_RECALL = [
  { q: "How does the chapter define multidrug resistant gram negative bacteria?", page: "p44",
    a: "An isolate that is non-susceptible to at least one agent in at least three antimicrobial categories that are potentially active against the respective gram negative bacilli." },
  { q: "How does the chapter define extensively drug resistant bacteria?", page: "p44",
    a: "An isolate that is non-susceptible to at least one agent in all but two or fewer antimicrobial categories that are potentially active against the respective gram negative bacilli." },
  { q: "How does the chapter define pandrug resistant bacteria?", page: "p44",
    a: "An isolate that is non-susceptible to all agents in all antimicrobial categories for this isolate." },
  { q: "Why is combination therapy the mainstay in XDR and PDR gram negative infection?", page: "p44",
    a: "For four aims: maximizing bacterial killing, minimizing the emergence of resistance, enabling a shorter therapy duration, and improving the clinical and microbiological outcome." },
  { q: "What does the chapter say about adjusting beta-lactam antibiotics in the first 48 hours of therapy?", page: "p44",
    a: "Do not adjust beta-lactam antibiotics in the first 48 hours of therapy, even in the presence of acute kidney injury." },
  { q: "Which organisms are the bacterial pathogens of carbapenem-resistant Enterobacteriaceae?", page: "p44",
    a: "Escherichia coli, Klebsiella pneumoniae, Enterobacter, Citrobacter and Proteus." },
  { q: "Which findings are risk factors for acquiring a carbapenem-resistant Enterobacteriaceae infection?", page: "p45",
    a: "A known colonization or a prior infection by CRE, or a prevalence of CRE and ESBL-producing Enterobacteriaceae above 20 to 25 per cent. Add any of: prior use of a carbapenem or colistin, ICU admission or a long admission in the ward, septic shock, immunosuppression, and multiple comorbidities." },
  { q: "What does the definitive side of CRE management require?", page: "p45",
    a: "Identification and susceptibility of the organism, detection of the resistance mechanism such as KPC, OXA, MBL, NDM or VIM, and determination of the MIC for carbapenem, colistin, fosfomycin, aminoglycoside and the new antibiotics ceftazidime-avibactam or meropenem-vaborbactam." },
  { q: "Which findings put a patient at risk of a multidrug resistant Pseudomonas aeruginosa?", page: "p46",
    a: "Underlying comorbidities such as neutropenia, severe immunosuppression, structural lung disease or a solid tumour; previous colonization by MDR Pseudomonas; previous therapy within three months with an anti-pseudomonal beta-lactam; and a hospital setting with a prevalence of MDR P. aeruginosa above 15 to 20 per cent." },
  { q: "Which first anti-pseudomonal agents are listed for MDR Pseudomonas, and which second agent is added?", page: "p46",
    a: "First agent: meropenem, imipenem-cilastatin, piperacillin-tazobactam, cefepime, ceftolozane-tazobactam or meropenem-vaborbactam. Plus one second agent from colistin, amikacin, ciprofloxacin or levofloxacin, with or without rifampicin." },
  { q: "When does the chapter advise adding inhaled colistin or an inhaled aminoglycoside?", page: "p46",
    a: "In combination with intravenous therapy in hospital-acquired pneumonia or ventilator-associated pneumonia." },
  { q: "Which regimen does the chapter give for Acinetobacter baumannii?", page: "p46",
    a: "Colistin plus imipenem or meropenem, or tigecycline plus sulbactam, plus or minus rifampicin." },
  { q: "What does the chapter say about the sulbactam component in Acinetobacter infection?", page: "p46",
    a: "Give 9 to 12 g per day of the sulbactam component every 6 to 8 hours, infused over 3 to 4 hours. A high-dose extended infusion of sulbactam may also be considered against organisms with an MIC of 16 mg per litre." },
  { q: "How is colistin given when the infection is outside the blood?", page: "p47",
    a: "Intrathecal colistin for MDR meningitis at 125,000 to 250,000 IU once daily; intrapleural colistin for infected pleural fluid at 0.5 million units in 50 mL of 0.9 per cent sodium chloride every 12 hours through the intercostal drain, clamped for 2 hours before drainage resumes; and inhalational colistin for VAP at 2 million IU every 8 to 12 hours. Every one of these routes is combined with intravenous colistin at the recommended dose." },
  { q: "What is the first step of the multidrug resistant gram negative algorithm, before any regimen is chosen?", page: "p48",
    a: "Susceptibility testing, with detection of the resistance mechanism, KPC, OXA, MBL such as NDM or VIM, and determination of the MIC for carbapenems, colistin, aminoglycosides and the new antibiotics. Only then does the organism split into CRE, MDR Pseudomonas aeruginosa or MDR Acinetobacter baumannii." },
  { q: "Which risk factors does the algorithm list for acquiring a multidrug resistant gram negative organism?", page: "p48",
    a: "Known colonization or prior infection by MDR-GNB, a hospital setting with more than 20 per cent prevalence of MDR-GNB, prior use of an anti-pseudomonal beta-lactam, ICU admission or a long admission in the ward, neutropenia, structural lung disease, immunosuppression and septic shock." }
];

window.CH24_MCQS = [
  { q: "An isolate is non-susceptible to at least one agent in at least three antimicrobial categories. What is it called?",
    o: ["Multidrug resistant (MDR)", "Extensively drug resistant (XDR)", "Pandrug resistant (PDR)", "Fully susceptible"], a: 0,
    why: "MDR means non-susceptible to at least one agent in at least three potentially active categories. XDR goes further, to all but two or fewer categories, and PDR means non-susceptible to every agent in every category." },
  { q: "An isolate is non-susceptible to at least one agent in all but two or fewer categories. What is it called?",
    o: ["Extensively drug resistant (XDR)", "Multidrug resistant (MDR)", "Pandrug resistant (PDR)", "Sensitive to all but one drug"], a: 0,
    why: "That is the chapter's definition of XDR." },
  { q: "Why does the chapter call combination therapy the mainstay in XDR and PDR gram negative infection?",
    o: ["It maximizes killing, limits resistance emerging, shortens therapy and improves outcome", "It is cheaper than monotherapy", "It avoids the need for susceptibility testing", "It replaces source control"], a: 0,
    why: "The chapter gives those four aims together, and nothing else." },
  { q: "A patient with a CRE infection develops acute kidney injury on day one of therapy. What does the chapter say about the beta-lactam dose?",
    o: ["Do not adjust it in the first 48 hours, even with the kidney injury", "Halve it immediately", "Stop it until the kidney recovers", "Replace it with colistin"], a: 0,
    why: "Do not adjust beta-lactam antibiotics in the first 48 hours of therapy even in the presence of acute kidney injury." },
  { q: "Which finding is a risk factor for acquiring a carbapenem-resistant Enterobacteriaceae infection?",
    o: ["Prior use of a carbapenem or colistin", "A normal white cell count", "Community-acquired infection with no hospital contact", "Recent travel to a low resistance area"], a: 0,
    why: "The empiric side of the CRE table lists a known colonization or prior CRE infection, or a CRE and ESBL prevalence above 20 to 25 per cent, plus prior carbapenem or colistin use, ICU or long ward admission, septic shock, immunosuppression and multiple comorbidities." },
  { q: "Which organism group does the chapter treat with colistin plus tigecycline plus sulbactam, plus or minus rifampicin?",
    o: ["Multidrug resistant Acinetobacter baumannii", "Carbapenem-resistant Enterobacteriaceae", "MDR Pseudomonas aeruginosa", "Staphylococcus aureus"], a: 0,
    why: "That is the Acinetobacter baumannii regimen: colistin plus imipenem or meropenem, or tigecycline plus sulbactam, plus or minus rifampicin." },
  { q: "A patient with MDR Acinetobacter meningitis needs colistin. Which route does the chapter give?",
    o: ["Intrathecal colistin, combined with the intravenous dose", "Inhaled colistin alone", "Intrapleural colistin alone", "Oral colistin"], a: 0,
    why: "MDR meningitis takes intrathecal colistin 125,000 to 250,000 IU once daily, and every local route is combined with intravenous colistin at the recommended dose." },
  { q: "Which first agent is listed for MDR Pseudomonas aeruginosa?",
    o: ["Ceftolozane-tazobactam", "Ertapenem", "Vancomycin", "Metronidazole"], a: 0,
    why: "The first anti-pseudomonal agents are meropenem, imipenem-cilastatin, piperacillin-tazobactam, cefepime, ceftolozane-tazobactam and meropenem-vaborbactam." },
  { q: "In the multidrug resistant gram negative algorithm, what comes before the organism is split into CRE, MDR Pseudomonas or MDR Acinetobacter?",
    o: ["Susceptibility testing with the resistance mechanism and the MIC", "A repeat blood culture at 48 hours", "A CT scan of the chest", "Starting empirical colistin"], a: 0,
    why: "The algorithm opens with susceptibility testing, detection of the resistance mechanism and determination of the MIC for carbapenems, colistin, aminoglycosides and the new antibiotics." },
  { q: "When does the chapter allow inhaled colistin or an inhaled aminoglycoside?",
    o: ["In hospital-acquired or ventilator-associated pneumonia, added to the intravenous therapy", "In every CRE bacteraemia", "In meningitis", "Only in neutropenic patients"], a: 0,
    why: "It is added to intravenous therapy in HAP or VAP." }
];
