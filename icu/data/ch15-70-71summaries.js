/* Summaries added for the two respiratory chapters that the printed chapter carried and the
   app did not have: acute severe asthma (printed 138 to 140) and bronchopleural fistula
   (printed 141 and 143). Also the material printed on pages 144 to 149 that the weaning
   chapter did not carry yet. */

window.SUMMARIES[70] = {
  style: "flow",
  map: {
    c: "Acute severe asthma",
    b: [
      { t: "Two definitions", l: ["Status asthmaticus: an acute severe exacerbation that does not respond readily to initial intensive therapy", "Near-fatal asthma: an attack that progresses to respiratory failure"] },
      { t: "Who goes to intensive care", l: ["Cannot talk in sentences, altered consciousness, cannot lie supine", "Peak flow below 40 percent predicted", "Pulsus paradoxus above 18 mmHg", "Pneumothorax or pneumomediastinum", "PaO2 below 65 on 40 percent oxygen", "PaCO2 above 40 mmHg", "Tiring, heart rate above 120", "Less than 10 percent rise after the first bronchodilator"] },
      { t: "Oxygen", l: ["Mask or nasal canula", "Arterial saturation above 90 percent"] },
      { t: "Bronchodilators", l: ["Salbutamol 2.5 to 5 mg every 20 minutes for three doses", "Then 2.5 to 10 mg every one to four hours, or 10 to 15 mg per hour", "Levalbuterol 1.25 to 2.5 mg, same schedule", "Epinephrine 0.3 mg of 1:1000 every 20 minutes for three doses"] },
      { t: "Steroids", l: ["Methylprednisolone 60 mg IV every 6 hours", "Improving in 24 hours: 60 mg every 12 hours for a day or two", "Then prednisone 1 mg/kg or up to 60 mg daily for two days", "Then 40 mg for three days, then a taper"] },
      { t: "Added when the first line fails", l: ["Magnesium sulphate 2 g over 20 minutes", "Ketamine 0.5 to 1 mg/kg then 0.5 to 2 mg/kg per hour", "Leukotriene antagonists with a poor response", "Theophylline not recommended"] },
      { t: "Ventilator settings", l: ["Assist control, volume or pressure", "FiO2 for saturation 88 to 95 percent", "Tidal volume 4 to 6 mL/kg", "Rate 8 to 20 per minute", "PEEP 5 to 10 for auto-PEEP", "Inspiratory time 1.0 to 1.5 seconds"] },
      { t: "the figure", l: ["Settings, then saturation, then pH, then auto-PEEP", "Plateau above 30: drop the tidal volume", "Plateau below 25: raise the tidal volume", "Auto-PEEP: bronchodilators, then less minute ventilation"] }
    ]
  },
  blocks: [
    { h: "Two definitions, and who needs intensive care",
      p: ["Status asthmaticus is an acute, severe asthma exacerbation that does not respond readily to initial intensive therapy. Near-fatal asthma refers loosely to a status asthmaticus attack that progresses to respiratory failure."],
      groups: [
        { t: "Breathing and consciousness", chips: ["Difficulty talking because of breathlessness", "Altered level of consciousness", "Inability to lie supine"] },
        { t: "Measured severity", chips: ["FEV1 or peak flow below 40% predicted", "Pulsus paradoxus above 18 mmHg", "PaO2 below 65 mmHg on 40% oxygen", "PaCO2 above 40 mmHg", "Heart rate above 120 per minute"] },
        { t: "Complication and response", chips: ["Pneumothorax or pneumomediastinum", "Patient tiring", "Less than 10% increase in peak expiratory flow after the initial bronchodilator"] }
      ] },
    { h: "Oxygen and the bronchodilators",
      p: ["Supplemental oxygen by mask or nasal canula to achieve an arterial saturation above 90%."],
      groups: [
        { t: "Salbutamol", chips: ["2.5 to 5 mg every 20 minutes for three doses", "Then 2.5 to 10 mg every one to four hours as needed", "Or 10 to 15 mg per hour continuously"] },
        { t: "Levalbuterol", chips: ["1.25 to 2.5 mg every 20 minutes for three doses", "Then 1.25 to 5 mg every one to four hours as needed"] },
        { t: "Epinephrine", chips: ["0.3 mg every 20 minutes for three doses", "Subcutaneous or intramuscular", "1:1000, which is 1 mg/mL"] }
      ] },
    { h: "The steroid course, step by step",
      flow: ["Methylprednisolone 60 mg IV every 6 hours", "Improving within 24 hours: 60 mg every 12 hours for the next day or two", "Then prednisone 1 mg/kg substituted, or no greater than 60 mg daily for 2 days", "Then 40 mg for the next 3 days", "If improvement continues, discharge on a prednisone taper"] },
    { h: "The drugs added when the first line is not enough",
      groups: [
        { t: "Magnesium sulphate", chips: ["2 g infused over 20 minutes"] },
        { t: "Ketamine", chips: ["Bolus 0.5 to 1.0 mg/kg over 2 to 4 minutes", "Then 0.5 to 2 mg/kg per hour"] },
        { t: "Leukotriene antagonists", chips: ["Limited data", "Considered in patients who responded poorly to initial therapy"] },
        { t: "Theophylline", chips: ["Not recommended", "Not shown to be beneficial in the emergency department"] }
      ] },
    { h: "Ventilator settings and the figure",
      p: ["Assist controlled ventilation, volume or pressure, is the preferred initial mode."],
      groups: [
        { t: "The setting", chips: ["FiO2 for saturation 88% to 95%", "Tidal volume 4 to 6 mL/kg", "Rate 8 to 20 per minute", "PEEP 5 to 10 cmH2O for auto-PEEP", "Inspiratory time 1.0 to 1.5 seconds", "Trigger minus 1 to minus 2 cmH2O, or 2 L/min"] }
      ],
      flow: ["Saturation below 88%: raise the FiO2; above 95%: lower it", "pH above 7.45 with plateau above 30: drop the tidal volume", "pH above 7.45 with plateau 30 or less: drop the rate", "pH below 7.3 with plateau below 25: raise the tidal volume", "pH below 7.3 with plateau 25 or more: raise the rate", "Auto-PEEP: bronchodilators, then decrease the minute ventilation and allow permissive hypercapnia"] }
  ]
};

