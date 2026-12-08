/* Chapter 7 patient case - abdominal infection, built on pages 249 and 250 and on Figure 29-1. */

window.CH7_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 74-year-old man comes to the emergency department with 3 days of abdominal pain that began around the umbilicus and moved to the right lower quadrant, with fever and vomiting.",
    "He is drowsy, with a temperature of 38.9 C, pulse 118 per minute, blood pressure 96/60 mmHg, and abdominal rigidity with rebound tenderness. He was not in hospital before this illness and has not travelled recently.",
    "CT shows a perforated appendix with free fluid and gas in the peritoneal cavity. He goes to theatre 30 hours after arriving, and a perforated appendix is removed with drainage of pus.",
    "He has chronic liver disease, and his APACHE II score on admission is 18."
  ],
  steps: [
    { q: "Step 1. How do you classify this infection by healthcare setting?",
      o: [
        {"t": "Community-acquired IAI", "ok": true, "why": "Correct. He was not in hospital before this illness and did not come from a long-term care facility, so the infection was acquired in the community."},
        {"t": "Healthcare associated IAI", "why": "Wrong. Healthcare associated IAIs develop in hospitalized patients or residents of long-term care facilities, and he was at home until this admission."},
        {"t": "Neither, because the appendix is a single organ", "why": "Wrong. The healthcare classification is separate from whether the infection is confined to one organ."},
        {"t": "It cannot be classified until the culture result is back", "why": "Wrong. The healthcare classification is clinical, from where the infection was acquired."}
      ] },
    { q: "Step 2. Is this a complicated or an uncomplicated IAI, and why?",
      o: [
        {"t": "Complicated, because the infection extends beyond the organ and has caused diffuse peritonitis", "ok": true, "why": "Correct. A complicated IAI extends beyond the organ and causes either localized or diffuse peritonitis, and here there is free fluid and gas with rigidity and rebound."},
        {"t": "Uncomplicated, because only one organ, the appendix, is the source", "why": "Wrong. Uncomplicated means the process only involves a single organ and does not proceed to the peritoneum. Here the peritoneum is involved."},
        {"t": "Uncomplicated, because the appendix was removed", "why": "Wrong. Removal is the treatment, not the classification, and the peritoneum was already involved at presentation."},
        {"t": "Complicated only if the blood culture is positive", "why": "Wrong. The classification comes from the extent of the infection, not from the culture."}
      ] },
    { q: "Step 3. Which type of peritonitis is this?",
      o: [
        {"t": "Secondary peritonitis, because a hollow viscus has perforated", "ok": true, "why": "Correct. Secondary peritonitis is the most common form and results from loss of integrity of the gastrointestinal tract or from infected viscera; Figure 29-1 names perforation of a hollow viscus and surgical anastomotic leak."},
        {"t": "Primary peritonitis, such as spontaneous bacterial peritonitis", "why": "Wrong. Primary peritonitis is a diffuse bacterial infection without loss of integrity of the gastrointestinal tract, with no source found at exploration. Here a perforated appendix is the source."},
        {"t": "Tertiary peritonitis", "why": "Wrong. Tertiary peritonitis is a recurrent infection after an earlier episode has been treated, and this is his first episode."},
        {"t": "It cannot be typed until the culture grows an organism", "why": "Wrong. The type comes from the anatomy and the source, both of which are known here."}
      ] },
    { q: "Step 4. Which organisms does Figure 29-1 lead you to expect?",
      o: [
        {"t": "E coli, Bacteroides fragilis, Clostridium spp, other anaerobes and Klebsiella spp", "ok": true, "why": "Correct. That is the microbiology box for secondary peritonitis."},
        {"t": "E coli, Enterococcus, Streptococcus and Klebsiella only", "why": "Wrong. That is the box for primary peritonitis."},
        {"t": "Pseudomonas spp, Enterobacter, Acinetobacter, Klebsiella spp, Enterococcus, Staph aureus and Candida spp", "why": "Wrong. That is the box for tertiary peritonitis, which follows an earlier episode."},
        {"t": "Candida spp alone", "why": "Wrong. Candida appears in the tertiary box, not as the expected flora of secondary peritonitis."}
      ] },
    { q: "Step 5. Which of his findings put him at risk of mortality or treatment failure?",
      o: [
        {"t": "Age above 70, chronic liver disease, an APACHE II score above 15, and source control delayed beyond 24 hours", "ok": true, "why": "Correct. All four are listed risks: age above 70 years, a medical comorbidity such as renal or liver disease, an APACHE II score above 15, and delay in initial intervention beyond 24 hours."},
        {"t": "Only the fever and the raised pulse", "why": "Wrong. Fever and tachycardia are not on the listed risk list; the risks are age, comorbidity, immunocompromise, delay in source control, inadequate debridement or drainage, and APACHE II above 15."},
        {"t": "None, because the appendix has been removed", "why": "Wrong. The risks are assessed from his presentation, and he carries four of them."},
        {"t": "Only the APACHE II score, because the other findings do not count", "why": "Wrong. Age, liver disease and the delay beyond 24 hours are each listed risks on their own."}
      ] },
    { q: "Step 6. He had no healthcare contact and no recent travel. What is his risk of multidrug resistant bacteria?",
      o: [
        {"t": "No listed MDR risk factor, since he has no healthcare-acquired infection, no recent travel and no known colonization", "ok": true, "why": "Correct. The MDR risks in Figure 29-1 are a healthcare-acquired infection, travel to an area with higher rates of resistant organisms within the few weeks before onset, and known colonization with resistant organisms. He has none of them."},
        {"t": "High, because his APACHE II score is above 15", "why": "Wrong. APACHE II above 15 is a mortality risk, not an MDR risk."},
        {"t": "High, because he has chronic liver disease", "why": "Wrong. Liver disease is a mortality risk, not an MDR risk."},
        {"t": "MDR risk cannot be assessed in intra-abdominal infection", "why": "Wrong. Figure 29-1 lists the MDR risks for exactly this situation."}
      ] },
    { q: "Step 7. In theatre he becomes hypotensive and needs noradrenaline, and his lactate is rising. Which empirical regimen does the chapter give now?",
      o: [
        {"t": "Meropenem or imipenem-cilastatin, plus or minus vancomycin, teicoplanin or linezolid", "ok": true, "why": "Correct. This is the high risk arm: meropenem or imipenem-cilastatin, with vancomycin, teicoplanin or linezolid added or left out according to the risk. Piperacillin-tazobactam is listed in this arm but is generally not recommended in severe cases because of the high failure rate."},
        {"t": "Ertapenem alone", "why": "Wrong. Ertapenem belongs to the low to moderate risk group, and he is now in septic shock."},
        {"t": "Ceftriaxone plus metronidazole", "why": "Wrong. Third generation cephalosporins are not used in community-acquired intra-abdominal infection, because ESBLs are common in the population."},
        {"t": "Piperacillin-tazobactam alone", "why": "Wrong. It is listed, but generally not recommended in severe cases because of the high failure rate."}
      ] },
    { q: "Step 8. Two days later the peritoneal culture grows an ESBL-producing E. coli. What do you do?",
      o: [
        {"t": "Continue the carbapenem and keep the third generation cephalosporins out", "ok": true, "why": "Correct. The ESBL prevalence is exactly why third generation cephalosporins are not used here, and the carbapenem is the agent that covers the organism."},
        {"t": "Step down to ceftriaxone now that the organism is known", "why": "Wrong. An ESBL-producing organism is the reason the chapter keeps third generation cephalosporins out."},
        {"t": "Add colistin", "why": "Wrong. Colistin belongs to the multidrug resistant gram negative pathway, and this organism is covered by the carbapenem he is already on."},
        {"t": "Stop the antibiotic now that the source was controlled in theatre", "why": "Wrong. Source control is one step of management, and the empirical coverage continues against the organism that has been identified."}
      ] }
  ]
};
