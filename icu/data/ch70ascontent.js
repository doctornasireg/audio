/* Acute severe asthma, built from the printed pages 138, 139 and 140.
   Every clinical statement and every number is printed on those pages. */

window.CH70AS_DEFS = [
  { term: "Status asthmaticus", page: "p138",
    text: "Status asthmaticus is defined as an acute, severe asthma exacerbation that does not respond readily to initial intensive therapy." },
  { term: "Near-fatal asthma", page: "p138",
    text: "Near-fatal asthma refers loosely to a status asthmaticus attack that progresses to respiratory failure." },
  { term: "Initial ventilator setting of the patient with severe acute asthma", page: "p139",
    text: "Assist controlled ventilation, volume or pressure, is the preferred initial ventilatory mode. FiO2 to maintain the oxygen saturation of hemoglobin between 88% and 95%, tidal volume 4 to 6 mL/kg, ventilator rate 8 to 20 breaths per minute, positive end expiratory pressure 5 to 10 cmH2O to counterbalance auto-PEEP, inspiratory time 1.0 to 1.5 seconds, trigger sensitivity minus 1 to minus 2 cmH2O when pressure triggering is used or 2 L/min when flow triggering is used." },
  { term: "Intravenous ketamine", page: "p139",
    text: "Intravenous bolus of 0.5 to 1.0 mg/kg over 2 to 4 minutes followed by continuous infusion of 0.5 to 2 mg/kg/hr." }
];

window.CH70AS_RECALL = [
  { q: "What is status asthmaticus?",
    a: "An acute, severe asthma exacerbation that does not respond readily to initial intensive therapy." },
  { q: "What is near-fatal asthma?",
    a: "A status asthmaticus attack that progresses to respiratory failure." },
  { q: "Which findings put the asthmatic patient in the intensive care unit?",
    a: "Difficulty talking because of breathlessness, altered level of consciousness, inability to lie supine, FEV1 and/or peak flow below 40% predicted, pulsus paradoxus above 18 mmHg, pneumothorax or pneumomediastinum, PaO2 below 65 mmHg on 40% oxygen, PaCO2 above 40 mmHg, the patient tiring, poor or no response to the initial bronchodilator therapy with less than 10% increase in peak expiratory flow rate, and a heart rate above 120 per minute." },
  { q: "What oxygen target is set at the start of treatment?",
    a: "Supplemental oxygen by mask or nasal canula to achieve an arterial saturation above 90%." },
  { q: "How is salbutamol given in the initial treatment?",
    a: "2.5 to 5 mg every 20 minutes for three doses, then 2.5 to 10 mg every one to four hours as needed, or 10 to 15 mg per hour continuously." },
  { q: "How is levalbuterol given?",
    a: "1.25 to 2.5 mg every 20 minutes for three doses, then 1.25 to 5 mg every one to four hours as needed." },
  { q: "When is epinephrine used, at what dose, and by which route?",
    a: "0.3 mg every 20 minutes for three doses, subcutaneously or intramuscularly, as 1:1000, which is 1 mg/mL." },
  { q: "Walk through the corticosteroid course.",
    a: "Methylprednisolone 60 mg intravenously every 6 hours. If the patient improves within 24 hours the dose is decreased to 60 mg every 12 hours for the next day or two, after which prednisone 1 mg/kg is substituted, or no greater than 60 mg daily for 2 days, followed by a drop to 40 mg for the next 3 days. If improvement continues, the patient may be discharged with a prednisone taper." },
  { q: "What does the chapter say about leukotriene antagonists and about theophylline?",
    a: "Leukotriene antagonists have limited data and should be considered in patients who have responded poorly to initial therapy. Theophylline is not recommended and has not been shown to be beneficial in the emergency department setting." },
  { q: "What is the dose of magnesium sulphate?",
    a: "2 g infused over 20 minutes." },
  { q: "How is intravenous ketamine given?",
    a: "A bolus of 0.5 to 1.0 mg/kg over 2 to 4 minutes, followed by a continuous infusion of 0.5 to 2 mg/kg per hour." },
  { q: "What are the initial ventilator settings in severe acute asthma?",
    a: "Assist controlled ventilation, volume or pressure, is the preferred mode. FiO2 to keep the saturation between 88% and 95%, tidal volume 4 to 6 mL/kg, rate 8 to 20 per minute, PEEP 5 to 10 cmH2O to counterbalance auto-PEEP, inspiratory time 1.0 to 1.5 seconds, and a trigger of minus 1 to minus 2 cmH2O for pressure triggering or 2 L/min for flow triggering." },
  { q: "Walk through the figure from the first setting to the auto-PEEP branch.",
    a: "Start from CMV in assist control, pressure or volume, tidal volume 4 to 6 mL/kg, rate 8 to 20 per minute, inspiratory time 1 to 1.5 seconds, plateau 30 cmH2O or less, PEEP 5 cmH2O and FiO2 1.0. Then read the saturation: below 88% raise the FiO2, above 95% lower it, and between 88 and 95% move to the pH. With a pH above 7.45, a plateau above 30 means drop the tidal volume and a plateau of 30 or less means drop the rate. With a pH below 7.3, a plateau below 25 means raise the tidal volume and a plateau of 25 or more means raise the rate. Then check for auto-PEEP: give bronchodilators, and if it persists decrease the minute ventilation and allow permissive hypercapnia." }
];

