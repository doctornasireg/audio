/* Chapter 12 - Invasive mechanical ventilation, built from the book pages 109 to 116.
   Definitions are the book's own sentences, word for word, with the page they come from. */

window.CH12S_DEFS = [
  { term: "Pressure", page: "p110",
    text: "The force required to move the gases against resistance (Figure 12-1)" },
  { term: "Peak pressure", page: "p110",
    text: "The total pressure needed to push a volume of gases into the lung. It depends on airway resistance (Figure 12-1)" },
  { term: "Plateau pressure", page: "p110",
    text: "The pressure at the end of inspiration when there is no flow in the circuit. It reflects alveolar pressure (Figure 12-1)" },
  { term: "PEEP", page: "p110",
    text: "Positive end expiratory pressure is the pressure applied by ventilator at the end of each breath (Figure 12-1)" },
  { term: "Driving pressure", page: "p110",
    text: "Driving pressure is the pressure required for alveolar opening. It is the difference between plateau pressure and PEEP (Figure 12-1)" },
  { term: "Compliance", page: "p110",
    text: "The measure of lung distensibility. It is the change in volume per unit change in pressure (Figure 12-1)" },
  { term: "Resistance", page: "p110",
    text: "Is the force that tends to oppose gas movement (Figure 12-1)" },
  { term: "Time constant", page: "p110",
    text: "The change of volume over time. The time required by the lung to inflate or deflate (Figure 12-1)" },
  { term: "APRV", page: "p115",
    text: "APRV is a form of CPAP in which 2 pressures are set: pressure high (P high) and pressure low (P low)" }
];