window.SUMMARIES[71] = {
  style: "flow",
  map: {
    c: "Bronchopleural fistula",
    b: [
      { t: "Is it an indication", l: ["Not by itself", "Apnea", "Acute ventilatory failure", "Impending acute ventilatory failure", "Oxygenation deficit"] },
      { t: "Mode and rate", l: ["Assist control, continuous mandatory ventilation", "Rate 10 to 30 per minute or greater", "Set by the disease, the air trapping and the size of the leak"] },
      { t: "Volume or pressure", l: ["Either is used", "During pressure support adjust the cycle criteria", "To prevent a prolonged inspiration"] },
      { t: "Tidal volume", l: ["4 to 8 mL/kg ideal body weight"] },
      { t: "Time and PEEP", l: ["Inspiratory time 0.5 to 0.8 seconds, depending on the leak", "PEEP as low as possible, depending on oxygenation"] },
      { t: "Oxygen against pressure", l: ["A high FiO2 is more desirable than a high pressure", "Permissive hypoxemia accepted", "PaO2 above 50 mmHg"] },
      { t: "The ventilation figure: the air leak decides", l: ["Exhaled tidal volume above 75% of the inhaled volume", "Titrate FiO2 for saturation 88% to 95%, then follow the pH", "Below 75%: volume, rate, PEEP, time, pressure, mode"] }
    ]
  },
  blocks: [
    { h: "The fistula is not the indication",
      p: ["Bronchopleural fistula is not by itself an indication for mechanical ventilation, but ventilation may be necessary in the following settings."],
      groups: [
        { t: "The four printed settings", chips: ["Apnea", "Acute ventilatory failure", "Impending acute ventilatory failure", "Oxygenation deficit"] }
      ] },
    { h: "The settings, one by one",
      groups: [
        { t: "Mode and rate", chips: ["A/C, that is CMV", "Rate 10 to 30 per minute or greater", "Dependent on the underlying disease and air trapping", "And on the level of the air leak"] },
        { t: "Control", chips: ["Pressure or volume control", "During pressure support adjust the cycle criteria", "To prevent a prolonged inspiration"] },
        { t: "Volume and time", chips: ["Tidal volume 4 to 8 mL/kg ideal body weight", "Inspiratory time 0.5 to 0.8 seconds, depending on the air leak"] },
        { t: "PEEP and oxygen", chips: ["PEEP as low as possible, depending on oxygenation", "A high FiO2 is more desirable than a high pressure", "Permissive hypoxemia accepted, PaO2 above 50 mmHg"] }
      ] },
    { h: "The ventilation figure and its two branches",
      flow: ["Start: CMV A/C, pressure or volume, tidal volume 4 to 8 mL/kg, rate 10 to 20, inspiratory time 0.5 to 0.8 seconds, PEEP 5, FiO2 1.0", "Exhaled tidal volume above 75% of the inhaled: titrate FiO2 for saturation 88% to 95%", "Then the pH: below 7.25 raise the rate, above 7.35 lower it", "Not above 75%: evaluate the changes in tidal volume, rate, PEEP, inspiratory time, airway pressure and mode"] },
    { h: "Two rules printed beside the ventilation figure",
      callouts: [
        { t: "Patient-ventilator dyssynchrony", d: "The choice of rescue therapy should be based on equipment availability and clinician expertise. If the therapy does not result in improved oxygenation, it should be abandoned." },
        { t: "When weaning starts", d: "Most patients require a period of rest after intubation, but consideration of the weaning process should begin very soon after intubation. The cause of the initial respiratory failure must be significantly improved or resolved before readiness to wean is considered." }
      ] }
  ]
};