window.CH70AS_MCQS = [
  { q: "Which saturation is targeted in the initial treatment of severe acute asthma?",
    o: ["Above 90%", "Above 98%", "88% to 92%", "85% to 90%"], a: 0,
    why: "Supplemental oxygen is given to achieve an arterial saturation above 90%." },
  { q: "What is the first salbutamol schedule?",
    o: ["2.5 to 5 mg every 20 minutes for three doses", "2.5 mg once", "10 mg every hour", "5 mg every 6 hours"], a: 0,
    why: "Then 2.5 to 10 mg every one to four hours as needed, or 10 to 15 mg per hour continuously." },
  { q: "What is the epinephrine dose and concentration?",
    o: ["0.3 mg of 1:1000 every 20 minutes for three doses", "1 mg of 1:10000 every hour", "0.5 mg of 1:1000 once", "0.3 mg of 1:10000 every 20 minutes"], a: 0,
    why: "0.3 mg every 20 minutes for three doses, subcutaneous or intramuscular, 1:1000 which is 1 mg/mL." },
  { q: "Which steroid and dose start the course?",
    o: ["Methylprednisolone 60 mg IV every 6 hours", "Hydrocortisone 100 mg once", "Prednisone 40 mg orally daily", "Methylprednisolone 1 g daily"], a: 0,
    why: "Then the dose is reduced as the patient improves, following the printed course." },
  { q: "A patient improves within 24 hours of methylprednisolone. What is the next step?",
    o: ["60 mg every 12 hours for the next day or two", "Stop the steroid at once", "Increase to 125 mg every 6 hours", "Change to inhaled steroid only"], a: 0,
    why: "The course then moves to prednisone 1 mg/kg or up to 60 mg daily for 2 days, then 40 mg for 3 days." },
  { q: "What is the magnesium sulphate dose?",
    o: ["2 g over 20 minutes", "2 g over 2 hours", "4 g over 20 minutes", "1 g over 10 minutes"], a: 0,
    why: "Magnesium sulphate 2 g infused over 20 minutes." },
  { q: "Which drug is not recommended in this chapter?",
    o: ["Theophylline", "Salbutamol", "Magnesium sulphate", "Methylprednisolone"], a: 0,
    why: "Theophylline is not recommended and has not been shown to be beneficial in the emergency department setting." },
  { q: "Which tidal volume is set in severe acute asthma?",
    o: ["4 to 6 mL/kg", "6 to 8 mL/kg", "8 to 10 mL/kg", "10 to 12 mL/kg"], a: 0,
    why: "Tidal volume 4 to 6 mL/kg, with a rate of 8 to 20 per minute." },
  { q: "Which PEEP is set, and why?",
    o: ["5 to 10 cmH2O to counterbalance auto-PEEP", "12 to 15 cmH2O to recruit", "Zero PEEP always", "15 to 20 cmH2O"], a: 0,
    why: "Positive end expiratory pressure 5 to 10 cmH2O to counterbalance auto-PEEP." },
  { q: "In the figure the plateau pressure is 34 cmH2O with a pH above 7.45. What is done?",
    o: ["Drop the tidal volume", "Drop the rate", "Raise the tidal volume", "Raise the PEEP"], a: 0,
    why: "With a pH above 7.45 a plateau above 30 means reduce the tidal volume; a plateau of 30 or less means reduce the rate." },
  { q: "In the figure the pH is below 7.3 with a plateau of 22 cmH2O. What is done?",
    o: ["Raise the tidal volume", "Raise the rate", "Drop the tidal volume", "Drop the PEEP"], a: 0,
    why: "With a pH below 7.3 a plateau below 25 means increase the tidal volume; a plateau of 25 or more means increase the rate." },
  { q: "Auto-PEEP persists after bronchodilators in the figure. What is the next step?",
    o: ["Decrease the minute ventilation and allow permissive hypercapnia", "Increase the rate", "Increase the tidal volume", "Add extrinsic PEEP of 15"], a: 0,
    why: "The figure reads: decrease minute ventilation, allow permissive hypercapnia." },
  { q: "Which single finding from the ICU admission list is a sign of a complication rather than of severity?",
    o: ["Pneumothorax or pneumomediastinum", "Heart rate above 120", "Pulsus paradoxus above 18 mmHg", "Inability to lie supine"], a: 0,
    why: "Pneumothorax and pneumomediastinum are printed as their own line in the admission list." }
];

