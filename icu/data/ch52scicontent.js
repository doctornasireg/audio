/* Chapter 52 - Acute spinal cord injury. Built from the chapter's pages 456 to 458. Globals are prefixed CH52SCI. */

window.CH52SCI_DEFS = [
  { term: "The initial management", page: "p456",
    text: "The initial management of patients with spinal cord injuries includes the ABCDE approach." },
  { term: "Airway in the emergency setting", page: "p456",
    text: "In an emergency condition, rapid sequence induction is guided by a videolaryngoscope, and succinylcholine can be used as early as within the first 48 hours after trauma." },
  { term: "Airway outside the emergency", page: "p456",
    text: "In a non-emergency condition, use a fiberoptic scope in a patient with a suspected difficult intubation, with a mouth opening under 2.5 cm." },
  { term: "The neurological assessment", page: "p456",
    text: "The American Spinal Injury Association standard for neurological functional classification is the recommended preferred tool." },
  { term: "The motor score", page: "p456",
    text: "A motor score with a total of 100 points, from 10 key muscles, which are C5 to T1 and L2 to S1." },
  { term: "The sensory score", page: "p456",
    text: "A sensory score with a total of 112 points, from 28 key sensory points, which are 28 dermatomes." },
  { term: "The NEXUS criteria", page: "p456",
    text: "Imaging is not necessary if the age is under 60 years and all five of the following criteria are fulfilled: absence of tenderness in the posterior midline, absence of a neurological deficit, a normal level of alertness with a Glasgow Coma Score of 15, no evidence of intoxication with drugs or alcohol, and no distracting injury or pain." },
  { term: "Imaging of the cervical spine", page: "p456",
    text: "High-quality computed tomography imaging of the cervical spine is recommended. If high-quality CT imaging is not available, a 3-view cervical spine series is recommended, which is anteroposterior, lateral, and odontoid views. And magnetic resonance imaging should be obtained, when feasible, in the first 48 hours after the trauma." },
  { term: "The hemodynamic target", page: "p457",
    text: "Hypotension, defined as a systolic pressure under 90 mmHg, should be treated, and blood pressure augmentation is to maintain a mean arterial pressure above 85 to 90 mmHg for the first 7 days, which is the MAP push, if possible, with earlier cessation of blood pressure augmentation if no neurological improvement is seen after the first 72 hours, or if there is evidence of complete cord transection." },
  { term: "The hemodynamic tools", page: "p457",
    text: "Volume resuscitation of 1 to 2 litres, a vasopressor which is dopamine or norepinephrine, atropine 0.5 to 1.0 mg for symptomatic bradycardia, and avoidance of phenylephrine in injuries above T6, since the body may not be able to appropriately mount a sympathetic response to bradycardia." },
  { term: "The respiratory problem", page: "p457",
    text: "Pulmonary complications following spinal cord injury are common, owing to diaphragm innervation from C3 to C5." },
  { term: "The weaning bundle", page: "p457",
    text: "An abdominal contention belt during periods of spontaneous breathing, active physiotherapy with mechanical-assisted insufflation, and aerosol therapy combining a beta-2 agonist and an anticholinergic." },
  { term: "Tracheostomy", page: "p457",
    text: "In patients with a high cervical spine injury from C2 to C5, and in patients with a lower cervical spine injury from C6 to C7 after one or more tracheal extubation failures." },
  { term: "Vaccination", page: "p457",
    text: "Vaccination against influenza and pneumococcus for all patients with respiratory impairment due to spinal cord injury is recommended." },
  { term: "The gastrointestinal consequences", page: "p457",
    text: "In high cervical injury there is impairment in esophageal sphincter control, which may increase rates of gastroesophageal reflux disease and lead to delayed gastric emptying with high post-feed residuals. The incidence of gallbladder disease also increases for patients with spinal cord injury above the T10 level, as a result of impaired gastric mobility. And in both upper and lower cord injuries, colonic stasis precipitates ileus, and there is loss of voluntary control of the external anal sphincter in complete injuries." },
  { term: "Bowel management", page: "p457",
    text: "Dietary fluid and fiber intake to increase the water content of the stool to decrease gastric transit time, and in complete cord injury contact irritants such as rectal stimulation, suppositories, and enemas to maintain bowel regularity." },
  { term: "Stress ulcer prophylaxis", page: "p457",
    text: "A proton pump inhibitor 20 mg intravenously every 12 hours." },
  { term: "Prevention of venous thromboembolism", page: "p458",
    text: "Low molecular weight heparin within 72 hours of injury should be initiated, along with intermittent pneumatic compression devices. The duration of prophylaxis should be at least 8 weeks, and the routine use of inferior vena cava filters is not recommended." },
  { term: "The urogenital complications", page: "p458",
    text: "An increased incidence of urine retention, hydronephrosis, renal stones, and post-renal failure. A urinary catheter should be placed in the early course of injury to track fluid balance; the catheter can be removed after the initial acute stage and replaced by scheduled intermittent catheterization; and a patient who retains some sensation is subjected to a void trial." },
  { term: "Methylprednisolone", page: "p458",
    text: "The administration of methylprednisolone is highly debated. To date, three trials have evaluated the outcomes of the use of corticosteroids in patients with spinal cord injury, and the lack of level one evidence-based evidence makes the routine use of steroids highly controversial." },
  { term: "Pain management", page: "p458",
    text: "Multimodal analgesia including ketamine and an opioid during surgical intervention to prevent prolonged pain, and control of neuropathic pain with an oral gabapentinoid and a tricyclic antidepressant for 6 months." }
];

