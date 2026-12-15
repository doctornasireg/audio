/* Chapter 17 detail merge: what the printed pages of the respiratory chapter carry and the
   app's own text for those chapters did not. Every item below is printed on the page named
   in its question. Nothing here replaces an existing item; the two places where the printed
   numbers and the app's numbers disagree are reported to the parent rather than overwritten. */

/* ---- printed 122 to 124: non-invasive ventilation ---- */
window.CH11S_RECALL.push(
  { q: "How is the indication for non-invasive ventilation made, and what are the specific indications printed with the protocol?",
    a: "At the bedside by observation and by gas exchange: a PaCO2 above 50 mmHg with a pH below 7.35, or a PaO2/FiO2 ratio below 200. The specific indications printed with the protocol are COPD, cardiogenic pulmonary edema, chest trauma, neuromuscular disease and post extubation. Pneumonia is not recommended." },
  { q: "What are the contraindications of non-invasive ventilation, printed with the protocol?",
    a: "Agitation; a Glasgow coma scale below 12, with the exception of suitable do-not-intubate unconscious patients with hypercapnic COPD; an ineffective cough; airway obstruction; a distended abdomen; vomiting; upper gastrointestinal bleeding; hemodynamic instability; complex arrhythmia; facial trauma; esophageal surgery; and undrained barotrauma." },
  { q: "How is BiPAP started and titrated, and what is the ceiling?",
    a: "Initial settings are an inspiratory positive airway pressure of 10 cmH2O and an expiratory positive airway pressure of 4 to 5 cmH2O, which is a pressure support level of 5 to 6 cmH2O. Increases to the inspiratory pressure of 2 to 5 cmH2O can be undertaken every 10 minutes or as clinically indicated, until the therapeutic response is achieved, and the maximum inspiratory pressure should not exceed 20 to 23 cmH2O. Optimal non-invasive ventilation is the lowest pressure and lowest FiO2 that achieve an SaO2 of 90% or a PaO2 of 60 mmHg without further clinical deterioration. If the patient does not clinically improve within four hours of starting, the decision to intubate and ventilate is to be made. The initiation is illustrated in the figure." },
  { q: "What are the printed rules for oral feeding and nutrition during non-invasive ventilation?",
    a: "Oral feeding is to be initiated if the patient is able to tolerate small periods off non-invasive ventilation. No oral intake is to be implemented if the patient has a decreased level of consciousness or is in respiratory distress with an increased work of breathing, for example a respiratory rate above 30 per minute, and intravenous fluids are to be commenced. Patients receiving non-invasive ventilation are to have a strict fluid balance and stool chart implemented for the duration of their therapy, to assess for elimination and fluid status." },
  { q: "What two further uses of non-invasive ventilation does the printed protocol add?",
    a: "It could be used as a tool to help wean patients deemed not suitable for extubation from mechanical ventilation, and the use of CPAP both prophylactically and as a treatment for hypoxic respiratory failure has been demonstrated to reduce reintubation rates and mortality after open abdominal visceral surgery." }
);