window.CH70AS_CASE = {
  title: "A woman in the emergency department with a severe attack",
  stem: [
    "A 34-year-old woman with asthma is brought in after two days of worsening breathlessness and a cold that would not settle.",
    "She speaks in single words, sits forward, and cannot lie flat. Respiratory rate 34, heart rate 136, saturation 88% on a 40% oxygen mask.",
    "Peak expiratory flow is 35% of predicted. Pulsus paradoxus 20 mmHg. Arterial gases on the mask: PaO2 62 mmHg, PaCO2 44 mmHg, pH 7.28."
  ],
  steps: [
    { q: "Step 1. Which of her findings are on the chapter's list for intensive care admission?",
      o: [
        { t: "Difficulty talking, cannot lie supine, peak flow below 40% predicted, pulsus paradoxus above 18 mmHg, PaO2 below 65 on 40% oxygen, heart rate above 120", ok: true, why: "Correct. Every one of these is printed in the admission list, and so is a PaCO2 above 40 mmHg." },
        { t: "Only the low oxygen, because the rest are expected in any attack", why: "Wrong. The chapter lists all of them as indications for intensive care." },
        { t: "Only the raised carbon dioxide, because it means she is tiring", why: "Wrong. A PaCO2 above 40 is one line of a longer list, not the only one." },
        { t: "None, because she is still speaking", why: "Wrong. Speaking in single words is the printed finding of difficulty talking because of breathlessness." }
      ] },
    { q: "Step 2. Oxygen is running. What is the first drug and its schedule?",
      o: [
        { t: "Salbutamol 2.5 to 5 mg every 20 minutes for three doses", ok: true, why: "Correct. After the three doses it becomes 2.5 to 10 mg every one to four hours as needed, or 10 to 15 mg per hour continuously." },
        { t: "Salbutamol 5 mg once and reassess in four hours", why: "Wrong. The first three doses are 20 minutes apart." },
        { t: "Intravenous ketamine first", why: "Wrong. Ketamine is printed later in the chapter, after the first-line drugs." },
        { t: "Magnesium sulphate first", why: "Wrong. Magnesium is one of the drugs added after the first line." }
      ] },
    { q: "Step 3. After the third salbutamol dose her peak flow has risen by less than 10%. What does the chapter add?",
      o: [
        { t: "Epinephrine 0.3 mg every 20 minutes for three doses, subcutaneous or intramuscular, as 1:1000", ok: true, why: "Correct. A poor response to the initial bronchodilator is also one of the printed indications for intensive care." },
        { t: "Double the salbutamol dose and nothing else", why: "Wrong. The printed next drug for this situation is epinephrine, and a poor response is itself an admission indication." },
        { t: "Theophylline", why: "Wrong. Theophylline is not recommended in this chapter." },
        { t: "Levalbuterol instead of every other drug", why: "Wrong. Levalbuterol is printed as an alternative beta agonist with its own schedule, not as the answer to a poor response." }
      ] },
    { q: "Step 4. Which corticosteroid course is printed?",
      o: [
        { t: "Methylprednisolone 60 mg IV every 6 hours, then reduced as she improves", ok: true, why: "Correct. Improving within 24 hours means 60 mg every 12 hours for a day or two, then prednisone 1 mg/kg or up to 60 mg daily for two days, then 40 mg for three days." },
        { t: "A single dose of hydrocortisone 100 mg", why: "Wrong. That dose is not in this chapter." },
        { t: "Methylprednisolone 1 g daily for three days", why: "Wrong. The printed dose is 60 mg every 6 hours." },
        { t: "No steroid until she is intubated", why: "Wrong. Steroids are part of the initial treatment." }
      ] },
    { q: "Step 5. She tires, the PaCO2 rises to 52 mmHg, and the decision is to intubate. Which initial settings are printed?",
      o: [
        { t: "Assist control, tidal volume 4 to 6 mL/kg, rate 8 to 20, PEEP 5 to 10, inspiratory time 1.0 to 1.5 seconds, FiO2 for 88% to 95%", ok: true, why: "Correct. That is the printed initial setting, with a trigger of minus 1 to minus 2 cmH2O or 2 L/min." },
        { t: "Tidal volume 10 mL/kg and rate 25", why: "Wrong. That is outside the printed setting and works against the air trapping." },
        { t: "Pressure support alone as the initial mode", why: "Wrong. Assist control is printed as the preferred initial mode." },
        { t: "PEEP 15 with a tidal volume of 8 mL/kg", why: "Wrong. The printed PEEP is 5 to 10 cmH2O to counterbalance auto-PEEP." }
      ] },
    { q: "Step 6. On those settings the plateau pressure reads 34 cmH2O and the pH is 7.44. What does the figure do next?",
      o: [
        { t: "Reduce the tidal volume, because the plateau is above 30 with a pH above 7.45", ok: true, why: "Correct. The same figure reduces the rate instead when the plateau is 30 or less with that pH." },
        { t: "Increase the rate", why: "Wrong. Increasing the rate is the branch for a low plateau with a high pH." },
        { t: "Increase the tidal volume", why: "Wrong. That branch belongs to a pH below 7.3 with a plateau below 25." },
        { t: "Give bronchodilators and allow permissive hypercapnia", why: "Wrong. That is the auto-PEEP branch, taken after the plateau and pH are settled." }
      ] }
  ]
};
