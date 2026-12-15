/* Chapter 32 - Respiratory viral infection in critically ill patients, pages 266 to 270.
   Definitions are the chapter's own sentences, word for word, with the page they come from.
   The chapter is mostly tables of regimens, so the recall questions carry them. */

window.CH32_DEFS = [
  { term: "How common severe respiratory viral infection is", page: "p266",
    text: "Prevalence of severe respiratory viral infection varies between 17-50%" },
  { term: "The viruses involved", page: "p266",
    text: "The most common viruses include influenza A and B viruses, picornaviruses (rhinovirus, enterovirus [e.g., enterovirus D68]), human coronaviruses, respiratory syncytial virus (RSV), parainfluenza virus, and adenovirus" },
  { term: "The date that decides the timing of treatment", page: "p266",
    text: "Date of onset of symptoms, not date of first positive test (to determine duration of illness and timing of treatment)" },
  { term: "When dexamethasone is not recommended in SARS-CoV-2", page: "p267",
    text: "NOT RECOMMENDED unless patient on supplemental oxygen" }
];

window.CH32_RECALL = [
  { q: "Why are viral pathogens being detected more often in critically ill adults, and how common is severe respiratory viral infection?",
    a: "Molecular assays are being used more widely, so viral pathogens are increasingly detected among critically ill adult patients. The prevalence of severe respiratory viral infection varies between 17 and 50%." },
  { q: "Which viruses are listed as the most common causes?",
    a: "Influenza A and B viruses, picornaviruses such as rhinovirus and enterovirus including enterovirus D68, human coronaviruses, respiratory syncytial virus, parainfluenza virus, and adenovirus." },
  { q: "Which date matters in the initial evaluation of SARS-CoV-2, and why?",
    a: "The date of onset of symptoms, not the date of the first positive test, because that sets the duration of illness and the timing of treatment. The initial evaluation then looks at disease severity and the risk factors for severe disease." },
  { q: "Which antivirals are used in mild to moderate SARS-CoV-2, with their doses?",
    a: "Molnupiravir 800 mg, four 200 mg capsules, by mouth every 12 hours for five days, with or without food, for adults with mild to moderate illness and at least one risk factor for severe disease. Or nirmatrelvir with ritonavir, 300 mg nirmatrelvir with 100 mg ritonavir, three tablets by mouth twice daily, for anyone 12 years or older with a positive test and at least one risk factor for severe disease, watching for drug interactions because ritonavir is a potent inhibitor of CYP 3A4." },
  { q: "How is remdesivir dosed in SARS-CoV-2?",
    a: "A 200 mg IV loading dose on day 1, then a 100 mg IV maintenance dose daily, each dose infused over 30 to 120 minutes. It is for hospitalized patients with severe disease, and it is considered in patients with severe and critical disease as well." },
  { q: "Which patients get baricitinib, and with what regimen?",
    a: "Hospitalized patients not on mechanical ventilation or ECMO, with severe and critical disease, ideally within the first 72 hours of hospitalization. The regimen is 4 mg by mouth daily for up to 14 days, with remdesivir 200 mg on day 1 then 100 mg IV daily for up to 10 days, and dexamethasone." },
  { q: "How is tocilizumab given, and which patients benefit most?",
    a: "8 mg/kg of actual body weight up to 800 mg as a single IV infusion, with a second dose 12 to 24 hours later if there is no improvement. It is for the hospitalized patient with progressive severe or critical disease, and the benefit is probably greatest when it is given early, within 48 hours of hospitalization or less than 24 hours after ICU admission." },
  { q: "What is the rule for dexamethasone in SARS-CoV-2?",
    a: "6 mg once daily IV or by mouth for 10 days, for patients on supplemental oxygen or mechanical ventilation. It is not recommended unless the patient is on supplemental oxygen." },
  { q: "Which risk factors for disease progression are named in the management figure?",
    a: "Age above 65 years, diabetes mellitus, and chronic kidney disease, alongside the severity features such as symptoms of pneumonia, oxygen saturation, mechanical ventilation and shock." },
  { q: "How is influenza treated in the critically ill, and how long does treatment run?",
    a: "Oseltamivir 75 mg by mouth every 12 hours, or zanamivir two inhalations every 12 hours, or baloxavir 40 mg once if the weight is 20 to 80 kg and 80 mg once above 80 kg, or favipiravir 1600 mg every 12 hours on day 1 then 600 mg every 12 hours on days 2 to 5. In hospitalized patients antiviral therapy is beneficial even if started up to 5 days after symptom onset, and a longer duration of oseltamivir, 10 or more days, is considered in the critically ill and the severely immunocompromised." },
  { q: "How is respiratory syncytial virus treated?",
    a: "Ribavirin, which is indicated in lung transplant and hematopoietic stem cell transplant patients, with a weak recommendation in the non-transplanted patient, and IVIG 0.5 g/kg once." },
  { q: "How is adenovirus treated?",
    a: "Cidofovir 5 mg/kg per week for 2 weeks, then every 2 weeks, with probenecid 1.25 g/m2 given 3 hours before cidofovir and 3 and 9 hours after each infusion." },
  { q: "How is cytomegalovirus treated?",
    a: "Ganciclovir 5 mg/kg IV every 12 hours, moving to valganciclovir 900 mg by mouth every 12 hours after clinical improvement. Alternatives are foscarnet 90 mg/kg IV every 12 hours, or cidofovir 5 mg/kg IV once weekly. Ganciclovir and foscarnet have in vitro activity against adenovirus but no clinical data, and CMV immune globulin can be considered as adjunctive therapy in life-threatening pneumonitis." },
  { q: "How are herpes simplex and parainfluenza treated?",
    a: "Herpes simplex: acyclovir 5 to 10 mg/kg IV every 8 hours, or 400 mg by mouth every 8 hours. Parainfluenza: no specific treatment, IVIG 0.5 g/kg, and ribavirin may be used in severe or transplanted cases." }
];