/* ---- printed 126 to 133: ARDS ---- */
window.CH13S_RECALL.push(
  { q: "Which definition of ARDS does the chapter print, and in which year was it published?",
    a: "The most recent definition of ARDS was published in 2012 and it is called the Berlin definition. Its chest imaging row reads: bilateral opacities, not fully explained by effusions, lobar or lung collapse, or nodules. The oxygenation row is measured with PEEP or CPAP of 5 cmH2O or more, and the footnote adds that this may be delivered noninvasively in the mild acute respiratory distress syndrome group." },
  { q: "What is the methylprednisolone course printed for ARDS?",
    a: "Methylprednisolone should be considered in patients with ARDS with a PaO2/FiO2 below 200. In early ARDS, up to 7 days, the dose is 1 mg/kg, and if late ARDS, after day 6 from onset, it is 2 mg/kg. In all cases tapering should be done slowly over 13 days, and methylprednisolone is better avoided in ARDS secondary to viral pneumonia, for example H1N1." },
  { q: "Which two drug groups does the chapter say to avoid in ARDS?",
    a: "Avoid beta-2 agonists in patients with ARDS, and avoid drugs that inhibit pulmonary vasoconstriction such as nitrates, calcium channel blockers and dopamine." },
  { q: "What does the chapter say about the recruitment maneuver?",
    a: "A recruitment maneuver is a group of interventions that increase airway pressures to open collapsed lung units. It should be used in very selected cases as a rescue therapy. The recent multicentre Alveolar Recruitment for Acute Respiratory Distress Syndrome Trial, ART, showed a significant increase in mortality in patients undergoing recruitment maneuver. Titration of PEEP after a recruitment maneuver can be done using three approaches, which are drawn in the figure." },
  { q: "Walk through the figure, the recruitment maneuver and the three ways to titrate PEEP after it.",
    a: "Pressure control ventilation with an inspiratory pressure 15 cmH2O above the PEEP, at a PEEP of 20, then 25, then 30 cmH2O, each with a rate of 10 per minute, an inspiratory to expiratory ratio of 1:1 and FiO2 of 1.0 for 2 minutes. Then volume control ventilation with a tidal volume of 5 to 6 mL/kg, PEEP 20 cmH2O, rate 20 per minute, a flow of 30 L/min as a square waveform and FiO2 1.0. The PEEP is then reduced from 20 to 17 to 14 to 11 cmH2O, with a check after 3 minutes at each step, and the check is compliance in the first arm, saturation in the second and PaO2 in the third. The optimum PEEP is the maximum compliance plus 2, or 2 cmH2O above the PEEP at which the SpO2 drops more than 1%, or 2 cmH2O above the PEEP at which the PaO2 drops more than 10%. The recruitment maneuver is then repeated with the new optimal PEEP." },
  { q: "What does the figure put in the recommended column?",
    a: "Tidal volume 6 mL/kg predicted body weight, a plateau pressure below 30 cmH2O, higher PEEP if the PaO2/FiO2 is below 200 mmHg, a driving pressure below 15 cmH2O, tolerate hypercapnia if the pH is above 7.2, accept a PaO2 above 8 kPa, a neutral to negative fluid balance once hemodynamically stable, a cisatracurium infusion for less than 48 hours if the PaO2/FiO2 is below 150 mmHg, a prone positioning session of more than 16 hours if the PaO2/FiO2 is below 150 mmHg, and referral to an ECMO centre." },
  { q: "Which patients does the figure send to an ECMO centre, and what does it put in the not recommended column?",
    a: "Referral to an ECMO centre is for a potentially reversible respiratory failure with a pH below 7.2, a Murray lung injury score of 2 to 5, an FiO2 not above 0.8 for 7 days, and a plateau pressure not above 30 cmH2O for 7 days. Not recommended are inhaled nitric oxide, which is only used as a rescue when ECMO is unavailable, late corticosteroids, which are to be avoided, and beta-2 agonists, which are to be avoided." }
);

/* ---- printed 135 to 137: COPD exacerbation ---- */
window.CH14S_RECALL.push(
  { q: "What are the printed indications for invasive mechanical ventilation in the COPD exacerbation?",
    a: "Hemodynamic instability, and non-invasive ventilation that is contraindicated or has failed despite aggressive pharmacotherapy." },
  { q: "What is the printed initial ventilator setting in the COPD exacerbation?",
    a: "Assist controlled ventilation, volume or pressure, is the preferred initial ventilatory mode. FiO2 to maintain the oxygen saturation of hemoglobin between 88% and 95%, tidal volume 6 to 8 mL/kg, ventilator rate 8 to 15 breaths per minute, positive end expiratory pressure 5 to 10 cmH2O to counterbalance auto-PEEP, inspiratory time 0.6 to 1.0 seconds, inspiratory flow 60 L/min, and trigger sensitivity minus 1 to minus 2 cmH2O when pressure triggering is used or 2 L/min when flow triggering is used. Pressure support alone is not preferred as the initial setting, because as pressure support increases this will increase expiratory effort for the patient." }
);

/* ---- printed 143 to 149: weaning, the trial, extubation ---- */
window.CH15S_RECALL.push(
  { q: "What are the printed criteria of a successful spontaneous breathing trial?",
    a: "Gas exchange acceptable: SpO2 of 90% or more, PaO2 of 60 mmHg or more, pH of 7.32 or more, and an increase in PaCO2 of 10 mmHg or less from the start of the trial. Stable respiratory rate: 30 to 35 breaths per minute, or a change in rate below 50%. Hemodynamically stable: heart rate below 120 to 140 per minute with a rise below 20%, and systolic blood pressure above 90 and below 180 mmHg with a change below 20%. No significant change in mental status, anxiety or agitation, and no diaphoresis or sign of increased work of breathing, meaning use of accessory muscles, dyspnea or paradoxical breathing. The trial is considered a failure when the patient develops respiratory, cardiovascular or neurological disability." },
  { q: "What does the printed protocol say about the length of the trial and the oxygen during it?",
    a: "Allow 30 to 120 minutes of initial trial of spontaneous breathing, and increase the FiO2 by 10% for the period of spontaneous breathing. For short-term ventilator support, for example after surgery, a successful one-hour period of spontaneous breathing is enough to discontinue ventilation." },
  { q: "What does the chapter assess before extubation, to know the patient can protect and maintain the airway?",
    a: "The level of consciousness, the cough strength, the quantity of secretion and the frequency of suction, where the probability of failed extubation increases with increased secretion and a frequent suction interval, and airway patency by the cuff leak test. Patients with prolonged intubation, or with a difficult or traumatic intubation, are at risk of post-extubation upper airway obstruction." }
);

