/* Chapter 30 - the patient-decision case.
   One ICU patient with a bloodstream fungal infection. The learner decides at each step; a wrong choice
   explains why it is wrong against the chapter. The sequence follows the chapter's own order: the
   classification of the fungi, the four drug classes and their targets, then the dose and the precaution
   that belongs to each agent, taken from the chapter's table and its questions. */

window.CH30_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 58-year-old man is on day 9 of intensive care after a laparotomy for a perforated sigmoid colon. He is still ventilated through an endotracheal tube, he has a central venous line, and he is on total parenteral nutrition. He has been on meropenem and vancomycin for a ventilator-associated pneumonia for 7 days.",
    "Tonight he is 38.9 C, pulse 118 per minute, blood pressure 92/54 mmHg on noradrenaline 0.1 microgram/kg per minute, and the white cell count is 19,000. He weighs 90 kg.",
    "Two sets of blood cultures, one from the central line and one from a peripheral vein, grow a yeast at 36 hours. His creatinine is 190 micromol/L and rising. He has had no antifungal prophylaxis and no previous fungal infection."
  ],
  steps: [
    { q: "Step 1. The blood culture grows a yeast. Where does this organism sit in the chapter's classification?",
      o: [
        {"t": "Among the yeasts, with candida and cryptococcus", "ok": true, "why": "Correct. The chapter divides the fungi into three groups. The yeasts are candida and cryptococcus, the molds are mucor or zygomycosis, Aspergillus and fusarium, and the dimorphic fungi are histoplasma, blastomyces and coccidioides. A yeast in the blood of a patient with a central line and total parenteral nutrition is the expected group."},
        {"t": "Among the molds, with Aspergillus and fusarium", "why": "Wrong. The molds are mucor or zygomycosis, Aspergillus and fusarium. They grow as filaments, not as the budding cells seen here, and the chapter separates them from the yeasts for exactly this reason."},
        {"t": "Among the dimorphic fungi, with histoplasma and coccidioides", "why": "Wrong. The dimorphic fungi are histoplasma, blastomyces and coccidioides, and they change form with temperature. This organism is a yeast at body temperature and in the culture bottle, not a dimorphic fungus."},
        {"t": "Not a fungus at all, so it is a skin contaminant", "why": "Wrong. A yeast grown from two separate sets, one peripheral and one from the line, in a febrile patient on broad-spectrum antibiotics with a central line, is a real bloodstream infection. The chapter classifies it first because the class decides which drug acts on it."}
      ]},
    { q: "Step 2. He is 90 kg with a rising creatinine. Which antifungal do you start now, before the species is known?",
      o: [
        {"t": "Caspofungin, 70 mg on day 1, then 70 mg every 24 hours", "ok": true, "why": "Correct. Caspofungin is an echinocandin, so it acts on the cell wall. The chapter's table gives 70 mg as the loading dose and 50 mg every 24 hours after it, raised to 70 mg every 24 hours when the patient is above 80 kg, which he is at 90 kg. The echinocandins need no dose adjustment in renal impairment, so the rising creatinine does not change the dose."},
        {"t": "Fluconazole, 12 mg/kg on day 1, then 6 mg/kg", "why": "Wrong. That is the chapter's fluconazole dose, but fluconazole is one of the two antifungals that need a dose adjustment in renal impairment, and his creatinine is rising. Fluconazole also prolongs the QT interval, and the chapter lists both of these as its precautions."},
        {"t": "Amphotericin B deoxycholate, 0.3 mg/kg on day 1, then 1 mg/kg", "why": "Wrong. That is the chapter's dose, and it needs no renal adjustment, but amphotericin B is the drug whose renal toxicity is the reason the chapter tells you to hydrate with saline before the infusion. Starting it in a patient whose creatinine is already rising is the choice the table warns against."},
        {"t": "Flucytosine, 50 to 100 mg/kg by mouth", "why": "Wrong. The chapter's rule for flucytosine is that it is never used alone and should be used in combination. It is also one of the two agents that need a renal dose adjustment."}
      ]},
    { q: "Step 3. The intensive care team asks which antifungals in the chapter need a dose change in renal impairment. What do you tell them?",
      o: [
        {"t": "Fluconazole and flucytosine, and the rest need no renal adjustment", "ok": true, "why": "Correct. The chapter names exactly these two. Every other agent in the table, the echinocandins, the polyenes and the other azoles, needs no renal dose adjustment."},
        {"t": "The echinocandins, because they are cleared by the kidney", "why": "Wrong. The echinocandins are the class the chapter gives without a renal adjustment. Their precaution is different: they have no central nervous system and no urine penetration."},
        {"t": "Amphotericin B, because it is nephrotoxic", "why": "Wrong. Amphotericin B damages the kidney, and the chapter's answer to that is saline before the infusion, not a dose reduction. The table gives it no renal adjustment."},
        {"t": "Voriconazole, because it is cleared by the kidney", "why": "Wrong. Voriconazole needs no renal dose adjustment in the chapter's table. What you watch with voriconazole is the visual disturbance and the QT prolongation."}
      ]},
    { q: "Step 4. He improves on the echinocandin, then on day 12 becomes confused with neck stiffness. The cerebrospinal fluid grows cryptococcus. Which agent cannot be relied on for this infection?",
      o: [
        {"t": "Caspofungin, micafungin and andulafungin", "ok": true, "why": "Correct. The chapter's precaution for this group is that they have no central nervous system and no urine penetration. An echinocandin will not treat meningitis, whatever it did for the bloodstream."},
        {"t": "Liposomal amphotericin", "why": "Wrong. Liposomal amphotericin is a polyene that acts on the membrane, and the chapter gives it as 3 to 5 mg/kg with no loading dose. Its precaution is the reaction after the infusion, not a failure to reach the cerebrospinal fluid."},
        {"t": "Flucytosine", "why": "Wrong. Flucytosine reaches the cerebrospinal fluid, and its rule is the opposite one: it is never used alone and should be used in combination, 50 to 100 mg/kg by mouth with a dose adjustment in renal impairment."},
        {"t": "Voriconazole", "why": "Wrong. Voriconazole is an azole acting on ergosterol in the membrane, and the chapter's precautions for it are visual disturbance and QT prolongation. It is not the group with no central nervous system penetration."}
      ]},
    { q: "Step 5. A bronchial lavage later grows Aspergillus, and he is switched to voriconazole. What do you warn the team to watch?",
      o: [
        {"t": "Visual disturbance and a prolonged QT interval", "ok": true, "why": "Correct. The chapter lists voriconazole among the antifungals that cause visual disturbance, with flucytosine, and among those that prolong the QT interval, with fluconazole and posaconazole. Isavuconazole and the echinocandins do not prolong it."},
        {"t": "A dose reduction for his creatinine", "why": "Wrong. Voriconazole is not one of the two agents that need a renal dose adjustment. The dose in the chapter is 6 mg/kg every 12 hours on day 1, then 4 mg/kg every 12 hours."},
        {"t": "That it must be taken with a full fat meal", "why": "Wrong. That is the precaution for the oral form of posaconazole, not voriconazole."},
        {"t": "That it has no central nervous system penetration", "why": "Wrong. That is the precaution for the echinocandins. Voriconazole is an azole acting on the membrane."}
      ]},
    { q: "Step 6. The Aspergillus is resistant, and the plan changes to amphotericin B. His creatinine is still raised. What is the right way to give it?",
      o: [
        {"t": "Deoxycholate 0.3 mg/kg on day 1 then 1 mg/kg, with saline before the infusion", "ok": true, "why": "Correct. That is the chapter's dose, and it needs no dose adjustment for the kidney. Renal toxicity is handled by hydrating with saline before the infusion, not by lowering the dose."},
        {"t": "Reduce the daily dose in proportion to the creatinine", "why": "Wrong. Amphotericin B needs no dose adjustment in renal impairment. The chapter's own answer to its renal toxicity is the saline before the infusion."},
        {"t": "Switch to the liposomal form to avoid a reaction after the infusion", "why": "Wrong. The liposomal form is dosed differently, 3 to 5 mg/kg with no loading dose, but it is not free of reactions: in the chapter, 40 per cent of patients developed a reaction after the infusion with dyspnea, hypoxia and flushing."},
        {"t": "Give it with flucytosine as the only other agent, and stop the saline", "why": "Wrong on both counts. Flucytosine is never used alone, and the saline before the infusion is the measure that reduces the renal toxicity."}
      ]}
  ]
};
