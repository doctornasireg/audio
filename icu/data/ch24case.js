/* Chapter 24 patient case - multidrug resistant gram negative infection, built on pages 44 to 48. */

window.CH24_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 62-year-old man has been in the ICU for 12 days after a laparotomy. He has been on meropenem for the last 10 days, and he also has poorly controlled diabetes and chronic kidney disease.",
    "Today he is in septic shock on noradrenaline. Blood cultures grow Klebsiella pneumoniae that is not susceptible to meropenem.",
    "The laboratory reports that the isolate is non-susceptible to at least one agent in all but two of the antimicrobial categories tested."
  ],
  steps: [
    { q: "Step 1. How is this isolate classified?",
      o: [
        {"t": "Extensively drug resistant (XDR)", "ok": true, "why": "Correct. XDR is an isolate that is non-susceptible to at least one agent in all but two or fewer antimicrobial categories that are potentially active against the respective gram negative bacillus."},
        {"t": "Multidrug resistant (MDR)", "why": "Wrong. MDR is non-susceptible to at least one agent in at least three categories. This isolate goes further than that."},
        {"t": "Pandrug resistant (PDR)", "why": "Wrong. PDR means non-susceptible to all agents in all categories, and here two categories still have an active agent."},
        {"t": "Fully susceptible", "why": "Wrong. The isolate is resistant to meropenem and to most of the categories tested."}
      ] },
    { q: "Step 2. Which of his findings are risk factors for acquiring a carbapenem-resistant Enterobacteriaceae?",
      o: [
        {"t": "Prior carbapenem use, a long ICU admission, septic shock, and his comorbidities", "ok": true, "why": "Correct. The empiric side of the CRE table lists a known colonization or prior CRE infection, or a CRE and ESBL prevalence above 20 to 25 per cent, plus prior carbapenem or colistin use, ICU or long ward admission, septic shock, immunosuppression and multiple comorbidities."},
        {"t": "Only the positive blood culture", "why": "Wrong. The culture confirms the infection; the risk of acquiring a CRE is assessed from his exposure and his setting."},
        {"t": "Only the diabetes", "why": "Wrong. Diabetes counts as a comorbidity, but the carbapenem exposure, the long ICU stay and the septic shock are each listed risks too."},
        {"t": "None, because he acquired the infection in hospital", "why": "Wrong. A hospital setting is itself one of the listed risks."}
      ] },
    { q: "Step 3. Which resistance mechanisms does the chapter tell you to look for?",
      o: [
        {"t": "KPC, OXA, MBL such as NDM or VIM", "ok": true, "why": "Correct. The definitive side asks for detection of the resistance mechanism, KPC, OXA, MBL, NDM or VIM, with the MIC for carbapenem, colistin, fosfomycin, aminoglycoside and the new antibiotics."},
        {"t": "ESBL only", "why": "Wrong. ESBL production matters for the prevalence, but the carbapenemase mechanism is what the chapter asks you to detect here."},
        {"t": "Methicillin resistance", "why": "Wrong. That belongs to Staphylococcus aureus, not to this gram negative organism."},
        {"t": "No mechanism needs to be identified once the MIC is known", "why": "Wrong. The mechanism and the MIC are both part of the definitive step."}
      ] },
    { q: "Step 4. Why does the chapter make combination therapy the mainstay here?",
      o: [
        {"t": "It maximizes killing, limits resistance emerging, shortens therapy and improves outcome", "ok": true, "why": "Correct. Those are the four aims the chapter gives for combination therapy in XDR and PDR gram negative infection."},
        {"t": "Because it costs less than monotherapy", "why": "Wrong. Cost is not one of the reasons given."},
        {"t": "Because it removes the need for susceptibility testing", "why": "Wrong. The algorithm starts with susceptibility testing and the MIC."},
        {"t": "Because it replaces source control", "why": "Wrong. Source control is a separate step and is not replaced by any antibiotic choice."}
      ] },
    { q: "Step 5. The isolate turns out to be NDM-producing. Which way does the regimen go?",
      o: [
        {"t": "A colistin based combination", "ok": true, "why": "Correct. NDM is a metallo-beta-lactamase, and the colistin based combination is the route for MBL, and for KPC or OXA that is resistant to ceftazidime-avibactam or meropenem-vaborbactam."},
        {"t": "A ceftazidime-avibactam based combination", "why": "Wrong. That route is for pathogens susceptible to ceftazidime-avibactam or meropenem-vaborbactam, and an MBL is not."},
        {"t": "Meropenem alone at a high dose", "why": "Wrong. Monotherapy is not the mainstay in XDR infection."},
        {"t": "No antibiotic, and surgery only", "why": "Wrong. Source control does not replace antimicrobial therapy."}
      ] },
    { q: "Step 6. On the first day of therapy his creatinine rises and he develops acute kidney injury. What do you do with the beta-lactam?",
      o: [
        {"t": "Do not adjust it in the first 48 hours", "ok": true, "why": "Correct. Do not adjust beta-lactam antibiotics in the first 48 hours of therapy even in the presence of acute kidney injury."},
        {"t": "Halve the dose straight away", "why": "Wrong. The chapter explicitly keeps the beta-lactam unchanged for the first 48 hours."},
        {"t": "Stop it until the kidney recovers", "why": "Wrong. Stopping leaves an XDR infection untreated."},
        {"t": "Change it to colistin because colistin is not nephrotoxic", "why": "Wrong. The change is not driven by the kidney injury, and the choice follows the resistance mechanism."}
      ] }
  ]
};