window.CH52SCI_RECALL = [
  { q: "How is the airway secured in a spinal cord injury, in and out of the emergency?",
    a: "In the emergency, rapid sequence induction guided by a videolaryngoscope, with succinylcholine usable as early as within the first 48 hours after trauma. Outside the emergency, a fiberoptic scope in a suspected difficult intubation, with a mouth opening under 2.5 cm." },
  { q: "Walk the ASIA scores.",
    a: "A motor score totalling 100 points from 10 key muscles, C5 to T1 and L2 to S1, and a sensory score totalling 112 points from 28 key sensory points, which are 28 dermatomes." },
  { q: "Give the NEXUS criteria.",
    a: "Imaging is unnecessary if the age is under 60 and all five hold: no posterior midline tenderness, no neurological deficit, a normal level of alertness with a Glasgow Coma Score of 15, no evidence of intoxication, and no distracting injury or pain." },
  { q: "What imaging does the chapter ask for?",
    a: "A high-quality CT of the cervical spine; a 3-view series of anteroposterior, lateral and odontoid views if that CT is not available; and MRI, when feasible, within the first 48 hours after the trauma." },
  { q: "Walk the hemodynamic target and its limits.",
    a: "Treat a systolic under 90 mmHg, and maintain a mean arterial pressure above 85 to 90 mmHg for the first 7 days, which is the MAP push. Stop earlier if there is no neurological improvement after the first 72 hours, or if there is evidence of complete cord transection." },
  { q: "Which vasoactive drugs, and which one is avoided above T6?",
    a: "Volume of 1 to 2 litres, dopamine or norepinephrine as the vasopressor, and atropine 0.5 to 1.0 mg for symptomatic bradycardia. Phenylephrine is avoided in injuries above T6, because the body may not mount a sympathetic response to bradycardia." },
  { q: "Give the respiratory weaning bundle and the tracheostomy rule.",
    a: "An abdominal contention belt during spontaneous breathing, active physiotherapy with mechanical-assisted insufflation, and aerosol therapy with a beta-2 agonist and an anticholinergic; influenza and pneumococcal vaccination for all with respiratory impairment. Tracheostomy in C2 to C5 injuries, and in C6 to C7 injuries after one or more failed extubations." },
  { q: "What happens to the gut, and how is it managed?",
    a: "High cervical injury impairs esophageal sphincter control, so reflux and delayed gastric emptying with high residuals; gallbladder disease increases above T10; colonic stasis precipitates ileus and complete injuries lose voluntary anal sphincter control. Management is fluid and fiber to increase stool water, and in complete injury rectal stimulation, suppositories and enemas, with a proton pump inhibitor 20 mg intravenously every 12 hours for stress ulcer prophylaxis." },
  { q: "Walk the venous thromboembolism and urogenital rules.",
    a: "Low molecular weight heparin within 72 hours with intermittent pneumatic compression, for at least 8 weeks, and no routine inferior vena cava filters. Urogenital: retention, hydronephrosis, stones and post-renal failure, so a catheter early to track balance, then removal after the acute stage with scheduled intermittent catheterization, and a void trial if sensation is retained." },
  { q: "What does the chapter say about steroids and about pain?",
    a: "Methylprednisolone is highly debated: three trials have looked at corticosteroids, and the lack of level one evidence makes routine use highly controversial. Pain: multimodal analgesia with ketamine and an opioid during surgery to prevent prolonged pain, and neuropathic pain treated with an oral gabapentinoid and a tricyclic antidepressant for 6 months." }
];