window.CH32_MCQS = [
  { q: "What is the prevalence of severe respiratory viral infection in critically ill adults?",
    o: ["1 to 5%", "17 to 50%", "60 to 75%", "Over 90%"], a: 1,
    why: "The prevalence of severe respiratory viral infection varies between 17 and 50%, and detection has risen with the wider use of molecular assays." },
  { q: "Which date is used to time treatment in SARS-CoV-2?",
    o: ["The date of the first positive test", "The date of admission", "The date of onset of symptoms", "The date of the first chest X-ray"], a: 2,
    why: "The initial evaluation focuses on the date of onset of symptoms, not the date of the first positive test, because that sets the duration of illness and the timing of treatment." },
  { q: "Which patient fits molnupiravir?",
    o: ["A ventilated patient in intensive care", "An adult with mild to moderate illness and at least one risk factor for severe disease", "Anyone with a positive test", "A patient with severe disease on ECMO"], a: 1,
    why: "Molnupiravir 800 mg every 12 hours for five days is for adults with mild to moderate illness who have at least one risk factor for severe disease." },
  { q: "Which drug interaction matters with nirmatrelvir plus ritonavir?",
    o: ["Ritonavir is a potent inhibitor of CYP 3A4", "Ritonavir induces CYP 2D6", "Nirmatrelvir blocks renal tubular secretion of penicillin", "There are no interactions"], a: 0,
    why: "Ritonavir is a potent inhibitor of CYP 3A4, so drug-drug interactions have to be checked." },
  { q: "How is remdesivir started in SARS-CoV-2?",
    o: ["100 mg loading then 200 mg daily", "200 mg IV loading on day 1 then 100 mg IV daily", "400 mg once only", "5 mg/kg every 12 hours"], a: 1,
    why: "Remdesivir is a 200 mg IV loading dose on day 1, then 100 mg IV daily, each dose infused over 30 to 120 minutes." },
  { q: "Which patient should not receive baricitinib?",
    o: ["A patient on high flow oxygen", "A patient on mechanical ventilation or ECMO", "A patient with diabetes", "A patient within 72 hours of admission"], a: 1,
    why: "Baricitinib is for hospitalized patients not on mechanical ventilation or ECMO, with severe and critical disease, ideally within the first 72 hours of hospitalization." },
  { q: "When is dexamethasone not recommended in SARS-CoV-2?",
    o: ["When the patient is on mechanical ventilation", "When the patient is on supplemental oxygen", "When the patient is not on supplemental oxygen", "It is never recommended"], a: 2,
    why: "Dexamethasone 6 mg daily for 10 days is for patients on supplemental oxygen or mechanical ventilation, and it is not recommended unless the patient is on supplemental oxygen." },
  { q: "A 65 kg patient with influenza needs baloxavir. What is the dose?",
    o: ["40 mg once", "80 mg once", "75 mg every 12 hours", "1600 mg once"], a: 0,
    why: "Baloxavir is 40 mg once for a weight of 20 to 80 kg, and 80 mg once above 80 kg." },
  { q: "In a critically ill patient with influenza, when is antiviral therapy still worthwhile?",
    o: ["Only within the first 6 hours", "Only within 24 hours", "Up to 5 days after symptom onset, and oseltamivir may run 10 or more days in the critically ill", "It has no benefit after 48 hours"], a: 2,
    why: "In hospitalized patients antiviral therapy is beneficial even if started up to 5 days after symptom onset, and a longer duration of oseltamivir, 10 or more days, is considered in the critically ill and the severely immunocompromised." },
  { q: "Which patient with respiratory syncytial virus has the clear indication for ribavirin?",
    o: ["Any patient with wheeze", "A lung transplant or hematopoietic stem cell transplant patient", "A patient with a normal chest X-ray", "Every ventilated patient"], a: 1,
    why: "Ribavirin is indicated in lung transplant and hematopoietic stem cell transplant patients, with only a weak recommendation in the non-transplanted patient." },
  { q: "Which drug is used for adenovirus, and with what adjunct?",
    o: ["Cidofovir with probenecid", "Acyclovir alone", "Oseltamivir with probenecid", "Ganciclovir with IVIG"], a: 0,
    why: "Adenovirus is treated with cidofovir 5 mg/kg per week for 2 weeks then every 2 weeks, with probenecid 1.25 g/m2 given 3 hours before and 3 and 9 hours after each infusion." },
  { q: "A patient has herpes simplex pneumonitis. Which regimen fits?",
    o: ["Acyclovir 5 to 10 mg/kg IV every 8 hours", "Ribavirin 2 g loading", "Foscarnet 90 mg/kg every 12 hours", "No specific treatment"], a: 0,
    why: "Herpes simplex is treated with acyclovir 5 to 10 mg/kg IV every 8 hours, or 400 mg by mouth every 8 hours." }
];

