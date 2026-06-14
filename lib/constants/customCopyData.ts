export interface StateCopyDetail {
  trendingIntro: string;
  recruitmentBodies: string[];
}

export interface QualificationCopyDetail {
  introTemplate: string;
  eligibilityDesc: string;
}

export const STATE_COPY_DATA: Record<string, StateCopyDetail> = {
  assam: {
    trendingIntro:
      "Assam consistently releases the highest volume of government job notifications in Northeast India, with multiple large-scale drives running simultaneously across APSC, SLRC (ADRE), and SLPRB throughout the year. The state government has pledged to create two lakh new government jobs — and recruitment activity in 2025–26 reflects that, with SLPRB alone announcing over 4,000 uniformed service vacancies. The key thing to track here is overlap: ADRE Grade III, Assam Police Constable, and NHM Assam cycles often run at the same time, so eligible candidates should plan applications carefully. Most Assam government jobs are processed through online portals at apsc.nic.in, slprbassam.in, and nhm.assam.gov.in — and age limits follow the standard 18–40 rule with OBC/MOBC getting 3 years and SC/ST getting 5 years of relaxation.",
    recruitmentBodies: [
      "Assam Public Service Commission (APSC) — Civil Services & Gazetted Officers",
      "State Level Recruitment Commission (SLRC) — ADRE Grade III & IV",
      "State Level Police Recruitment Board (SLPRB) — Police, Forest & Fire Services",
      "National Health Mission (NHM) Assam — Medical & Health Posts",
      "Directorate of Secondary & Elementary Education (DEE/DSE) — TET & Teaching Posts",
    ],
  },

  "arunachal-pradesh": {
    trendingIntro:
      "Arunachal Pradesh government jobs are limited in annual volume compared to other NE states, but 2026 has seen significant activity — APSSB launched a 984-post uniformed services drive covering Constable, Fireman, and Special Tiger Guard roles, which is one of the largest single notifications the state has released in recent years. A critical point for applicants: most state government posts in Arunachal Pradesh carry an APST (Arunachal Pradesh Scheduled Tribe) domicile requirement, with only a small portion of vacancies open to unreserved outsiders. The 984-post drive, for instance, reserved 787 of those seats for APST candidates and only 197 for UR. If you are not an APST or long-term resident of the state, verify your eligibility in the official notification before applying — this is the most common mistake candidates make with AP jobs.",
    recruitmentBodies: [
      "Arunachal Pradesh Staff Selection Board (APSSB) — Group B & C Posts",
      "Arunachal Pradesh Public Service Commission (APPSC) — Gazetted Services",
      "Arunachal Pradesh Police Department — Uniformed Recruitment",
      "Directorate of School Education & NHM Arunachal Pradesh — Teaching & Health",
    ],
  },

  meghalaya: {
    trendingIntro:
      "Meghalaya's government recruitment is spread across a decentralized structure — unlike Assam, there is no single large commission that handles all posts. MPSC handles gazetted services, but District Selection Committees (DSC) manage a significant volume of district-level vacancies independently, which means notifications are often scattered across different official portals. If you are tracking Meghalaya government jobs, checking both mpsc.nic.in and individual district websites is necessary. The state also has a strong reservation framework for Scheduled Tribes, reflecting Meghalaya's demographic profile, and many posts carry a local area residency condition. Teaching and health recruitment through DSE and NHM Meghalaya tend to be the most frequently recurring drives.",
    recruitmentBodies: [
      "Meghalaya Public Service Commission (MPSC) — Gazetted & Class I/II Posts",
      "District Selection Committees (DSC) — District-Level & Regional Posts",
      "Meghalaya Police Central Recruitment Board (CRB) — Police Services",
      "Meghalaya Board of School Education (MBOSE) & NHM Meghalaya — Teaching & Health",
    ],
  },

  nagaland: {
    trendingIntro:
      "Nagaland's government recruitment runs through two main bodies — NPSC for gazetted and higher services, and NSSB (established in 2020) for Pay Level 3–7 posts — and both have been noticeably more active in 2025–26. NPSC released its Common Educational Services Examination (CESE) 2026 with 178 vacancies for PGT, Lecturer, and teaching posts across Higher Education, School Education, Technical Education, and SCERT departments. NSSB simultaneously ran its CETSE 2026 cycle for clerical and sub-ordinate services. Nagaland's recruitment has historically moved slowly from notification to final appointment, so tracking from the application stage is important — the exam-to-result gap can be long. Most posts also carry an Indigenous Inhabitant (II) reservation, so domicile eligibility is something to verify upfront.",
    recruitmentBodies: [
      "Nagaland Public Service Commission (NPSC) — Civil & Educational Services",
      "Nagaland Staff Selection Board (NSSB) — Pay Level 3–7 Posts (est. 2020)",
      "Nagaland Police & Home Guards Recruitment Board — Uniformed Services",
      "Department of School Education (DoSE) & NHM Nagaland — Teaching & Health",
    ],
  },

  manipur: {
    trendingIntro:
      "Manipur sees a steady stream of government recruitment notifications across MPSC, MSSC, and departmental hiring — with MPSC having released vacancies for 571 posts including Medical Officers, Engineers, and Administrative roles in early 2026, and MSSC running separate drives for Multi-Tasking Staff and Group C posts. One important eligibility condition unique to Manipur: MSSC notifications typically require candidates to be permanent residents of Manipur and able to speak Manipuri or a recognised tribal dialect. For candidates from outside the state, central government and All India notifications listed on this page (SSC, RRB, BRO, etc.) are the more accessible route. MPSC exam activity has been relatively consistent and is worth monitoring for graduate-level candidates targeting officer-grade posts.",
    recruitmentBodies: [
      "Manipur Public Service Commission (MPSC) — Gazetted & Officer-Grade Posts",
      "Manipur Staff Selection Commission (MSSC) — Group C & MTS Posts",
      "Manipur Police Department — Constable & SI Recruitment",
      "Department of Health Services (DHS) & TET Boards — Medical & Teaching Posts",
    ],
  },

  mizoram: {
    trendingIntro:
      "Mizoram's government job market is smaller in volume but well-structured, with MPSC (Mizoram PSC) handling both gazetted appointments and limited departmental examinations (LDE) for in-service employees. In 2026, MPSC released 187 departmental vacancies for Stenographer, Bench Clerk, and Headmaster posts, and earlier ran Circle Officer and Sub-Inspector (Police) recruitment. A critical eligibility point for Mizoram government jobs: most state posts require proficiency in the Mizo language, as mandated under the Mizoram Group A, B, and C Recruitment Rules 2023. Candidates without Mizo language skills are generally ineligible for most state-level posts. NHM Mizoram and Sainik School Chhingchhip tend to be more open to candidates from outside the state.",
    recruitmentBodies: [
      "Mizoram Public Service Commission (MPSC) — Gazetted & Departmental Posts",
      "Mizoram State e-Governance Society (MSeGS) — IT & Technical Hiring",
      "Mizoram Police — Sub-Inspector & Constable Recruitment",
      "NHM Mizoram & Directorate of School Education — Health & Teaching Posts",
    ],
  },

  tripura: {
    trendingIntro:
      "Tripura has one of the more organized multi-body recruitment structures in the Northeast — TPSC handles civil services and gazetted posts, JRBT covers Group B and C combined recruitment, and TRBT manages teacher recruitment separately. This split means you need to track three official portals to stay on top of Tripura government jobs. TPSC released Junior Engineer vacancies in May 2026, and TRBT has historically been the most active for graduates seeking teaching careers. One practical note: Tripura government notifications often specify Bengali or Kokborok language requirements for certain posts, particularly in education and administrative roles, so read the eligibility conditions carefully before applying.",
    recruitmentBodies: [
      "Tripura Public Service Commission (TPSC) — Civil Services & Gazetted Posts",
      "Joint Recruitment Board Tripura (JRBT) — Group B & C Combined Exams",
      "Teachers' Recruitment Board Tripura (TRBT) — Teaching Posts",
      "Tripura Police & Directorate of Skill Development — Uniformed & Technical Roles",
    ],
  },

  sikkim: {
    trendingIntro:
      "Sikkim has one of the most compact and centralized government recruitment systems in Northeast India — the Sikkim Public Service Commission (SPSC) handles most gazetted and non-gazetted appointments, and the state's SSO (Single Sign-On) portal has made the application process relatively smooth compared to other NE states. SPSC has been active with engineering and technical posts — including 100 Junior Engineer (Civil) and 20 Junior Engineer (Mechanical) vacancies from recent cycles — alongside medical, administrative, and uniformed service recruitment. Sikkim government posts typically carry an upper age limit of 40 years for unreserved candidates with standard relaxations. Given the small size of Sikkim's civil service, vacancy counts are lower but competition is also proportionally smaller, making it a worthwhile target for eligible candidates.",
    recruitmentBodies: [
      "Sikkim Public Service Commission (SPSC) — All Gazetted & Non-Gazetted Posts",
      "Sikkim State Teachers' Recruitment Board (SSTRB) — Teaching Posts",
      "Sikkim Police & Home Guards — Uniformed Recruitment",
      "Sikkim SSO Portal — Departmental & Technical Hiring",
    ],
  },
};