window.CH12S_RECALL = [
  { q: "How does the chapter introduce positive pressure ventilation, and what does Table 12-1 define?",
    a: "A simple way to think of positive pressure ventilation is blowing air down a straw into a balloon: air flows down the pressure gradient and fills the balloon. Table 12-1 defines the equations of lung mechanics: pressure, peak pressure, plateau pressure, PEEP, driving pressure, mean airway pressure, volume, tidal volume, minute volume, dead space, alveolar ventilation, flow, resistance, compliance, dynamic compliance, static compliance and the time constant." },
  { q: "Walk through the pressures of Table 12-1 and the normal value of each.",
    a: "Pressure is the force required to move the gases against resistance. Peak pressure is the total pressure needed to push a volume of gases into the lung and depends on airway resistance, so it is high with high resistance. Plateau pressure is the pressure at the end of inspiration when there is no flow, it reflects alveolar pressure, and it is high with low compliance. PEEP is the pressure applied by the ventilator at the end of each breath and is adjusted to provide best oxygenation. Driving pressure is plateau pressure minus PEEP, and the target is below 15 cm H2O." },
  { q: "What are the volumes and flows of Table 12-1?",
    a: "Volume is the amount of gas delivered to the lung at a given pressure, flow times time. Tidal volume is the volume inspired or expired in a single breath, 4 to 8 mL per kg of predicted body weight. Minute volume is the volume inspired or expired in a minute, tidal volume times respiratory rate. Dead space is the part of the tidal volume that does not take part in gas exchange, 2 mL per kg of body weight. Alveolar ventilation is the proportion of tidal volume reaching perfused alveoli each minute, respiratory rate times tidal volume minus dead space. Flow is the movement of gas per unit time, volume over time." },
  { q: "How are resistance and compliance defined, and what are their normal values?",
    a: "Resistance is the force that tends to oppose gas movement, peak pressure minus plateau pressure divided by flow, and normal is below 5 cm H2O per litre per second. Compliance is the measure of lung distensibility, the change in volume per unit change in pressure. Dynamic compliance is the measurement of the total system compliance in the presence of flow, tidal volume divided by peak pressure minus PEEP, normal 30 to 40 mL per cm H2O. Static compliance is the measurement of lung and chest wall compliance at zero flow, tidal volume divided by plateau pressure minus PEEP, normal 50 to 100 mL per cm H2O." },
  { q: "What is the time constant, and what happens after one, two and three of them?",
    a: "The time constant is the change of volume over time, the time required by the lung to inflate or deflate, and it is resistance times compliance, normal 0.5 to 0.7 seconds. After one time constant 63% of the volume change is complete, after two 86.5% is complete, and after three 95% is complete. Expiratory time should be at least three expiratory time constants long to avoid autoPEEP." },
  { q: "What does Figure 12-1 show about pressure, flow and volume?",
    a: "Pressure is the force required to push the gas into the lung, flow is the speed of the gas that fills the lung, and volume is the amount of gas that fills the lung. The equation of motion says total pressure equals pressure to overcome resistance, which is resistance times flow, plus pressure to overcome alveolar compliance, which is volume over compliance. The figure also shows peak pressure, plateau pressure, driving pressure as plateau minus PEEP, and PEEP as the pressure at the end of each breath, with time constants in different lung conditions: normal 0.68, ARDS 0.29, COPD 1.01, mixed 0.64." },
  { q: "What are the phases of a breath, and what does each one determine?",
    a: "The trigger is the mechanism that determines how the ventilator starts inspiration, the limit is the mechanism that determines when to stop pushing gas flow into the lung, and the cycle is the mechanism that determines how the ventilator ends the inspiration." },
  { q: "How can a breath be triggered?",
    a: "A time trigger means the machine initiates the breath at a predetermined time, also called machine trigger or ventilator trigger. A patient trigger means the machine initiates the breath by the patient's spontaneous inspiratory effort, and that effort can trigger the machine by three mechanisms: a pressure trigger, where the spontaneous effort drops the airway pressure below the set PEEP and the breath starts when the drop reaches the set trigger pressure; a flow trigger, where the effort drops the airway flow and the breath starts when the drop reaches the predetermined flow; and a neural trigger, from a detected movement of the diaphragm using an electrode positioned in the esophagus adjacent to the diaphragm." },
  { q: "What are the two limits, and how does the ventilator cycle?",
    a: "Flow limited means a fixed flow is delivered over a set time interval so a known tidal volume is delivered, also called flow-controlled or volume-controlled mode. Pressure limited means a fixed pressure is delivered over a set time interval and the volume varies with the lung mechanics. Time cycled means cycling after the preset time is achieved. Flow cycled means the ventilator switches from inspiration to expiration when the inspiratory flow drops to a preset level in percent; flow cycle is only available in pressure support mode, the default preset level is 25%, so the ventilator cycles when flow drops to 25% of peak flow, some machines allow adjusting it with expiratory trigger sensitivity, and the inspiratory time and tidal volume are inversely proportional to expiratory trigger sensitivity." },
  { q: "How are ventilator breaths classified?",
    a: "Breaths can be controlled, assisted or spontaneous, depending on the combination of trigger and cycle. A controlled breath is machine or time triggered and machine or time cycled. An assisted breath is patient triggered by pressure or flow and machine or time cycled. A spontaneous breath is patient triggered and patient flow cycled." },
  { q: "Walk through the five modes of Figure 12-3.",
    a: "Volume controlled: machine or time triggered and patient triggered as an assisted cycle, flow or volume limited, machine or time cycled, with tidal volume 4 to 8 mL per kg, rate 10 to 20, PEEP 5 to 10, FiO2 0.3 to 1.0, peak pressure monitored and kept below 30 cm H2O, plateau pressure below 15, and expiratory time three times the time constant. Pressure controlled: machine or time and patient triggered, pressure limited, machine or time cycled, with inspiratory pressure 10 to 30 cm H2O, rate 10 to 20, PEEP 5 to 10, FiO2 0.3 to 1.0, tidal volume monitored at 4 to 8 mL per kg. Pressure support: patient triggered, pressure limited, flow cycled, with support 5 to 15 cm H2O, PEEP 5 to 10, FiO2 0.3 to 1.0, and the rate should be under 30. SIMV volume plus pressure support and SIMV pressure plus pressure support combine a controlled or assisted cycle with a spontaneous breath, with support 5 to 15 cm H2O and expiratory trigger sensitivity 10 to 60%." },
  { q: "What does Figure 12-4 show about setting and monitoring in volume control and pressure control?",
    a: "In volume control the physician sets tidal volume, for example 380 mL at 4 to 8 mL per kg, rate 20, inspiratory time 1 second, PEEP 5 and FiO2 0.4, and the monitor shows peak pressure 20, plateau pressure 15, rate 20 and expiratory time 0.6 seconds, with the peak to plateau difference above 5 meaning high resistance and expiratory time needing to be three times the time constant. In pressure control the physician sets the control pressure, for example 15 cm H2O, rate 20, inspiratory time 1 second, PEEP 5 and FiO2 0.4, and the monitor shows peak pressure 20, tidal volume 380 mL, rate 20 and expiratory time 0.6 seconds." },
  { q: "What is APRV and how does it work?",
    a: "APRV is a form of CPAP in which two pressures are set, pressure high and pressure low. The time spent at the higher pressure is T high and the time at the lower pressure is T low. APRV delivers tidal volume through a brief transition from pressure high to pressure low and back to pressure high, the patient breathes spontaneously throughout the cycle, and the frequency is 60 divided by the sum of T high and T low." },
  { q: "How is APRV set and adjusted?",
    a: "Pressure high is based on the last plateau pressure measured on volume controlled ventilation, usually 25 to 30 cm H2O; pressure low is set at zero; T high is 3 to 8 seconds in an adult; T low is 0.2 to 0.8 seconds in restrictive lung disease and 0.8 to 1.5 seconds in obstructive lung disease, usually one time constant or 50 to 75% of peak expiratory flow rate. To improve oxygenation, pressure high goes up by 2 cm H2O, T high increases by 0.5 to 1 second, T low is reduced by 0.2 seconds if T high is more than 10 seconds, and FiO2 is increased. To improve CO2 removal, T high is reduced by 0.2 seconds up to 3 seconds to increase the frequency, and the driving pressure, pressure high minus pressure low, is increased to increase the delivered tidal volume." },
  { q: "How is APRV weaned?",
    a: "By the stretch and drop technique. Decrease FiO2 until 40 to 50% while meeting target oxygenation. Stretch and drop to achieve a CPAP of 15 cm H2O, meaning decrease pressure high by 2 cm H2O every 6 hours while keeping FiO2 at 40%, then increase T high by 1 to 2 seconds once pressure high is at 20 cm H2O. Once pressure high is around 15 to 16 cm H2O and T high is 12 to 15 seconds, switch to CPAP of 15 cm H2O with or without pressure support of 5 cm H2O." }
];