window.CH32_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 68-year-old woman with diabetes and chronic kidney disease has been breathless for 5 days. She is admitted with a temperature of 38.6 C, a cough, and an oxygen saturation of 88% on room air.",
    "A respiratory viral panel taken in the emergency department is positive for influenza A. She has not received any antiviral.",
    "Her chest X-ray shows a new right lower zone infiltrate. She is started on high flow nasal oxygen, and her blood pressure holds.",
    "She weighs 72 kg."
  ],
  steps: [
    { q: "Step 1. Antiviral therapy is being started on day 5 of symptoms. Is it still worth giving?",
      o: [
        {"t": "Yes, in hospitalized patients antiviral therapy is beneficial even when started up to 5 days after symptom onset", "ok": true, "why": "Correct. In hospitalized patients antiviral therapy is beneficial even if started at least up to 5 days after symptom onset."},
        {"t": "No, the window closed at 48 hours", "why": "Wrong. That is the outpatient window. In hospitalized patients the benefit extends to 5 days and beyond."},
        {"t": "Only if a repeat panel is still positive", "why": "Wrong. The decision is clinical and does not wait on a repeat panel."},
        {"t": "Only after bacterial superinfection is excluded", "why": "Wrong. Antiviral therapy is not held for that."}
      ]},
    { q: "Step 2. Which first-line regimen for influenza fits her?",
      o: [
        {"t": "Oseltamivir 75 mg by mouth every 12 hours", "ok": true, "why": "Correct. Oseltamivir 75 mg by mouth every 12 hours is the first line, with zanamivir two inhalations every 12 hours, baloxavir, or favipiravir as the other options."},
        {"t": "Baloxavir 40 mg once, and stop there", "why": "Wrong. Baloxavir 40 mg once is an option for a weight of 20 to 80 kg, but she is critically ill and oseltamivir is the first line here."},
        {"t": "Favipiravir 600 mg every 12 hours from day 1", "why": "Wrong. Favipiravir starts at 1600 mg every 12 hours on day 1, then 600 mg every 12 hours on days 2 to 5."},
        {"t": "Acyclovir 5 mg/kg every 8 hours", "why": "Wrong. Acyclovir is for herpes simplex, not influenza."}
      ]},
    { q: "Step 3. She is critically ill and severely short of breath. What about the duration of oseltamivir?",
      o: [
        {"t": "Keep the standard 5 days in every patient", "why": "Wrong. A longer duration is considered in exactly this group."},
        {"t": "Consider a longer course, 10 or more days, in the critically ill and the severely immunocompromised", "ok": true, "why": "Correct. A longer duration of oseltamivir, 10 or more days, is considered in the critically ill and severely immunocompromised patients."},
        {"t": "Double the dose instead of the duration", "why": "Wrong. The table lengthens the duration rather than raising the dose."},
        {"t": "Stop oseltamivir and give ribavirin", "why": "Wrong. Ribavirin belongs to respiratory syncytial virus."}
      ]},
    { q: "Step 4. Should she receive dexamethasone for the viral illness?",
      o: [
        {"t": "Yes, 6 mg daily for 10 days, because she is on oxygen", "why": "Wrong. That rule belongs to SARS-CoV-2. This is influenza."},
        {"t": "No, the steroid rule in the chapter is written for SARS-CoV-2 and is not recommended unless the patient is on supplemental oxygen for that infection", "ok": true, "why": "Correct. The dexamethasone row belongs to the SARS-CoV-2 table, where it is 6 mg daily for 10 days for patients on supplemental oxygen or ventilation, and not recommended unless the patient is on supplemental oxygen."},
        {"t": "Yes, 4 mg daily for 14 days", "why": "Wrong. That is baricitinib, and it also belongs to SARS-CoV-2."},
        {"t": "Yes, as a single 8 mg/kg dose", "why": "Wrong. That is tocilizumab, and it belongs to SARS-CoV-2."}
      ]},
    { q: "Step 5. Two days later she deteriorates and needs intubation. Which virus-directed change is right?",
      o: [
        {"t": "Add ribavirin for the influenza", "why": "Wrong. Ribavirin is used for respiratory syncytial virus, with clear indications in lung and stem cell transplant patients."},
        {"t": "Continue oseltamivir and consider extending it beyond 10 days", "ok": true, "why": "Correct. In the critically ill a longer duration of oseltamivir, 10 or more days, is considered, and the antiviral is not stopped because of intubation."},
        {"t": "Switch to ganciclovir", "why": "Wrong. Ganciclovir is for cytomegalovirus."},
        {"t": "Stop all antiviral therapy once ventilated", "why": "Wrong. Ventilation is the reason to continue and to lengthen the course, not to stop it."}
      ]},
    { q: "Step 6. Which of her features are the risk factors for severe disease named in the chapter's figure?",
      o: [
        {"t": "Age above 65, diabetes mellitus and chronic kidney disease", "ok": true, "why": "Correct. The figure names age above 65 years, diabetes mellitus and chronic kidney disease among the risks for disease progression."},
        {"t": "The positive viral panel and the cough", "why": "Wrong. Those are the diagnosis, not the risk factors for progression."},
        {"t": "The infiltrate on the chest X-ray alone", "why": "Wrong. The infiltrate is part of the severity assessment, not the named risk list."},
        {"t": "Her weight of 72 kg", "why": "Wrong. Weight sets the baloxavir dose, not the risk of progression."}
      ]},
    { q: "Step 7. The panel later also detects respiratory syncytial virus. Which treatment has the clear indication?",
      o: [
        {"t": "Ribavirin, and it is clearly indicated in lung transplant and stem cell transplant patients, with only a weak recommendation otherwise", "ok": true, "why": "Correct. Ribavirin is indicated in lung transplant and hematopoietic stem cell transplant patients, with a weak recommendation in the non-transplanted patient, and IVIG 0.5 g/kg once is also listed."},
        {"t": "Cidofovir with probenecid", "why": "Wrong. That is the adenovirus regimen."},
        {"t": "Foscarnet 90 mg/kg every 12 hours", "why": "Wrong. That is a cytomegalovirus alternative."},
        {"t": "No treatment, because she is already on oseltamivir", "why": "Wrong. Oseltamivir covers influenza, not respiratory syncytial virus."}
      ]}
  ]
};