window.CH52SCI_MCQS = [
  { q: "The initial management of a spinal cord injury follows:", o: ["The ABCDE approach", "A neurosurgical review first", "Immediate MRI before anything else", "Steroids before assessment"], a: 0, why: "That is the printed first line of the chapter." },
  { q: "Succinylcholine after trauma can be used as early as within:", o: ["The first 48 hours", "The first 12 hours", "The first 7 days", "It is never used"], a: 0, why: "With rapid sequence induction guided by a videolaryngoscope." },
  { q: "A fiberoptic scope is used outside the emergency when the mouth opening is under:", o: ["2.5 cm", "4 cm", "3 cm", "1 cm"], a: 0, why: "That is the printed threshold for a suspected difficult intubation." },
  { q: "The recommended classification tool is:", o: ["The American Spinal Injury Association standard", "The Glasgow Coma Score alone", "The Frankel scale", "The NEXUS criteria"], a: 0, why: "NEXUS is for imaging decisions, not classification." },
  { q: "The ASIA motor score totals:", o: ["100 points from 10 key muscles", "112 points from 28 points", "50 points from 5 muscles", "60 points from 6 muscles"], a: 0, why: "C5 to T1 and L2 to S1." },
  { q: "The ASIA sensory score totals:", o: ["112 points from 28 dermatomes", "100 points from 10 muscles", "56 points from 14 points", "200 points from 50 points"], a: 0, why: "That is the printed total." },
  { q: "NEXUS applies only when the age is:", o: ["Under 60 years", "Under 40 years", "Any age", "Over 60 years"], a: 0, why: "And all five criteria must hold." },
  { q: "Which is not a NEXUS criterion?", o: ["A fracture seen on a previous film", "No posterior midline tenderness", "No neurological deficit", "No intoxication"], a: 0, why: "The five are tenderness, deficit, alertness, intoxication and distracting injury." },
  { q: "The recommended first imaging of the cervical spine is:", o: ["A high-quality CT", "A plain lateral film alone", "An MRI", "A flexion extension series"], a: 0, why: "A 3-view series is the fallback when CT is unavailable." },
  { q: "MRI, when feasible, is obtained within:", o: ["The first 48 hours after trauma", "The first week", "24 hours only", "After 2 weeks"], a: 0, why: "That is the printed timing." },
  { q: "Hypotension in spinal cord injury is a systolic under:", o: ["90 mmHg", "100 mmHg", "80 mmHg", "110 mmHg"], a: 0, why: "And it should be treated." },
  { q: "The MAP push targets a mean arterial pressure above:", o: ["85 to 90 mmHg for the first 7 days", "65 mmHg", "100 mmHg for 24 hours", "70 mmHg for 3 days"], a: 0, why: "With earlier cessation if there is no improvement after 72 hours or a complete transection." },
  { q: "Phenylephrine is avoided in injuries above:", o: ["T6", "T4", "C5", "L1"], a: 0, why: "Because the body may not mount a sympathetic response to bradycardia." },
  { q: "Atropine for symptomatic bradycardia is given at:", o: ["0.5 to 1.0 mg", "0.1 mg", "3 mg", "2 mg"], a: 0, why: "That is the printed dose." },
  { q: "Pulmonary complications are common because the diaphragm is innervated from:", o: ["C3 to C5", "C1 to C2", "T1 to T4", "C6 to C8"], a: 0, why: "That is the printed level." },
  { q: "The weaning bundle includes all except:", o: ["A high dose steroid", "An abdominal contention belt", "Mechanical-assisted insufflation physiotherapy", "Aerosol beta-2 agonist and anticholinergic"], a: 0, why: "Steroids are the controversial item elsewhere in the chapter." },
  { q: "Tracheostomy is considered in high cervical injury from:", o: ["C2 to C5", "C5 to C7", "T1 to T4", "C7 to T1"], a: 0, why: "C6 to C7 after one or more failed extubations." },
  { q: "Gallbladder disease increases in injuries above:", o: ["T10", "T6", "C5", "L2"], a: 0, why: "As a result of impaired gastric mobility." },
  { q: "Stress ulcer prophylaxis is:", o: ["A proton pump inhibitor 20 mg intravenously every 12 hours", "An H2 blocker twice daily", "Sucralfate four times a day", "No prophylaxis"], a: 0, why: "That is the printed regimen." },
  { q: "Low molecular weight heparin is started within:", o: ["72 hours of injury", "12 hours", "7 days", "24 hours"], a: 0, why: "With intermittent pneumatic compression." },
  { q: "The duration of venous thromboembolism prophylaxis is at least:", o: ["8 weeks", "2 weeks", "6 months", "4 weeks"], a: 0, why: "And routine inferior vena cava filters are not recommended." },
  { q: "Routine inferior vena cava filters are:", o: ["Not recommended", "Recommended for all", "Recommended above T6", "Recommended for 8 weeks"], a: 0, why: "That is the printed sentence." },
  { q: "The urinary catheter after the acute stage is replaced by:", o: ["Scheduled intermittent catheterization", "A suprapubic catheter in all", "No drainage at all", "A condom catheter only"], a: 0, why: "And a patient with retained sensation gets a void trial." },
  { q: "Methylprednisolone in spinal cord injury is:", o: ["Highly debated, with no level one evidence for routine use", "Standard of care", "Recommended for 24 hours in all", "Recommended only above C5"], a: 0, why: "Three trials have looked at corticosteroids." },
  { q: "Neuropathic pain is treated with an oral gabapentinoid and a tricyclic antidepressant for:", o: ["6 months", "2 weeks", "3 days", "2 years"], a: 0, why: "That is the printed duration." }
];