window.CH12S_MCQS = [
  { q: "Which pressure reflects alveolar pressure?",
    o: ["Peak pressure", "Plateau pressure", "Driving pressure", "Mean airway pressure"], a: 1,
    why: "Plateau pressure is measured at the end of inspiration when there is no flow, and it reflects alveolar pressure." },
  { q: "Which pressure depends on airway resistance?",
    o: ["Peak pressure", "Plateau pressure", "PEEP", "Driving pressure"], a: 0,
    why: "Peak pressure is the total pressure needed to push a volume of gas into the lung and it depends on airway resistance." },
  { q: "How is driving pressure calculated, and what is the target?",
    o: ["Plateau minus PEEP, below 15 cm H2O", "Peak minus plateau, below 5 cm H2O", "PEEP plus plateau, below 30 cm H2O", "Peak minus PEEP, below 20 cm H2O"], a: 0,
    why: "Driving pressure is plateau pressure minus PEEP, and the table gives below 15 cm H2O." },
  { q: "What tidal volume does the table give?",
    o: ["4 to 8 mL/kg predicted body weight", "6 to 10 mL/kg", "2 mL/kg", "10 to 12 mL/kg"], a: 0,
    why: "Tidal volume is 4 to 8 mL per kg of predicted body weight; dead space is 2 mL per kg." },
  { q: "What is the normal resistance?",
    o: ["Below 5 cm H2O/L/S", "30 to 40 cm H2O/L/S", "50 to 100 cm H2O/L/S", "0.5 to 0.7 cm H2O/L/S"], a: 0,
    why: "Resistance is normal below 5 cm H2O per litre per second; 30 to 40 and 50 to 100 belong to dynamic and static compliance." },
  { q: "What is normal static compliance?",
    o: ["30 to 40 mL/cm H2O", "50 to 100 mL/cm H2O", "Below 5 mL/cm H2O", "200 mL/cm H2O"], a: 1,
    why: "Static compliance is 50 to 100 mL per cm H2O; dynamic compliance is 30 to 40." },
  { q: "What fraction of the volume change is complete after one time constant?",
    o: ["50%", "63%", "86.5%", "95%"], a: 1,
    why: "After one time constant 63% is complete, after two 86.5%, after three 95%." },
  { q: "What is a normal time constant?",
    o: ["0.5 to 0.7 seconds", "0.1 to 0.2 seconds", "1 to 2 seconds", "3 seconds"], a: 0,
    why: "The time constant is resistance times compliance, normal 0.5 to 0.7 seconds." },
  { q: "Which trigger uses an esophageal electrode?",
    o: ["Pressure trigger", "Flow trigger", "Neural trigger", "Time trigger"], a: 2,
    why: "The neural trigger detects movement of the diaphragm with an electrode positioned in the esophagus adjacent to the diaphragm." },
  { q: "What is the default flow cycle preset level?",
    o: ["10%", "25%", "50%", "75%"], a: 1,
    why: "The default is 25%, so the ventilator cycles when flow drops to 25% of peak flow, and flow cycle is only available in pressure support mode." },
  { q: "What happens to inspiratory time and tidal volume as expiratory trigger sensitivity rises?",
    o: ["Both fall", "Both rise", "Inspiratory time rises and tidal volume falls", "Nothing changes"], a: 0,
    why: "Inspiratory time and tidal volume are inversely proportional to expiratory trigger sensitivity, so the higher the sensitivity the lower both." },
  { q: "Which mode cycles on flow?",
    o: ["Volume controlled", "Pressure controlled", "Pressure support", "SIMV volume"], a: 2,
    why: "Pressure support is patient triggered, pressure limited and flow cycled." },
  { q: "In pressure control, what does the physician set?",
    o: ["Tidal volume", "Inspiratory pressure", "Peak pressure", "Plateau pressure"], a: 1,
    why: "In pressure control the inspiratory pressure is set to deliver the target tidal volume, and the tidal volume is monitored." },
  { q: "How is the APRV frequency calculated?",
    o: ["60 divided by T high plus T low", "T high times T low", "60 times T low", "T high minus T low"], a: 0,
    why: "Frequency is 60 divided by the sum of T high and T low." },
  { q: "What is the usual T high in an adult on APRV?",
    o: ["0.2 to 0.8 seconds", "0.8 to 1.5 seconds", "3 to 8 seconds", "12 to 15 seconds"], a: 2,
    why: "T high is 3 to 8 seconds; T low is 0.2 to 0.8 in restrictive and 0.8 to 1.5 in obstructive disease." },
  { q: "How is APRV adjusted to improve oxygenation?",
    o: ["Raise pressure high by 2 cm H2O, increase T high by 0.5 to 1 second, and reduce T low by 0.2 seconds if T high is over 10 seconds", "Reduce pressure high by 2 cm H2O", "Reduce T high by 0.2 seconds", "Increase the frequency"], a: 0,
    why: "Those three moves raise the mean airway pressure; reducing T high and raising the driving pressure are the moves that improve CO2 removal." },
  { q: "In the stretch and drop technique, when do you switch to CPAP?",
    o: ["When pressure high is 15 to 16 cm H2O and T high is 12 to 15 seconds", "As soon as FiO2 is 40%", "When pressure high is 25 cm H2O", "After 24 hours"], a: 0,
    why: "Pressure high falls by 2 cm H2O every 6 hours with FiO2 at 40%, and at 15 to 16 cm H2O with T high 12 to 15 seconds the patient switches to CPAP of 15." }
];

