/* Bronchopleural fistula, built from the leaves the app holds: the indication for ventilation,
   the settings, the figure and the two rules printed beside it.
   The page that carries the definition of the fistula is not in the scan and its number is
   unidentified (printed 140 and 141 turned out to be the section 3 reference list), so this
   chapter deliberately has no Definitions part. If that page ever arrives, it is one small
   update for this chapter alone. */

window.CH71BP_RECALL = [
  { q: "Is a bronchopleural fistula by itself an indication for mechanical ventilation?",
    a: "No. The chapter prints that it is not by itself an indication, but ventilation may be necessary in apnea, acute ventilatory failure, impending acute ventilatory failure, and oxygenation deficit." },
  { q: "Which mode and which rate are printed for the patient with a bronchopleural fistula?",
    a: "Assist control, which is continuous mandatory ventilation, at a rate of 10 to 30 per minute or greater, dependent on the underlying disease and air trapping, and the level of the air leak." },
  { q: "Volume control or pressure control, and what is adjusted during pressure support?",
    a: "Pressure or volume control. During pressure support the cycle criteria are adjusted to prevent a prolonged inspiration." },
  { q: "Which tidal volume and which inspiratory time are printed?",
    a: "A tidal volume of 4 to 8 mL/kg ideal body weight, and an inspiratory time of 0.5 to 0.8 seconds, depending on the air leak." },
  { q: "How is PEEP set?",
    a: "As low as possible, depending on oxygenation." },
  { q: "When the oxygenation cannot be held, what is preferred, oxygen or pressure?",
    a: "A high FiO2 is more desirable than a high pressure, and permissive hypoxemia is accepted with a PaO2 above 50 mmHg." },
  { q: "Walk through the figure.",
    a: "Start from CMV in assist control, pressure or volume, tidal volume 4 to 8 mL/kg, rate 10 to 20 per minute, inspiratory time 0.5 to 0.8 seconds, PEEP 5 cmH2O and FiO2 1.0. If the exhaled tidal volume is more than 75% of the inhaled tidal volume, titrate the FiO2 for a saturation of 88% to 95% and follow the pH, raising the rate when the pH is below 7.25 and lowering it when the pH is above 7.35. If the exhaled volume is not above 75%, evaluate the changes systematically in tidal volume, respiratory rate, PEEP, inspiratory time, airway pressure and mode." },
  { q: "What does the chapter say about patient-ventilator dyssynchrony?",
    a: "The choice of rescue therapy should be based on equipment availability and clinician expertise, and if the therapy does not result in improved oxygenation it should be abandoned." },
  { q: "What does the chapter say about when weaning should be considered?",
    a: "Most patients require a period of rest after intubation, but consideration of the weaning process should begin very soon after intubation, and the cause of the patient's initial respiratory failure must be significantly improved or resolved before readiness to wean is considered." }
];

window.CH71BP_MCQS = [
  { q: "A bronchopleural fistula is found on the chest drain. Which statement is printed?",
    o: ["It is not by itself an indication for mechanical ventilation", "It always requires immediate intubation", "It is an absolute contraindication to ventilation", "It requires a tracheostomy"], a: 0,
    why: "The chapter lists the settings under which ventilation may become necessary, but the fistula itself is not the indication." },
  { q: "Which four situations are printed as making ventilation necessary?",
    o: ["Apnea, acute ventilatory failure, impending acute ventilatory failure and oxygenation deficit", "Sepsis, shock, trauma and burns", "Stridor, wheeze, cough and sputum", "Hypoxia, hypercapnia, acidosis and alkalosis"], a: 0,
    why: "Those are the four printed in the indication section." },
  { q: "Which rate range is printed?",
    o: ["10 to 30 per minute or greater", "4 to 8 per minute", "8 to 12 per minute only", "35 to 45 per minute"], a: 0,
    why: "It depends on the underlying disease, the air trapping, and the level of the air leak." },
  { q: "Which tidal volume is printed?",
    o: ["4 to 8 mL/kg ideal body weight", "6 to 8 mL/kg predicted body weight", "10 mL/kg", "2 to 3 mL/kg"], a: 0,
    why: "With an inspiratory time of 0.5 to 0.8 seconds, depending on the air leak." },
  { q: "Which PaO2 is accepted when permissive hypoxemia is used?",
    o: ["Above 50 mmHg", "Above 80 mmHg", "Above 60 mmHg only", "Above 90 mmHg"], a: 0,
    why: "A high FiO2 is more desirable than a high pressure, and permissive hypoxemia is accepted with a PaO2 above 50 mmHg." },
  { q: "In the figure the exhaled tidal volume is more than 75% of the inhaled volume. What follows?",
    o: ["Titrate the FiO2 for a saturation of 88% to 95%, then follow the pH", "Increase the PEEP to 15", "Change the mode at once", "Extubate"], a: 0,
    why: "The other branch, taken when the exhaled volume is not above 75%, goes through volume, rate, PEEP, inspiratory time, airway pressure and mode." },
  { q: "In the figure the pH is 7.20. What does the figure do?",
    o: ["Raises the rate", "Lowers the rate", "Raises the tidal volume only", "Nothing"], a: 0,
    why: "Below 7.25 the rate is increased; above 7.35 it is decreased." }
];