window.CH52SCI_CASE = {
  title: "The patient-decision case",
  stem: [
    "A 34 year old man is admitted after a diving accident. He is alert, with a Glasgow Coma Score of 15, has no alcohol or drugs on board, and has no other injury. He has no posterior midline tenderness, but he cannot move either leg and has no sensation below the umbilicus. His blood pressure is 84/50 mmHg, his pulse is 46, and his saturation is 94% on room air. His mouth opens 4 cm."
  ],
  steps: [
    { q: "Step 1. Does he need cervical spine imaging, and why?",
      o: [
        {"t": "Yes, because he has a neurological deficit, so the NEXUS criteria are not all fulfilled", "ok": true, "why": "Correct. NEXUS needs all five, and the deficit rules it out."},
        {"t": "No, because he is alert and has no midline tenderness", "why": "Wrong. All five criteria must hold, and one is missing."},
        {"t": "No, because he is under 60", "why": "Wrong. Age is only the first condition."},
        {"t": "Only if he develops fever", "why": "Wrong. Nothing in the chapter ties imaging to fever."}
      ]},
    { q: "Step 2. Which imaging do you request first?",
      o: [
        {"t": "A high-quality CT of the cervical spine, with MRI within 48 hours when feasible", "ok": true, "why": "Correct. The 3-view series is only the fallback when CT is unavailable."},
        {"t": "A plain lateral film alone", "why": "Wrong. A single view is not the recommendation."},
        {"t": "MRI first, and CT only if the MRI is normal", "why": "Wrong. CT is the first recommendation, and MRI follows within 48 hours."},
        {"t": "A flexion extension series", "why": "Wrong. It is not in the chapter."}
      ]},
    { q: "Step 3. His blood pressure is 84/50 with a pulse of 46. What do you do?",
      o: [
        {"t": "Volume of 1 to 2 litres, then norepinephrine or dopamine to keep the mean arterial pressure above 85 to 90 for the first 7 days, and atropine 0.5 to 1.0 mg for the symptomatic bradycardia", "ok": true, "why": "Correct. That is the MAP push with its tools."},
        {"t": "Phenylephrine, because it avoids tachycardia", "why": "Wrong. Phenylephrine is avoided above T6, and his injury is cervical."},
        {"t": "Atropine only, and no pressure support", "why": "Wrong. The pressure itself is the target, not only the rate."},
        {"t": "A fluid restriction to protect the cord", "why": "Wrong. Volume resuscitation is the first tool."}
      ]},
    { q: "Step 4. The MAP push has run 72 hours with no neurological improvement. What next?",
      o: [
        {"t": "Consider ceasing the augmentation, because no improvement after the first 72 hours is one of the printed reasons for earlier cessation", "ok": true, "why": "Correct. The other is evidence of complete cord transection."},
        {"t": "Continue for the full 7 days regardless", "why": "Wrong. The 7 days is the target when it is helping."},
        {"t": "Add methylprednisolone routinely", "why": "Wrong. Routine steroids are highly controversial, with no level one evidence."},
        {"t": "Stop all prophylaxis for venous thromboembolism", "why": "Wrong. Prophylaxis runs at least 8 weeks."}
      ]},
    { q: "Step 5. Which supportive measures belong on day 1?",
      o: [
        {"t": "Low molecular weight heparin within 72 hours with pneumatic compression, a urinary catheter to track balance, a proton pump inhibitor 20 mg every 12 hours, and the weaning bundle with vaccination", "ok": true, "why": "Correct. Those are the printed supportive rules, and prophylaxis runs at least 8 weeks."},
        {"t": "An inferior vena cava filter routinely", "why": "Wrong. Routine filters are not recommended."},
        {"t": "No urinary catheter, to avoid infection", "why": "Wrong. A catheter is placed early to track fluid balance."},
        {"t": "Immunisation after discharge only", "why": "Wrong. Influenza and pneumococcal vaccination are recommended for all with respiratory impairment."}
      ]}
  ]
};