/* The weaning chapter gains the material printed on pages 144 to 149 that it did not carry:
   the three degrees of difficulty, the risk factors of extubation failure, the high risk of
   failure strategy of the figure, and the patient-ventilator dyssynchrony rule. */
window.SUMMARIES[15].map.b.push({ t: "Three degrees of difficulty", l: ["Simple: extubated after the first trial", "Difficult: up to three trials or seven days", "Prolonged: three failed trials or more than seven days"] });
window.SUMMARIES[15].map.b.push({ t: "High risk of failure", l: ["Older than 65, chronic respiratory or cardiac disease", "Trial of two hours with RSBI below 105", "BNP change below 20%, ScvO2 change below 4.5%, E/E below 14.5", "PaCO2 above 45 after the trial: extubate to non-invasive ventilation"] });
window.SUMMARIES[15].blocks.push({
  h: "Three degrees of difficulty, and who fails extubation",
  groups: [
    { t: "Simple weaning", chips: ["Successfully extubated after the first weaning test"] },
    { t: "Difficult weaning", chips: ["Up to three spontaneous breathing trials", "Or as long as seven days to be successfully extubated"] },
    { t: "Prolonged weaning", chips: ["Fails at least three trials", "Or requires more than seven days to pass a trial"] },
    { t: "Risk factors of extubation failure", chips: ["Impaired neurological status", "Poor cough", "Increased secretion", "High APACHE score at the time of weaning", "Positive fluid balance", "Age above 65", "Chronic respiratory disease", "Chronic cardiac disease"] }
  ]
});
window.SUMMARIES[15].blocks.push({
  h: "the figure, the high risk of failure strategy",
  flow: ["High risk: older than 65, chronic respiratory and/or cardiac disease", "Not ready: re-assess after 24 hours", "Trial successful if tolerated for 2 hours with RSBI below 105", "And no significant change: BNP below 20%, ScvO2 below 4.5%, E/E below 14.5", "Successful trial: extubate, and if PaCO2 is above 45 mmHg extubate to non-invasive ventilation", "Unsuccessful trial: terminate the trial"]
});
