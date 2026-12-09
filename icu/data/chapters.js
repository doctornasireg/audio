/* ACU for Study — chapter structure, taken from the book's own contents.
   54 chapters in 13 sections. Every written word here is English.
   Each chapter page carries the voice explanation, recall questions, definitions and MCQs.
   parts.* are null / empty until that chapter's material is built. */
window.SECTIONS = [
  { n: 1, title: "Infections", chapters: [
    { num: 1, title: "Admission and discharge protocol" },
    { num: 2, title: "Nosocomial infection" },
    { num: 3, title: "Community Acquired Pneumonia" },
    { num: 4, title: "Aspiration pneumonia" },
    { num: 5, title: "Hospital acquired and ventilator associated pneumonia" },
    { num: 6, title: "Catheter Related Blood Stream Infection" },
    { num: 7, title: "Abdominal infection" },
    { num: 8, title: "MDR-GNB" },
    { num: 9, title: "Invasive Candidiasis" },
    { num: 10, title: "Specific Types of Infections" }
  ]},
  { n: 2, title: "Shock and fluids", chapters: [
    { num: 11, title: "Fluid responsiveness" },
    { num: 12, title: "Sepsis Management Protocol" },
    { num: 13, title: "Shock" },
    { num: 14, title: "Resuscitation in traumatic haemorrhagic shock" },
    { num: 15, title: "Cardiogenic shock" },
    { num: 16, title: "Anaphylactic shock" },
    { num: 33, title: "Fluid therapy and electrolyte replacement protocol" }
  ]},
  { n: 3, title: "Respiratory", chapters: [
    { num: 17, title: "Respiratory critical care" }
  ]},
  { n: 4, title: "GI, liver and nutrition", chapters: [
    { num: 18, title: "Stress Ulcer Prophylaxis" },
    { num: 19, title: "Acute kidney injury" },
    { num: 20, title: "Acute and acute on chronic liver decompensation" },
    { num: 21, title: "Gastro-intestinal hemorrhage" },
    { num: 22, title: "Perioperative management of patient with diabetes" },
    { num: 23, title: "Acute pancreatitis" },
    { num: 24, title: "Intra-abdominal hypertension" },
    { num: 25, title: "Nutrition protocol" }
  ]},
  { n: 5, title: "VTE", chapters: [
    { num: 26, title: "Prophylaxis of VTE" },
    { num: 27, title: "Treatment of DVT" },
    { num: 28, title: "Acute pulmonary embolism" }
  ]},
  { n: 6, title: "Haematology and electrolytes", chapters: [
    { num: 29, title: "Acid-base disturbance" },
    { num: 30, title: "Anemia" },
    { num: 31, title: "Thrombocytopenia" },
    { num: 32, title: "DIC protocol" },
    { num: 34, title: "Hyponatremia" }
  ]},
  { n: 7, title: "Burns and trauma", chapters: [
    { num: 35, title: "Critical Care of Burn Patient" },
    { num: 36, title: "Traumatic brain injury" },
    { num: 37, title: "Acute spinal cord injury" }
  ]},
  { n: 8, title: "Neuro", chapters: [
    { num: 38, title: "Acute ischemic stroke" },
    { num: 39, title: "Transient ischemic attack" },
    { num: 40, title: "Intracerebral hemorrhage" },
    { num: 41, title: "Paroxysmal Sympathetic Activity" },
    { num: 42, title: "Status epilepticus" },
    { num: 43, title: "Diabetes insipidus" }
  ]},
  { n: 9, title: "Cardiac and resuscitation", chapters: [
    { num: 44, title: "Cardiopulmonary resuscitation" },
    { num: 45, title: "Post-ROSC" },
    { num: 46, title: "Dysrhythmias" },
    { num: 47, title: "Atrial fibrillation" },
    { num: 48, title: "Acute Myocardial Injury and Acute Myocardial Ischemia" }
  ]},
  { n: 10, title: "Pain, agitation and delirium", chapters: [
    { num: 49, title: "Pain, agitation and delirium" }
  ]},
  { n: 11, title: "Special populations", chapters: [
    { num: 50, title: "Obstetrics critical care" },
    { num: 51, title: "Pediatric critical care" }
  ]},
  { n: 12, title: "Ultrasound", chapters: [
    { num: 52, title: "Critical Care Ultrasound" },
    { num: 53, title: "Point of care ultrasound protocols (POCUS)" }
  ]},
  { n: 13, title: "Pharmacotherapy", chapters: [
    { num: 54, title: "Pharmacotherapy" }
  ]}
];

