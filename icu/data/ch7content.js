/* Chapter 7 - Abdominal infection, book chapter 29, pages 249 to 250. Everything here is printed in the
   book; nothing is merged from an older edition, so nothing in this chapter carries a star.
   Definitions are the book's own sentences, word for word, with the page they come from. The
   classification and the microbiology of the three types of peritonitis come from Figure 29-1, read
   from the printed page. */

window.CH7_DEFS = [
  { term: "Intra-abdominal infection (IAI)", page: "p249",
    text: "Intra-abdominal infection (IAI) is an infection of intraperitoneal organ(s) with a wide spectrum of clinical entities, involving clinical condition, extent of anatomic derangement, involved micro-organisms, risk factors, and management" },
  { term: "Community-acquired IAI", page: "p249",
    text: "Community-acquired IAI are acquired in community" },
  { term: "Healthcare associated IAI", page: "p249",
    text: "Healthcare associated IAIs develop in hospitalized patients or residents of long-term care facilities" },
  { term: "Uncomplicated IAI", page: "p249",
    text: "the infectious process only involves a single organ and does not proceed to peritoneum" },
  { term: "Complicated IAI", page: "p249",
    text: "the infectious process extends beyond the organ and causes either localized peritonitis or diffuse peritonitis" },
  { term: "Primary peritonitis", page: "p249",
    text: "Primary peritonitis is a diffuse bacterial infection without loss of integrity of the gastrointestinal tract in absence of an identifiable source of infection during surgical exploration" },
  { term: "Secondary peritonitis", page: "p249",
    text: "Secondary peritonitis, the most common form of peritonitis, is an acute peritoneal infection resulting from loss of integrity of the gastrointestinal tract or from infected viscera" },
  { term: "Tertiary peritonitis", page: "p249",
    text: "Tertiary peritonitis is a recurrent infection of the peritoneal cavity that follows either primary or secondary peritonitis" }
];

window.CH7_RECALL = [
  { q: "What is an intra-abdominal infection, and what does its wide spectrum involve?", a: "An infection of the intraperitoneal organ or organs, with a wide spectrum of clinical entities involving the clinical condition, the extent of anatomic derangement, the involved micro-organisms, the risk factors, and the management." },
  { q: "How is IAI classified by healthcare setting?", a: "Community-acquired IAI are acquired in the community, and healthcare associated IAIs develop in hospitalized patients or residents of long-term care facilities." },
  { q: "What separates an uncomplicated from a complicated IAI?", a: "In an uncomplicated IAI the infectious process only involves a single organ and does not proceed to the peritoneum. In a complicated IAI it extends beyond the organ and causes either localized peritonitis or diffuse peritonitis." },
  { q: "Which three types of peritonitis does the chapter classify?", a: "Primary, secondary and tertiary peritonitis." },
  { q: "What is primary peritonitis, and how does Figure 29-1 describe it?", a: "A diffuse bacterial infection without loss of integrity of the gastrointestinal tract, in the absence of an identifiable source of infection during surgical exploration. The figure describes it as an infection that does not arise from GIT spillage, such as spontaneous bacterial peritonitis." },
  { q: "What is secondary peritonitis, and how common is it?", a: "It is the most common form of peritonitis: an acute peritoneal infection resulting from loss of integrity of the gastrointestinal tract or from infected viscera. The figure adds that it is caused by perforation of a hollow viscus or a surgical anastomotic leak." },
  { q: "What is tertiary peritonitis?", a: "A recurrent infection of the peritoneal cavity that follows either primary or secondary peritonitis. The figure describes it as a persistent or recurrent infection after source control." },
  { q: "Which organisms does Figure 29-1 list for primary peritonitis?", a: "E coli, Enterococcus, Streptococcus and Klebsiella." },
  { q: "Which organisms does Figure 29-1 list for secondary peritonitis?", a: "E coli, Bacteroides fragilis, Clostridium spp, other anaerobes and Klebsiella spp." },
  { q: "Which organisms does Figure 29-1 list for tertiary peritonitis?", a: "Pseudomonas spp, Enterobacter, Acinetobacter, Klebsiella spp, Enterococcus, Staph aureus and Candida spp." },
  { q: "Which factors put the patient at risk of mortality or treatment failure?", a: "Age above 70 years; a medical comorbidity such as renal or liver disease, malignancy or chronic malnutrition; an immunocompromising condition such as poorly controlled diabetes, chronic high-dose corticosteroid use, other immunosuppressive agents, neutropenia, advanced HIV infection or B or T leukocyte deficiency; delay in initial intervention, meaning source control, beyond 24 hours; inability to achieve adequate debridement or drainage control; and an APACHE II score above 15. The figure adds poor source control and sepsis." },
  { q: "Which factors put the patient at risk of multidrug resistant bacteria?", a: "A healthcare-acquired infection, travel to an area with higher rates of antibiotic-resistant organisms within the few weeks before the infection started, and known colonization with antibiotic-resistant organisms." }
];