window.CH71BP_CASE = {
  title: "A man with a persistent air leak after lung surgery",
  stem: [
    "A 58-year-old man is on the ventilator on day 6 after a right lower lobectomy, admitted for a pneumonia in the remaining lung.",
    "The chest drain bubbles continuously with every breath.",
    "The ventilator reads an inhaled tidal volume of 600 mL and an exhaled tidal volume of 320 mL. FiO2 0.6, PEEP 10 cmH2O, plateau pressure 26 cmH2O, PaO2 68 mmHg, pH 7.38."
  ],
  steps: [
    { q: "Step 1. Is the air leak itself the reason he is ventilated?",
      o: [
        { t: "No. The chapter prints that the fistula is not by itself an indication; he is ventilated for his oxygenation deficit", ok: true, why: "Correct. The four printed situations are apnea, acute ventilatory failure, impending acute ventilatory failure and oxygenation deficit." },
        { t: "Yes. A fistula is always an indication for ventilation", why: "Wrong. The chapter says the opposite." },
        { t: "Yes, because the drain is bubbling", why: "Wrong. The bubbling is the leak, not the indication." },
        { t: "No, and he should be extubated", why: "Wrong. Nothing in the chapter allows extubation here, and his oxygen is already low on 60%." }
      ] },
    { q: "Step 2. Which mode and rate are printed for his ventilation?",
      o: [
        { t: "Assist control, continuous mandatory ventilation, at 10 to 30 per minute or greater, set by his disease, the air trapping and the size of the leak", ok: true, why: "Correct. That is the printed rate and the three things it depends on." },
        { t: "Pressure support alone at 5 cmH2O", why: "Wrong. Pressure support appears only with the note that the cycle criteria must be adjusted to prevent a prolonged inspiration." },
        { t: "A rate of 8 per minute", why: "Wrong. The printed range starts at 10." },
        { t: "High frequency oscillation", why: "Wrong. It is not in this chapter." }
      ] },
    { q: "Step 3. Which tidal volume and inspiratory time do you set?",
      o: [
        { t: "4 to 8 mL/kg ideal body weight, with an inspiratory time of 0.5 to 0.8 seconds depending on the leak", ok: true, why: "Correct. Both are printed with the leak as the deciding factor for the time." },
        { t: "10 mL/kg with a time of 1.5 seconds", why: "Wrong. Both are outside the printed ranges." },
        { t: "6 mL/kg predicted body weight with a time of 1.0 second", why: "Wrong. That is the ARDS setting, not the one printed for the fistula." },
        { t: "Any volume, since the leak is the only thing that matters", why: "Wrong. The chapter prints a range." }
      ] },
    { q: "Step 4. His PaO2 stays at 68 mmHg. How does the chapter settle oxygen against pressure?",
      o: [
        { t: "A high FiO2 is more desirable than a high pressure, and permissive hypoxemia is accepted with a PaO2 above 50 mmHg", ok: true, why: "Correct. PEEP is kept as low as possible, depending on oxygenation." },
        { t: "Raise the PEEP until the PaO2 is above 90 mmHg", why: "Wrong. The chapter keeps PEEP as low as possible." },
        { t: "Accept any PaO2 above 30 mmHg", why: "Wrong. The printed figure is above 50 mmHg." },
        { t: "Increase the tidal volume to improve oxygenation", why: "Wrong. The tidal volume range is printed, and the chapter prefers oxygen to pressure." }
      ] },
    { q: "Step 5. The exhaled tidal volume is 320 mL against 600 mL inhaled. What does the figure do?",
      o: [
        { t: "That is below 75%, so go through the tidal volume, rate, PEEP, inspiratory time, airway pressure and mode systematically", ok: true, why: "Correct. The oxygen titration branch is taken only when the exhaled volume is above 75% of the inhaled volume." },
        { t: "That is above 75%, so titrate the FiO2 only", why: "Wrong. 320 of 600 is about 53%, which is below the printed 75% threshold." },
        { t: "Change the mode to pressure support", why: "Wrong. Changing the mode is one of the six things evaluated in that branch, not the answer to it." },
        { t: "Nothing; the leak is expected after surgery", why: "Wrong. The figure has a branch for exactly this finding." }
      ] }
  ]
};