/* Chapter content. Keys are chapter numbers. A chapter that is not listed here
   exists in the list above and opens to its four empty parts.
   video: { src, poster, minutes, title }   recall: [question, ...]
   definitions: [{ term, text }]            mcqs: [{ q, options:[...], answer:index, why }] */
window.CONTENT = {
  /* Chapter 3 (Community Acquired Pneumonia, book chapter 25): voice 9:15, media/ch03.mp3.
     Chapter 4 (Aspiration pneumonia, book chapter 27): voice 3:31, media/ch04.mp3.
     Chapter 5 (Hospital acquired and ventilator associated pneumonia, book chapter 26): voice 5:48, media/ch05.mp3.
     No transcripts anywhere: the chapter page is a menu of Voice, Recall questions, Definitions, MCQs, Patient case.
     merged.* lists the old-book pages a part carries, and puts the star on that part. */
  8: { status: "built", defs: "CH8S_DEFS", recall: "CH8S_RECALL", mcqs: "CH8S_MCQS", case: "CH8S_CASE",
       merged: { recall: [94, 95, 96, 97], mcqs: [94, 95, 96, 97] } },
  1: { status: "built", defs: "CH1S_DEFS", recall: "CH1S_RECALL", mcqs: "CH1S_MCQS", case: "CH1S_CASE",
       merged: { recall: [13, 14, 15, 16], mcqs: [13, 14, 15, 16] } },
  5: { status: "built", voice: "media/ch11.mp3", dur: "9:11", defs: "CH5S_DEFS", recall: "CH5S_RECALL", mcqs: "CH5S_MCQS", case: "CH5S_CASE",
       merged: { recall: [74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84], mcqs: [74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84] } },
  4: { status: "built", defs: "CH4S_DEFS", recall: "CH4S_RECALL", mcqs: "CH4S_MCQS", case: "CH4S_CASE",
       merged: { recall: [66, 67, 68, 69, 70, 71], mcqs: [66, 67, 68, 69, 70, 71] } },
  7: { status: "built", defs: "CH7S_DEFS", recall: "CH7S_RECALL", mcqs: "CH7S_MCQS", case: "CH7S_CASE",
       merged: { recall: [100, 101, 102], mcqs: [100, 101, 102] } },
  9: { status: "built", defs: "CH9_DEFS", recall: "CH9_RECALL", mcqs: "CH9_MCQS", case: "CH9_CASE",
       merged: { recall: [106, 107], mcqs: [106, 107] } },
  3: { status: "built", defs: "CH3S_DEFS", recall: "CH3S_RECALL", mcqs: "CH3S_MCQS", case: "CH3S_CASE",
       merged: { recall: [86, 87, 88, 89, 90, 91, 92], mcqs: [86, 87, 88, 89, 90, 91, 92] } },
  24: { status: "built", defs: "CH24_DEFS", recall: "CH24_RECALL", mcqs: "CH24_MCQS", case: "CH24_CASE",
       merged: { defs: [44], recall: [44, 45, 46, 47, 48], mcqs: [44, 45, 46, 47, 48] } },
  25: { status: "built", voice: "media/ch03.mp3", dur: "9:00", defs: "CH3_DEFS", recall: "CH3_RECALL", mcqs: "CH3_MCQS", case: "CH3_CASE",
       merged: { voice: [16, 17], recall: [16], mcqs: [16], case: [16] } },
  27: { status: "built", voice: "media/ch04.mp3", dur: "3:44", defs: "CH4_DEFS", recall: "CH4_RECALL", mcqs: "CH4_MCQS", case: "CH4_CASE",
       merged: { voice: [20, 21], recall: [20], mcqs: [20, 21], case: [20, 21] } },
  26: { status: "built", voice: "media/ch05.mp3", dur: "7:03", defs: "CH5_DEFS", recall: "CH5_RECALL", mcqs: "CH5_MCQS", case: "CH5_CASE" },
  28: { status: "built", voice: "media/ch06.mp3", dur: "7:26", defs: "CH6_DEFS", recall: "CH6_RECALL", mcqs: "CH6_MCQS", case: "CH6_CASE" },
  29: { status: "built", voice: "media/ch07.mp3", dur: "6:01", defs: "CH7_DEFS", recall: "CH7_RECALL", mcqs: "CH7_MCQS", case: "CH7_CASE",
       merged: { recall: [39, 41], mcqs: [39, 40, 41], case: [39, 40] } },
  30: { status: "built", defs: "CH8_DEFS", recall: "CH8_RECALL", mcqs: "CH8_MCQS" },
  31: { status: "built", voice: "media/ch08.mp3", dur: "10:31", defs: "CH31_DEFS", recall: "CH31_RECALL", mcqs: "CH31_MCQS", case: "CH31_CASE",
       merged: { recall: [56, 57, 58], mcqs: [56, 57, 58], case: [56] } },
  32: { status: "built", defs: "CH32_DEFS", recall: "CH32_RECALL", mcqs: "CH32_MCQS", case: "CH32_CASE" },
  33: { status: "built", voice: "media/ch09.mp3", dur: "12:27", defs: "CH33_DEFS", recall: "CH33_RECALL", mcqs: "CH33_MCQS", case: "CH33_CASE",
       merged: { recall: [60, 61, 62, 63], mcqs: [61, 62, 63] } },
  34: { status: "built", voice: "media/ch10.mp3", dur: "11:27", defs: "CH34_DEFS", recall: "CH34_RECALL", mcqs: "CH34_MCQS", case: "CH34_CASE" },
  2: { status: "built", defs: "CH2S_DEFS", recall: "CH2S_RECALL", mcqs: "CH2S_MCQS", case: "CH2S_CASE",
       merged: { recall: [21, 22, 23], mcqs: [21, 22, 23] } },
  6: { status: "built", voice: "media/ch06b.mp3", dur: "10:59", defs: "CH6S_DEFS", recall: "CH6S_RECALL", mcqs: "CH6S_MCQS", case: "CH6S_CASE",
       merged: { recall: [63, 64, 65, 66, 67, 68, 69, 70, 71, 73], mcqs: [63, 64, 65, 66, 67, 68, 69, 70, 71, 73] } },
  10: { status: "built", voice: "media/ch10b.mp3", dur: "10:39", defs: "CH10S_DEFS", recall: "CH10S_RECALL", mcqs: "CH10S_MCQS", case: "CH10S_CASE",
        merged: { recall: [90, 91, 92, 93, 94, 95, 96, 97, 98], mcqs: [90, 91, 92, 93, 94, 95, 96, 97, 98] } },
  11: { status: "built", voice: "media/ch11b.mp3", dur: "11:03", defs: "CH11S_DEFS", recall: "CH11S_RECALL", mcqs: "CH11S_MCQS", case: "CH11S_CASE",
        merged: { recall: [100, 101, 102, 103, 104, 105, 106, 107], mcqs: [100, 101, 102, 103, 104, 105, 106, 107] } },
  12: { status: "built", voice: "media/ch12b.mp3", dur: "6:08", defs: "CH12S_DEFS", recall: "CH12S_RECALL", mcqs: "CH12S_MCQS", case: "CH12S_CASE",
        merged: { recall: [109, 110, 111, 112, 113, 114, 115, 116], mcqs: [109, 110, 111, 112, 113, 114, 115, 116] } },
  13: { status: "built", voice: "media/ch13b.mp3", dur: "5:11", defs: "CH13S_DEFS", recall: "CH13S_RECALL", mcqs: "CH13S_MCQS", case: "CH13S_CASE",
        merged: { recall: [118, 119, 120, 121, 122, 123, 124, 125], mcqs: [118, 119, 120, 121, 122, 123, 124, 125] } },
  14: { status: "built", voice: "media/ch14b.mp3", dur: "5:10", defs: "CH14S_DEFS", recall: "CH14S_RECALL", mcqs: "CH14S_MCQS", case: "CH14S_CASE",
        merged: { recall: [128, 129, 130, 131, 132], mcqs: [128, 129, 130, 131, 132] } },
  15: { status: "built", voice: "media/ch15b.mp3", dur: "7:49", defs: "CH15S_DEFS", recall: "CH15S_RECALL", mcqs: "CH15S_MCQS", case: "CH15S_CASE",
        merged: { recall: [135, 136, 137, 138], mcqs: [135, 136, 137, 138] } },
  16: { status: "built", defs: "CH16S_DEFS", recall: "CH16S_RECALL", mcqs: "CH16S_MCQS", case: "CH16S_CASE",
        merged: { recall: [142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153], mcqs: [142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153] } },
  17: { status: "built", defs: "CH17S_DEFS", recall: "CH17S_RECALL", mcqs: "CH17S_MCQS", case: "CH17S_CASE",
        merged: { recall: [155, 156, 157, 158], mcqs: [155, 156, 157, 158] } },
  18: { status: "built", defs: "CH18S_DEFS", recall: "CH18S_RECALL", mcqs: "CH18S_MCQS", case: "CH18S_CASE",
        merged: { recall: [162, 163, 164, 165, 169], mcqs: [162, 163, 164, 165, 169] } },
  19: { status: "built", voice: "media/ch19b.mp3", dur: "8:39", defs: "CH19S_DEFS", recall: "CH19S_RECALL", mcqs: "CH19S_MCQS", case: "CH19S_CASE",
        merged: { recall: [170, 171, 172, 174, 175, 177, 178, 179, 180], mcqs: [170, 171, 172, 174, 175, 177, 178, 179, 180] } },
  20: { status: "built", voice: "media/ch20b.mp3", dur: "4:35", defs: "CH20S_DEFS", recall: "CH20S_RECALL", mcqs: "CH20S_MCQS", case: "CH20S_CASE",
        merged: { recall: [182, 183], mcqs: [182, 183] } },
  21: { status: "built", voice: "media/ch21b.mp3", dur: "5:40", defs: "CH21S_DEFS", recall: "CH21S_RECALL", mcqs: "CH21S_MCQS", case: "CH21S_CASE",
        merged: { recall: [186, 187, 189, 190, 191], mcqs: [186, 187, 189, 190, 191] } },
  22: { status: "built", voice: "media/ch22b.mp3", dur: "6:47", defs: "CH22S_DEFS", recall: "CH22S_RECALL", mcqs: "CH22S_MCQS", case: "CH22S_CASE",
    merged: { recall: [194,195,196,197], mcqs: [194,195,196,197] } },
  23: { status: "built", voice: "media/ch23b.mp3", dur: "11:11", defs: "CH23S_DEFS", recall: "CH23S_RECALL", mcqs: "CH23S_MCQS", case: "CH23S_CASE",
    merged: { recall: [199,200,201,202,203,204,205,206,207,208,209,210], mcqs: [199,201,202,203,204,205,206,207,208,209,210] } },
  60: { status: "built", voice: "media/ch60b.mp3", dur: "13:50", defs: "CH35S_DEFS", recall: "CH35S_RECALL", mcqs: "CH35S_MCQS", case: "CH35S_CASE",
    merged: { defs: [508,509,512,514,517,519], recall: [508,509,510,512,513,514,515,516,517,518,519,520], mcqs: [508,509,512,513,514,515,516,517,518,519,520] } },
  61: { status: "built", voice: "media/ch61b.mp3", dur: "19:40", defs: "CH61S_DEFS", recall: "CH61S_RECALL", mcqs: "CH61S_MCQS", case: "CH61S_CASE",
    merged: { defs: [524,526,527,529,531,532], recall: [524,525,526,527,528,529,530,531,532,533,534], mcqs: [524,525,526,527,528,529,530,531,532,533,534] } },
  62: { status: "built", voice: "media/ch62b.mp3", dur: "13:10", defs: "CH62S_DEFS", recall: "CH62S_RECALL", mcqs: "CH62S_MCQS", case: "CH62S_CASE",
    merged: { defs: [538,539,541,543,544], recall: [538,539,540,541,542,543,544], mcqs: [538,539,540,541,542,543,544] } },
  63: { status: "built", voice: "media/ch63b.mp3", dur: "10:03", defs: "CH63S_DEFS", recall: "CH63S_RECALL", mcqs: "CH63S_MCQS", case: "CH63S_CASE",
    merged: { defs: [549,550,551,552], recall: [549,550,551,552,553,555], mcqs: [549,550,551,552,553,555] } },
  35: { status: "built", voice: "media/ch35b.mp3", dur: "11:28", defs: "CH35DK_DEFS", recall: "CH35DK_RECALL", mcqs: "CH35DK_MCQS", case: "CH35DK_CASE",
    merged: { defs: [289,291,292], recall: [289,291,292], mcqs: [289,291,292] } },
  36: { status: "built", voice: "media/ch36b.mp3", dur: "10:50", defs: "CH36TH_DEFS", recall: "CH36TH_RECALL", mcqs: "CH36TH_MCQS", case: "CH36TH_CASE",
    merged: { defs: [294,296,297], recall: [294,296,297], mcqs: [294,296,297] } },
  37: { status: "built", voice: "media/ch37b.mp3", dur: "16:45", defs: "CH37VTE_DEFS", recall: "CH37VTE_RECALL", mcqs: "CH37VTE_MCQS", case: "CH37VTE_CASE",
    merged: { defs: [300,301,302,303,304,305,306,307], recall: [300,301,302,303,304,305,306,307], mcqs: [300,301,302,303,304,305,306,307] } },
  38: { status: "built", defs: "CH38DVT_DEFS", recall: "CH38DVT_RECALL", mcqs: "CH38DVT_MCQS", case: "CH38DVT_CASE",
       voice: "media/ch38b.mp3", dur: "19:17",
       merged: { defs: [309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324], recall: [309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324], mcqs: [309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324] } },
  39: { status: "built", defs: "CH39TP_DEFS", recall: "CH39TP_RECALL", mcqs: "CH39TP_MCQS", case: "CH39TP_CASE",
       voice: "media/ch39b.mp3", dur: "13:56",
       merged: { defs: [328, 329, 330, 331, 332, 333, 334, 335], recall: [328, 329, 330, 331, 332, 333, 334, 335], mcqs: [328, 329, 330, 331, 332, 333, 334, 335] } },
  40: { status: "built", defs: "CH40CG_DEFS", recall: "CH40CG_RECALL", mcqs: "CH40CG_MCQS", case: "CH40CG_CASE",
       voice: "media/ch40b.mp3", dur: "8:13",
       merged: { defs: [337, 338, 339], recall: [337, 338, 339], mcqs: [337, 338, 339] } },
  41: { status: "built", defs: "CH41ANE_DEFS", recall: "CH41ANE_RECALL", mcqs: "CH41ANE_MCQS", case: "CH41ANE_CASE",
       voice: "media/ch41b.mp3", dur: "11:16",
       merged: { defs: [341, 342, 343, 344, 345, 346], recall: [341, 342, 343, 344, 345, 346], mcqs: [341, 342, 343, 344, 345, 346] } },
  42: { status: "built", defs: "CH42FLU_DEFS", recall: "CH42FLU_RECALL", mcqs: "CH42FLU_MCQS", case: "CH42FLU_CASE",
       voice: "media/ch42b.mp3", dur: "12:35",
       merged: { defs: [350, 351, 352, 353, 354, 355], recall: [350, 351, 352, 353, 354, 355], mcqs: [350, 351, 352, 353, 354, 355] } },
  43: { status: "built", defs: "CH43NA_DEFS", recall: "CH43NA_RECALL", mcqs: "CH43NA_MCQS", case: "CH43NA_CASE",
       voice: "media/ch43b.mp3", dur: "19:12",
       merged: { defs: [357, 358, 359, 360, 361, 362, 363, 364, 365, 367, 368, 369], recall: [357, 358, 359, 360, 361, 362, 363, 364, 365, 367, 368, 369], mcqs: [357, 358, 359, 360, 361, 362, 363, 364, 365, 367, 368, 369] } },
  44: { status: "built", defs: "CH44KC_DEFS", recall: "CH44KC_RECALL", mcqs: "CH44KC_MCQS", case: "CH44KC_CASE",
       voice: "media/ch44b.mp3", dur: "12:21",
       merged: { defs: [371, 372, 373, 374, 375, 376], recall: [371, 372, 373, 374, 375, 376], mcqs: [371, 372, 373, 374, 375, 376] } },
  45: { status: "built", defs: "CH45NU_DEFS", recall: "CH45NU_RECALL", mcqs: "CH45NU_MCQS", case: "CH45NU_CASE",
       voice: "media/ch45b.mp3", dur: "19:56",
       merged: { defs: [378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389], recall: [378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389], mcqs: [378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389] } },
  46: { status: "built", defs: "CH46TB_DEFS", recall: "CH46TB_RECALL", mcqs: "CH46TB_MCQS", case: "CH46TB_CASE",
       voice: "media/ch46b.mp3", dur: "15:40",
       merged: { defs: [392, 393, 394, 395, 396, 397, 398, 399, 400], recall: [392, 393, 394, 395, 396, 397, 398, 399, 400], mcqs: [392, 393, 394, 395, 396, 397, 398, 399, 400] } },
  47: { status: "built", defs: "CH47AF_DEFS", recall: "CH47AF_RECALL", mcqs: "CH47AF_MCQS", case: "CH47AF_CASE",
       voice: "media/ch47b.mp3", dur: "16:35",
       merged: { defs: [402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412], recall: [402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412], mcqs: [402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412] } },
  48: { status: "built", defs: "CH48ACS_DEFS", recall: "CH48ACS_RECALL", mcqs: "CH48ACS_MCQS", case: "CH48ACS_CASE",
       voice: "media/ch48b.mp3", dur: "21:19",
       merged: { defs: [414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 429], recall: [414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 429], mcqs: [414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 429] } },
  49: { status: "built", defs: "CH49HE_DEFS", recall: "CH49HE_RECALL", mcqs: "CH49HE_MCQS", case: "CH49HE_CASE",
       voice: "media/ch49b.mp3", dur: "6:17",
       merged: { defs: [431, 433], recall: [431, 433], mcqs: [431, 433] } },
  50: { status: "built", defs: "CH50HF_DEFS", recall: "CH50HF_RECALL", mcqs: "CH50HF_MCQS", case: "CH50HF_CASE",
       voice: "media/ch50b.mp3", dur: "13:52",
       merged: { defs: [435, 436, 437, 438, 439, 440, 441, 442, 443], recall: [435, 436, 437, 438, 439, 440, 441, 442, 443], mcqs: [435, 436, 437, 438, 439, 440, 441, 442, 443] } },
  51: { voice: "media/ch51b.mp3", dur: "12:29", status: "built", defs: "CH51TBI_DEFS", recall: "CH51TBI_RECALL", mcqs: "CH51TBI_MCQS", case: "CH51TBI_CASE",
       merged: { defs: [446, 447, 449, 450, 451, 452, 453, 454], recall: [446, 447, 449, 450, 451, 452, 453, 454], mcqs: [446, 447, 449, 450, 451, 452, 453, 454] } },
  52: { voice: "media/ch52b.mp3", dur: "6:33", status: "built", defs: "CH52SCI_DEFS", recall: "CH52SCI_RECALL", mcqs: "CH52SCI_MCQS", case: "CH52SCI_CASE",
       merged: { defs: [456, 457, 458], recall: [456, 457, 458], mcqs: [456, 457, 458] } },
  53: { voice: "media/ch53b.mp3", dur: "11:02", status: "built", defs: "CH53ISC_DEFS", recall: "CH53ISC_RECALL", mcqs: "CH53ISC_MCQS", case: "CH53ISC_CASE",
       merged: { defs: [460, 461, 463, 464, 466, 467, 469], recall: [460, 461, 462, 463, 464, 466, 467, 468, 469], mcqs: [460, 461, 463, 464, 466, 467, 469] } },
  54: { voice: "media/ch54b.mp3", dur: "8:52", status: "built", defs: "CH54SAH_DEFS", recall: "CH54SAH_RECALL", mcqs: "CH54SAH_MCQS", case: "CH54SAH_CASE",
       merged: { defs: [471, 472, 473, 474, 475, 476, 477], recall: [471, 472, 473, 474, 475, 476, 477, 478], mcqs: [471, 472, 473, 474, 475, 476, 477] } },
  55: { status: "built", defs: "CH55ICH_DEFS", recall: "CH55ICH_RECALL", mcqs: "CH55ICH_MCQS", case: "CH55ICH_CASE",
       voice: "media/ch55b.mp3", dur: "7:53",
       merged: { defs: [480, 481, 482, 483, 484, 485], recall: [480, 481, 482, 483, 484, 485], mcqs: [480, 481, 482, 483, 484, 485] } },
  56: { status: "built", defs: "CH56SE_DEFS", recall: "CH56SE_RECALL", mcqs: "CH56SE_MCQS", case: "CH56SE_CASE",
       voice: "media/ch56b.mp3", dur: "8:13",
       merged: { defs: [487, 488, 489, 490, 491, 492], recall: [487, 488, 489, 490, 491, 492], mcqs: [487, 488, 489, 490, 491, 492] } },
  57: { status: "built", defs: "CH57PSA_DEFS", recall: "CH57PSA_RECALL", mcqs: "CH57PSA_MCQS", case: "CH57PSA_CASE",
       merged: { defs: [494, 495], recall: [494, 495], mcqs: [494, 495] } }};