window.CH7_MCQS = [
  { q: "A patient has a collection confined to a single intraperitoneal organ, with the peritoneum not involved. How is this IAI classified?",
    o: ["Uncomplicated IAI", "Complicated IAI", "Primary peritonitis", "Tertiary peritonitis"], a: 0,
    why: "In an uncomplicated IAI the infectious process only involves a single organ and does not proceed to the peritoneum. A complicated IAI extends beyond the organ and causes localized or diffuse peritonitis." },
  { q: "Which statement describes complicated IAI?",
    o: ["The infection extends beyond the organ and causes localized or diffuse peritonitis", "The infection involves a single organ only", "The infection is always healthcare associated", "The infection follows a previous episode of peritonitis"], a: 0,
    why: "Complicated IAI is defined by extension beyond the organ with either localized or diffuse peritonitis." },
  { q: "Which form of peritonitis is the most common?",
    o: ["Secondary peritonitis", "Primary peritonitis", "Tertiary peritonitis", "All three are equally common"], a: 0,
    why: "Secondary peritonitis is the most common form: an acute peritoneal infection resulting from loss of integrity of the gastrointestinal tract or from infected viscera." },
  { q: "What defines primary peritonitis?",
    o: ["A diffuse bacterial infection without loss of integrity of the gastrointestinal tract, with no identifiable source at surgical exploration", "An infection caused by perforation of a hollow viscus", "A persistent infection after source control", "An infection confined to one solid organ"], a: 0,
    why: "Primary peritonitis is a diffuse bacterial infection without loss of integrity of the gastrointestinal tract, in the absence of an identifiable source of infection during surgical exploration, such as spontaneous bacterial peritonitis." },
  { q: "A patient has a recurrent peritoneal infection after source control of an earlier episode. What is this called?",
    o: ["Tertiary peritonitis", "Primary peritonitis", "Secondary peritonitis", "Uncomplicated IAI"], a: 0,
    why: "Tertiary peritonitis is a recurrent infection of the peritoneal cavity that follows either primary or secondary peritonitis, and Figure 29-1 describes it as persistent or recurrent infection after source control." },
  { q: "Which organisms does Figure 29-1 list for secondary peritonitis?",
    o: ["E coli, Bacteroides fragilis, Clostridium spp, other anaerobes and Klebsiella spp", "Pseudomonas spp, Acinetobacter and Candida spp only", "E coli, Enterococcus, Streptococcus and Klebsiella only", "Staph aureus and Candida spp only"], a: 0,
    why: "The secondary peritonitis box lists E coli, Bacteroides fragilis, Clostridium spp, other anaerobes and Klebsiella spp." },
  { q: "Which organisms does Figure 29-1 list for tertiary peritonitis?",
    o: ["Pseudomonas spp, Enterobacter, Acinetobacter, Klebsiella spp, Enterococcus, Staph aureus and Candida spp", "E coli and Bacteroides fragilis only", "Streptococcus and Klebsiella only", "Clostridium spp and other anaerobes only"], a: 0,
    why: "The tertiary peritonitis box lists Pseudomonas spp, Enterobacter, Acinetobacter, Klebsiella spp, Enterococcus, Staph aureus and Candida spp." },
  { q: "Which of these is a listed risk factor for mortality or treatment failure?",
    o: ["Delay in initial intervention, meaning source control, beyond 24 hours", "A temperature of 38 C at presentation", "A single positive blood culture", "A white cell count of 12,000/mm3"], a: 0,
    why: "The listed risks are age above 70, medical comorbidity, an immunocompromising condition, delay in initial intervention beyond 24 hours, inability to achieve adequate debridement or drainage control, and an APACHE II score above 15." },
  { q: "Which factor raises the risk of multidrug resistant bacteria?",
    o: ["Known colonization with antibiotic-resistant organisms", "An APACHE II score above 15", "Chronic malnutrition", "Age above 70 years"], a: 0,
    why: "The risk of MDR rises with a healthcare-acquired infection, travel to an area with higher rates of resistant organisms in the few weeks before onset, and known colonization with resistant organisms. APACHE above 15, malnutrition and age above 70 are mortality risks." },
  { q: "Which patient has a healthcare associated IAI?",
    o: ["A patient who develops the infection while hospitalized", "A patient who develops the infection at home with no hospital contact", "A patient with a single organ infection only", "A patient with spontaneous bacterial peritonitis"], a: 0,
    why: "Healthcare associated IAIs develop in hospitalized patients or residents of long-term care facilities, while community-acquired IAI are acquired in the community." }
];