window.CH12S_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 40-year-old woman with severe pneumonia is ventilated in volume control mode. Her settings are tidal volume 400 mL, rate 20, PEEP 8 cm H2O, inspiratory time 1 second and FiO2 0.6.",
    "The monitor shows a peak pressure of 38 cm H2O, a plateau pressure of 24 cm H2O, and an expiratory time of 0.6 seconds.",
    "Her blood pressure is 105/60 mm Hg and her oxygen saturation is 91%."
  ],
  steps: [
    { q: "Step 1. What is her driving pressure, and is it at target?",
      o: [
        {"t": "16 cm H2O, which is above the target of below 15 cm H2O", "ok": true, "why": "Correct. Driving pressure is plateau pressure minus PEEP, 24 minus 8, so 16, and the table gives below 15 cm H2O."},
        {"t": "30 cm H2O, which is at target", "why": "Wrong. That is peak minus PEEP, not the driving pressure."},
        {"t": "8 cm H2O, which is at target", "why": "Wrong. 8 is the PEEP, not the difference."},
        {"t": "16 cm H2O, which is at target", "why": "Wrong. The target is below 15, so 16 is over it."}
      ]},
    { q: "Step 2. Peak pressure is 38 and plateau is 24. What does that 14 cm H2O gap tell you?",
      o: [
        {"t": "It is resistance: a peak to plateau difference above 5 cm H2O means high resistance, so look at the airway, the tube and bronchospasm", "ok": true, "why": "Correct. Peak depends on resistance, plateau reflects alveolar pressure, and a gap above 5 cm H2O means high resistance."},
        {"t": "It is low compliance, so the lung is stiff", "why": "Wrong. A high plateau is the low compliance signal, and her plateau is 24."},
        {"t": "It is autoPEEP", "why": "Wrong. AutoPEEP shows in the expiratory flow not returning to zero, not in this gap."},
        {"t": "It means the tidal volume is too high", "why": "Wrong. The gap speaks to resistance, not to the volume set."}
      ]},
    { q: "Step 3. Her tidal volume is 400 mL. What is the first thing to check about it?",
      o: [
        {"t": "Whether it is within 4 to 8 mL per kg of predicted body weight, and whether the plateau pressure can be kept below 30 cm H2O", "ok": true, "why": "Correct. Volume is targeted at 4 to 8 mL per kg predicted body weight and plateau pressure is kept below 30 cm H2O."},
        {"t": "Whether it matches her actual body weight", "why": "Wrong. The table uses predicted body weight."},
        {"t": "Whether it equals 10 mL per kg for better CO2 clearance", "why": "Wrong. That is above the range and risks lung injury."},
        {"t": "Whether it matches her minute volume", "why": "Wrong. Minute volume is a derived number, not the target."}
      ]},
    { q: "Step 4. Her expiratory time is 0.6 seconds. What does the time constant rule say?",
      o: [
        {"t": "Expiratory time should be at least three time constants, so with a normal time constant of 0.5 to 0.7 seconds this is too short and autoPEEP is possible", "ok": true, "why": "Correct. Three time constants of 0.5 to 0.7 seconds is 1.5 to 2.1 seconds, and 0.6 seconds is well under it."},
        {"t": "One time constant is enough, so 0.6 seconds is fine", "why": "Wrong. One time constant empties only 63% of the volume."},
        {"t": "The time constant applies only to pressure control", "why": "Wrong. It is a property of the lung, not of the mode."},
        {"t": "Expiratory time does not matter if the rate is 20", "why": "Wrong. The rate and the expiratory time together decide whether the lung empties."}
      ]},
    { q: "Step 5. Which mode would you choose if you wanted a guaranteed tidal volume, and which if you wanted a guaranteed pressure?",
      o: [
        {"t": "Volume control for the guaranteed volume, pressure control for the guaranteed pressure", "ok": true, "why": "Correct. Volume control is flow or volume limited with a known tidal volume; pressure control delivers a fixed pressure and the volume varies with compliance and resistance."},
        {"t": "Pressure support for both", "why": "Wrong. Pressure support is a spontaneous mode, patient triggered and flow cycled."},
        {"t": "APRV for the guaranteed volume", "why": "Wrong. APRV delivers tidal volume through brief transitions between two pressure levels."},
        {"t": "SIMV for the guaranteed pressure", "why": "Wrong. SIMV combines controlled or assisted cycles with spontaneous breaths, it does not guarantee a pressure."}
      ]},
    { q: "Step 6. A second patient is in pressure support with a support of 10 cm H2O. The ventilator cycles at 25% of peak flow. What is that mechanism called?",
      o: [
        {"t": "Flow cycling, and it is only available in pressure support mode", "ok": true, "why": "Correct. Flow cycle is available only in pressure support, with a default preset level of 25% of peak flow, adjustable by expiratory trigger sensitivity."},
        {"t": "Time cycling", "why": "Wrong. Time cycling ends inspiration after a preset time."},
        {"t": "A pressure trigger", "why": "Wrong. The trigger starts the breath; this ends it."},
        {"t": "A neural trigger", "why": "Wrong. The neural trigger uses an esophageal electrode to detect diaphragmatic movement."}
      ]},
    { q: "Step 7. The team moves a third patient to APRV with pressure high 28, pressure low 0, T high 5 seconds and T low 0.8 seconds. What is the set frequency, and what would you change first for a rising CO2?",
      o: [
        {"t": "About 10 per minute, since frequency is 60 divided by T high plus T low, and for CO2 you reduce T high by 0.2 seconds and increase the driving pressure", "ok": true, "why": "Correct. 60 divided by 5.8 is about 10, and CO2 removal comes from a shorter T high and a higher driving pressure."},
        {"t": "About 10 per minute, and for CO2 you raise pressure high and lengthen T high", "why": "Wrong. Raising pressure high and lengthening T high improve oxygenation, not CO2 removal."},
        {"t": "About 30 per minute, and for CO2 you lower pressure low", "why": "Wrong. The frequency comes from the two times, and pressure low is already at zero."},
        {"t": "About 60 per minute, and for CO2 you increase FiO2", "why": "Wrong. FiO2 is an oxygenation lever, not a CO2 lever."}
      ]}
  ]
};