export const QUALIFICATION_COPY_DATA: Record<string, QualificationCopyDetail> =
  {
    "8th_pass": {
      introTemplate:
        "Looking for government jobs in {state} with 8th Pass qualification? State departments regularly announce Grade IV vacancies — Peons, Chowkidars, Khalasis, and support staff — that only require basic schooling. These are entry-level posts with permanent government service status and full pay matrix benefits. Our platform tracks official Grade IV notifications from {state} departments so you don't miss application windows.",
      eligibilityDesc:
        "Eligible candidates must have completed Class 8 from a recognized school. Most posts require basic literacy and numeracy. Age limits are typically 18–38 or 18–40 years, with standard relaxations for SC/ST (5 years) and OBC/MOBC (3 years). Selection is usually through a simple written test or direct merit-based interview.",
    },

    "10th_pass": {
      introTemplate:
        "Matriculation (10th Pass / HSLC) is the minimum eligibility for some of the most sought-after government posts in {state} — Police Constables, Multi-Tasking Staff (MTS), Forest Guards, and Postal employees. These are stable, permanent government jobs with structured salary progression. This page lists all active and upcoming 10th Pass government job notifications from {state} in one place.",
      eligibilityDesc:
        "Candidates must have passed the Class 10 (Matriculation / HSLC) examination from a recognized board. Age limits are generally 18–38 or 18–40 years. For police and forest department roles, selection includes a written exam, Physical Standard Test (PST), and Physical Efficiency Test (PET). For clerical or postal posts, the process is typically written test followed by document verification.",
    },

    "12th_pass": {
      introTemplate:
        "Higher Secondary (12th Pass / HS) qualification opens up clerical, data entry, and uniformed service vacancies across {state} government departments. Common posts at this level include Lower Division Clerk (LDC), Data Entry Operator (DEO), and Sub-Inspector of Police (in some states). This page tracks all 12th Pass government job notifications in {state} updated daily.",
      eligibilityDesc:
        "Requires a Higher Secondary (10+2) certificate from a recognized board or council. Clerical and DEO roles typically require basic computer and typing proficiency. Uniformed service posts like Police Constable (for some states) or Fire Operator require passing a Physical Efficiency Test in addition to the written exam. Standard age limits of 18–38 years apply with category relaxations.",
    },

    iti: {
      introTemplate:
        "ITI trade certificate holders are consistently in demand for technical government posts in {state} — particularly in Public Works, State Electricity Boards, Water Resources, and Railways. Junior Technician, Lineman, Electrician, and Wireman posts typically reserve seats specifically for ITI-qualified candidates. This page tracks government job notifications in {state} open to ITI holders.",
      eligibilityDesc:
        "Requires a relevant ITI Trade Certificate (Electrician, Fitter, Mechanic, Wireman, Plumber, Welder, etc.) from an NCVT or SCVT approved institute. Some posts require the National Apprenticeship Certificate (NAC) in addition. Selection typically involves a trade-specific written test or practical assessment followed by document verification.",
    },

    diploma: {
      introTemplate:
        "Diploma holders in engineering are a priority hire for technical departments across {state} — PWD, PHED, Power Department, and Irrigation regularly recruit Junior Engineers (JE) and Technical Assistants at the diploma level. These are officer-grade positions with Pay Band 2 salaries and career advancement paths. This page aggregates diploma-level government job notifications from {state}.",
      eligibilityDesc:
        "Candidates must hold a 3-year Diploma in Engineering (Civil, Electrical, Mechanical, or relevant branch) from a recognized polytechnic or Board of Technical Education. Some posts additionally require a valid registration with the state's engineering regulatory body. Selection is usually through a technical written examination specific to the discipline.",
    },

    graduate: {
      introTemplate:
        "A Bachelor's degree qualifies you for the widest range of government posts in {state} — from state civil services (via APSC, MPSC, TPSC, etc.) to banking, teaching, revenue inspection, and administrative officer roles. Graduate-level posts offer the best combination of scale, stability, and career advancement in the government sector. This page lists all graduate-level government job notifications in {state}.",
      eligibilityDesc:
        "Requires graduation in any discipline from a UGC-recognized university. For civil service exams (ACS, MCS, etc.), selection is multi-stage — Preliminary, Mains, and Viva-Voce. For teaching posts, B.Ed is typically required alongside the degree. Banking and SSC CGL posts have their own national-level competitive examinations. Age limits vary by post but are generally 21–38 or 21–40 years.",
    },

    post_graduate: {
      introTemplate:
        "Post Graduate degree holders are eligible for the most specialized and senior government positions in {state} — Assistant Professor, Research Officer, Senior Analyst, and Advisory roles in state departments and universities. These posts are fewer in number but carry higher pay scales and significant job prestige. This page tracks PG-level government job notifications in {state}.",
      eligibilityDesc:
        "Candidates must hold a Master's degree in a relevant subject from a recognized university. For Assistant Professor and Lecturer posts, clearing UGC NET or SLET — or holding a PhD — is typically mandatory as per UGC norms. Research and advisory roles may additionally require relevant work experience. Age limits for these posts are usually 21–38 or 21–40 years with standard category relaxations.",
    },

    engineering: {
      introTemplate:
        "B.E / B.Tech degree holders are recruited for technical leadership roles across {state} government departments — Assistant Engineer (AE) and Junior Engineer (JE) in PWD, WRD, Power Grid, PHED, and Urban Development are the most common entry points. Engineering service exams conducted by state PSCs are the primary gateway. This page tracks engineering-level government job notifications in {state}.",
      eligibilityDesc:
        "Requires a B.E or B.Tech degree in a relevant branch (Civil, Electrical, Mechanical, Computer Science, Electronics, etc.) from an AICTE-approved institution. Selection is through State Engineering Service Exams conducted by the respective PSC, or through national GATE scores for central PSU and department posts. Some posts require registration with the state's engineering council.",
    },

    medical: {
      introTemplate:
        "Healthcare professionals — MBBS, BDS, GNM, BSc Nursing, and B.Pharm degree holders — are in consistent demand across {state} government hospitals, PHCs, and the National Health Mission (NHM). Medical Officer, Staff Nurse, ANM, Community Health Officer (CHO), and Lab Technician posts recur regularly throughout the year. This page tracks medical and health government job notifications in {state}.",
      eligibilityDesc:
        "Requires the relevant healthcare qualification (MBBS, BDS, GNM, BSc Nursing, B.Pharm, or DMLT as applicable) from a recognized institution. A valid registration with the State Medical Council, Nursing Council, or Pharmacy Council is mandatory for most posts. Selection is typically through a written test and document verification, with walk-in interviews used for some NHM contractual posts.",
    },
  };