/* ---- summary blocks for the same pages ---- */
window.SUMMARIES[11].blocks.push({
  h: "BiPAP, the printed initiation and titration",
  p: ["Initial settings are IPAP 10 cmH2O and EPAP 4 to 5 cmH2O, which is a pressure support level of 5 to 6 cmH2O."],
  flow: ["Increase the IPAP by 2 to 5 cmH2O every 10 minutes, or as clinically indicated", "The maximum IPAP should not exceed 20 to 23 cmH2O", "Optimal is the lowest pressure and lowest FiO2 that give SaO2 90% or PaO2 60 mmHg without deterioration", "No clinical improvement within four hours: the decision to intubate is made"],
  groups: [
    { t: "Contraindications", chips: ["Agitation", "Glasgow below 12", "Ineffective cough", "Airway obstruction", "Distended abdomen", "Vomiting", "Upper GI bleeding", "Hemodynamic instability", "Complex arrhythmia", "Facial trauma", "Esophageal surgery", "Undrained barotrauma"] },
    { t: "Feeding", chips: ["Oral feeding if small periods off NIV are tolerated", "No oral intake with a decreased level of consciousness or a rate above 30", "Strict fluid balance and stool chart"] }
  ]
});

window.SUMMARIES[13].blocks.push({
  h: "The recruitment maneuver, and why it is a rescue",
  p: ["A recruitment maneuver is a group of interventions that increase airway pressures to open collapsed lung units. It should be used in very selected cases as a rescue therapy, because the multicentre ART trial showed a significant increase in mortality in patients undergoing recruitment maneuver."],
  flow: ["PCV, inspiratory pressure 15 above PEEP, at PEEP 20 then 25 then 30", "Rate 10, I:E 1:1, FiO2 1.0, 2 minutes at each step", "Then VCV, tidal volume 5 to 6 mL/kg, PEEP 20, rate 20, flow 30 L/min square, FiO2 1.0", "Reduce PEEP 20 to 17 to 14 to 11, with a check after 3 minutes at each step", "The check is compliance, or saturation, or PaO2, one arm each", "Optimum PEEP is maximum compliance plus 2, or 2 above the PEEP where SpO2 falls more than 1% or PaO2 more than 10%", "Repeat the maneuver with the new optimal PEEP"]
});

window.SUMMARIES[13].blocks.push({
  h: "the figure, the recommended and the not recommended",
  groups: [
    { t: "Recommended", chips: ["Tidal volume 6 mL/kg predicted body weight", "Plateau below 30 cmH2O", "Higher PEEP if P/F below 200", "Driving pressure below 15 cmH2O", "Tolerate hypercapnia if pH above 7.2", "Accept PaO2 above 8 kPa", "Neutral to negative fluid balance once stable", "Cisatracurium under 48 hours if P/F below 150", "Prone more than 16 hours if P/F below 150", "Referral to an ECMO centre"] },
    { t: "Refer to ECMO when", chips: ["Potentially reversible respiratory failure", "pH below 7.2", "Murray score 2 to 5", "FiO2 not above 0.8 for 7 days", "Plateau not above 30 for 7 days"] },
    { t: "Not recommended", chips: ["Inhaled nitric oxide, only as rescue when ECMO is unavailable", "Late corticosteroids, avoid", "Beta-2 agonists, avoid"] }
  ],
  callouts: [
    { t: "The steroid course printed here", d: "Methylprednisolone when P/F is below 200: 1 mg/kg in early ARDS up to 7 days, 2 mg/kg in late ARDS after day 6, tapered slowly over 13 days, and avoided in ARDS from viral pneumonia such as H1N1." }
  ]
});

window.SUMMARIES[14].blocks.push({
  h: "The printed initial setting, and why pressure support is not used first",
  groups: [
    { t: "The setting", chips: ["Assist control, volume or pressure", "FiO2 for saturation 88% to 95%", "Tidal volume 6 to 8 mL/kg", "Rate 8 to 15 per minute", "PEEP 5 to 10 for auto-PEEP", "Inspiratory time 0.6 to 1.0 seconds", "Flow 60 L/min", "Trigger minus 1 to minus 2 cmH2O, or 2 L/min"] },
    { t: "Who is ventilated", chips: ["Hemodynamic instability", "NIV contraindicated", "NIV failed despite aggressive pharmacotherapy"] }
  ],
  callouts: [
    { t: "Why not pressure support first", d: "Pressure support alone is not preferred as the initial setting, because as pressure support increases this will increase expiratory effort for the patient." }
  ]
});

window.SUMMARIES[15].blocks.push({
  h: "What a successful trial looks like, printed",
  flow: ["30 to 120 minutes of initial trial, with the FiO2 raised by 10% for the period", "After short-term support such as surgery, one successful hour is enough", "Gases: SpO2 90% or more, PaO2 60 or more, pH 7.32 or more, PaCO2 rise 10 mmHg or less", "Rate 30 to 35, or a change below 50%", "Heart rate below 120 to 140 with a rise below 20%", "Systolic above 90 and below 180 with a change below 20%", "No change in mental status, no diaphoresis, no accessory muscle use", "Respiratory, cardiovascular or neurological disability makes it a failure"]
});
