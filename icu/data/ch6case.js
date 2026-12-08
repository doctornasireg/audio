/* Chapter 6 patient case - catheter related blood stream infection, built on Figure 28-1 and Figure 28-2
   and on pages 243 to 247 of the book. Every option and explanation comes from the printed pages. */

window.CH6_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 55-year-old man has been in the intensive care unit for 9 days after surgery. He has a central venous catheter in the right internal jugular vein, and he is on total parenteral nutrition through it.",
    "Today he has a temperature of 39.2 C with chills. The insertion site looks clean, with no redness, no induration and no pus. No other source of infection is found on examination, chest X-ray or urine testing.",
    "He is hemodynamically stable on no vasopressors, his neutrophil count is 4,200/mm3, he has no pacemaker and no prosthetic valve, and he is not on immunosuppression.",
    "Blood cultures are taken from the catheter and from a peripheral vein. His hospital cannot measure differential time to positivity and has no quantitative culture method."
  ],
  steps: [
    { q: "Step 1. Do you suspect a catheter-related blood stream infection, and on what basis?",
      o: [
        {"t": "Yes: an IV catheter with fever and chills and no other source of infection, even though the site looks clean", "ok": true, "why": "Correct. Fever or chills with an IV catheter and no other source of infection is one of the listed reasons to suspect CRBSI, and it applies even in the absence of a local sign."},
        {"t": "No: there is no redness or pus at the insertion site, so the catheter cannot be the source", "why": "Wrong. A local sign is only one of the four ways to suspect CRBSI. Fever with no other source counts on its own."},
        {"t": "No: he has been in the ICU for 9 days, so this must be a hospital-acquired infection elsewhere", "why": "Wrong. Length of stay does not exclude the catheter; a central line in situ for more than 48 hours is exactly the setting for CRBSI."},
        {"t": "Yes, but only if the chest X-ray shows a new infiltrate", "why": "Wrong. The suspicion comes from the catheter plus fever with no other source, not from the chest X-ray."}
      ] },
    { q: "Step 2. Which definition are you working with, and what does it require?",
      o: [
        {"t": "CRBSI, which requires microbiological data", "ok": true, "why": "Correct. CRBSI means the intravenous catheter is the source of the blood stream infection, with a positive blood culture growing the same organism isolated from the IV line, and the definition requires microbiological data."},
        {"t": "CLABSI, which does not require microbiological data", "why": "Wrong. CLABSI is the surveillance definition and does not require microbiological data. This patient is being diagnosed and treated, and cultures have been sent."},
        {"t": "Either one, because the two definitions are the same", "why": "Wrong. The two definitions differ in exactly this: CRBSI requires microbiological data, CLABSI does not."},
        {"t": "Catheter colonization, which needs no blood culture", "why": "Wrong. Colonization is not the diagnosis being made here, and blood cultures have already been taken from both sites."}
      ] },
    { q: "Step 3. Does he have a high risk of complications, and what does that decide?",
      o: [
        {"t": "No high risk, so with no differential time of positivity or quantitative culture available, remove the catheter tip and send a peripheral blood culture", "ok": true, "why": "Correct. He is hemodynamically stable, not neutropenic, has no intravascular device and no suppuration or erythema above 0.5 cm. Without a high risk, and without differential time of positivity or quantitative culture, Figure 28-1 removes the catheter tip and sends a peripheral blood culture."},
        {"t": "Yes, high risk, so keep the catheter and treat without removing it", "why": "Wrong. He has none of the listed risks, and a high risk would point to removing the tip, not to keeping the line."},
        {"t": "No high risk, so keep the catheter and wait for the cultures already taken", "why": "Wrong. Keeping the line is the path only when differential time to positivity or quantitative culture is available, and his hospital has neither."},
        {"t": "The risk assessment does not change the diagnostic technique", "why": "Wrong. The choice of diagnostic technique in Figure 28-1 starts from the risk of complications."}
      ] },
    { q: "Step 4. The catheter tip is removed and cultured. Which result confirms CRBSI?",
      o: [
        {"t": "A semiquantitative tip culture of 20 colonies, with the peripheral blood culture growing the same organism", "ok": true, "why": "Correct. A semiquantitative catheter tip culture above 15 colonies with a positive peripheral blood culture growing the same organism confirms CRBSI."},
        {"t": "A semiquantitative tip culture of 10 colonies with a positive peripheral culture", "why": "Wrong. The threshold is more than 15 colonies, so 10 does not confirm it."},
        {"t": "Growth from the tip culture alone, whatever the blood culture shows", "why": "Wrong. The tip result must come with a positive peripheral blood culture growing the same organism."},
        {"t": "A negative tip culture with a positive peripheral culture", "why": "Wrong. A negative tip culture does not confirm the catheter as the source, and the alternative diagnosis has to be considered."}
      ] },
    { q: "Step 5. Empirical therapy was started before the cultures came back. What does he receive?",
      o: [
        {"t": "Vancomycin for gram-positive cocci, plus an echinocandin because he is on total parenteral nutrition", "ok": true, "why": "Correct. All patients receive empirical gram-positive cocci coverage with vancomycin as first line. Total parenteral nutrition is one of the indications for Candida coverage in Figure 28-2, and echinocandins are the first line of antifungal therapy."},
        {"t": "Gram-positive coverage only, because he is stable and not neutropenic", "why": "Wrong. He still needs Candida coverage: total parenteral nutrition is a listed indication."},
        {"t": "Gram-negative coverage with meropenem alone", "why": "Wrong. Gram-negative coverage is indicated for neutropenia below 500/mm3, organ transplantation, femoral catheter, prolonged ICU stay or a high index of colonization with gram-negative bacilli, none of which he has, and every patient still needs gram-positive coverage."},
        {"t": "No empirical therapy until the tip culture result is available", "why": "Wrong. Empirical therapy starts before the culture result; that is what empirical means."}
      ] },
    { q: "Step 6. The cultures grow coagulase-negative staphylococci. There is no endocarditis, no septic thrombophlebitis and no osteomyelitis. How long is therapy?",
      o: [
        {"t": "7 days, and echocardiography is not mandatory", "ok": true, "why": "Correct. Coagulase-negative staphylococci take 7 days, and echocardiography is mandatory only in S. aureus, enterococci and Candida."},
        {"t": "14 days with mandatory echocardiography", "why": "Wrong. 14 days and mandatory echocardiography belong to Staphylococcus aureus."},
        {"t": "4 to 6 weeks, because every CRBSI needs a long course", "why": "Wrong. 4 to 6 weeks with mandatory echocardiography is the complicated infection course, and he has none of the complicated features."},
        {"t": "14 days after the first negative blood culture, with a fundus examination", "why": "Wrong. That is the Candida course, and a fundus examination is mandatory in Candida, not in coagulase-negative staphylococci."}
      ] },
    { q: "Step 7. A new central line is needed. Which prevention measures do you apply?",
      o: [
        {"t": "Full aseptic technique with cap, mask, sterile gown, sterile gloves and a large sterile sheet, skin antisepsis with 70% alcohol, and lipid solutions completed within 24 hours", "ok": true, "why": "Correct. Aseptic technique at insertion, disinfection of the skin with an appropriate antiseptic such as 70% alcohol, and completion of lipid-containing solutions within 24 hours are all printed prevention measures."},
        {"t": "Aseptic technique at insertion only; nothing else changes how the line is used afterwards", "why": "Wrong. The chapter also sets rules for dressings, ports, stopcocks and infusions, and the infusion of lipid-containing solutions must be completed within 24 hours."},
        {"t": "Insert the line and apply topical antibiotic ointment at the site afterwards", "why": "Wrong. Topical antibiotic ointment or creams are not to be used on insertion sites."},
        {"t": "Insert the line and plan to replace it routinely every 5 days to reduce infection", "why": "Wrong. Central venous catheters are not replaced routinely for the sole purpose of reducing the incidence of infection."}
      ] }
  ]
};