/* Additions read from printed page 109 (Table 12-1): the quantities the table defines that
   this chapter did not carry as definitions yet. The sentences are the book's own words. */
window.CH12S_DEFS.push(
  { term: "Volume", page: "p109", text: "Volume is the amount of gas delivered to lung at given pressure" },
  { term: "Tidal volume", page: "p109", text: "Tidal volume is the volume of air inspired or expired in a single breath" },
  { term: "Minute volume", page: "p109", text: "Minute volume is the volume of air inspired or expired in a minute" },
  { term: "Dead space", page: "p109", text: "The portion of tidal volume that does not take part in gas exchange" },
  { term: "Alveolar ventilation", page: "p109", text: "The proportion of tidal volume that reaching perfused alveoli each minute" },
  { term: "Flow", page: "p109", text: "The movement of gas volume per time" },
  { term: "Dynamic compliance", page: "p109", text: "The measurement of the total system compliance in the presence of flow" }
);
window.CH12S_MCQS.push(
  { q: "Which part of the tidal volume takes no part in gas exchange?",
    o: ["Dead space", "Minute volume", "Alveolar ventilation", "Flow"],
    a: 0,
    why: "Dead space is the portion of tidal volume that does not take part in gas exchange." },
  { q: "How is alveolar ventilation calculated from the table?",
    o: ["Respiratory rate times tidal volume minus dead space", "Tidal volume times respiratory rate", "Flow times time", "PIP minus plateau pressure"],
    a: 0,
    why: "Alveolar ventilation is the proportion of tidal volume reaching perfused alveoli each minute, calculated as respiratory rate times tidal volume minus dead space." }
);
