export interface StateCopyDetail {
  trendingIntro: string;
  recruitmentBodies: string[];
  majorRecruitersSummary: string;
  upcomingJobs: string;
}

export const STATE_COPY_DATA: Record<string, StateCopyDetail> = {
  assam: {
    trendingIntro:
      "**Assam** pushes out more government job notifications than any other state in the **Northeast** — **APSC**, **ADRE**, Assam Police, NHM, and teaching recruitment all run parallel cycles through most of the year. Applications are **online**, and the age limit is **18–40** with 3 years relaxation for **OBC/MOBC** and 5 for **SC/ST**.",
    recruitmentBodies: [
      "**Assam Public Service Commission (APSC)** — Civil Services & Gazetted Officers",
      "**State Level Recruitment Commission (SLRC)** — ADRE Grade III & IV",
      "**State Level Police Recruitment Board (SLPRB)** — Police, Forest & Fire Services",
      "**National Health Mission (NHM) Assam** — Medical & Health Posts",
      "**Directorate of Secondary & Elementary Education (DEE/DSE)** — TET & Teaching Posts",
    ],
    majorRecruitersSummary:
      "**APSC**, Assam Police (SLPRB), NHM Assam and state universities",
    upcomingJobs:
      "**Upcoming Recruitments:** Candidates can prepare for scheduled drives targeting the **APSC Combined Competitive Exam**, **ADRE/SLRC backlog posts**, follow-up hiring for the **Assam Police**, as well as teacher and healthcare specialist vacancies.",
  },

  "arunachal-pradesh": {
    trendingIntro:
      "**Arunachal Pradesh** doesn't release a huge volume of notifications each year, but **2026** has been different. **APSSB's 984-post drive** covering Constable, Fireman, and Special Tiger Guard roles is one of the largest single notifications the state has released in recent memory.",

    recruitmentBodies: [
      "**Arunachal Pradesh Staff Selection Board (APSSB)** — Group B & C Posts",
      "**Arunachal Pradesh Public Service Commission (APPSC)** — Gazetted Services",
      "**Arunachal Pradesh Police Department** — Uniformed Recruitment",
      "**Directorate of School Education & NHM Arunachal Pradesh** — Teaching & Health",
    ],
    majorRecruitersSummary:
      "**APSSB**, APPSC, Arunachal Pradesh Police and state departments",
    upcomingJobs:
      "**Upcoming Recruitments:** Anticipated notifications include **APPSC administrative positions**, **APSSB CGL/CHSL** vacancies, recruitment for the **police and uniformed services**, and school teaching roles.",
  },

  meghalaya: {
    trendingIntro:
      "**Meghalaya's** recruitment is decentralized — **MPSC** handles gazetted services, but **District Selection Committees (DSC)** run their own processes independently at the district level. Most state posts carry an **ST reservation** and a **local residency condition**. DSE, NHM, and MDBA are the most consistently active hiring bodies.",

    recruitmentBodies: [
      "**Meghalaya Public Service Commission (MPSC)** — Gazetted & Class I/II Posts",
      "**District Selection Committees (DSC)** — District-Level & Regional Posts",
      "**Meghalaya Police Central Recruitment Board (CRB)** — Police Services",
      "**Meghalaya Board of School Education (MBOSE) & NHM Meghalaya** — Teaching & Health",
    ],
    majorRecruitersSummary:
      "**MPSC**, District Selection Committees (DSC), Meghalaya Police and MBOSE",
    upcomingJobs:
      "**Upcoming Recruitments:** Scheduled drives are expected to include **MPSC administrative openings**, **police force recruitment**, **junior engineer (JE)** roles, and vacancies in health and education.",
  },

  nagaland: {
    trendingIntro:
      "**NPSC** and **NSSB** — the two main recruitment bodies — have both been more active than usual in **2025–26**. NPSC's **CESE 2026** covers 178 teaching and lecturer vacancies; NSSB's **CETSE 2026** targets clerical and subordinate posts. One thing to know about Nagaland recruitment: the **exam-to-result gap** is long, often over a year. Most posts also require **Indigenous Inhabitant (II) status**, so check domicile eligibility before applying.",
    recruitmentBodies: [
      "**Nagaland Public Service Commission (NPSC)** — Civil & Educational Services",
      "**Nagaland Staff Selection Board (NSSB)** — Pay Level 3–7 Posts (est. 2020)",
      "**Nagaland Police & Home Guards Recruitment Board** — Uniformed Services",
      "**Department of School Education (DoSE) & NHM Nagaland** — Teaching & Health",
    ],
    majorRecruitersSummary:
      "**NPSC**, NSSB, Nagaland Police and school education departments",
    upcomingJobs:
      "**Upcoming Recruitments:** Nagaland's upcoming announcements are expected to cover **NPSC Combined Technical & Administrative posts**, **Secretariat services**, and **police vacancies**.",
  },

  manipur: {
    trendingIntro:
      "**Manipur** has steady hiring through **MPSC**, MSSC, and departmental drives. If you're from outside the state, **MSSC posts** are mostly off the table — they require **permanent Manipur residency** and **Manipuri language proficiency**. Central notifications (SSC, RRB, Banking) listed on this page are the more practical route for outsiders. For graduates targeting **officer-grade posts**, MPSC is worth tracking closely.",

    recruitmentBodies: [
      "**Manipur Public Service Commission (MPSC)** — Gazetted & Officer-Grade Posts",
      "**Manipur Staff Selection Commission (MSSC)** — Group C & MTS Posts",
      "**Manipur Police Department** — Constable & SI Recruitment",
      "**Department of Health Services (DHS) & TET Boards** — Medical & Teaching Posts",
    ],
    majorRecruitersSummary:
      "**MPSC**, MSSC, Manipur Police and Department of Health Services (DHS)",
    upcomingJobs:
      "**Upcoming Recruitments:** Look out for upcoming vacancies including **MPSC civil and departmental services**, **assistant professors**, **engineering roles**, and welfare department positions.",
  },

  mizoram: {
    trendingIntro:
      "**MPSC** handles both gazetted appointments and in-service **LDE exams** in Mizoram. The key eligibility condition to know: most state government posts require **Mizo language proficiency** under the **2023 Recruitment Rules**. If you're not a Mizo speaker, **NHM Mizoram** and **Sainik School Chhingchhip** are the better bets — both tend to be more open to outside applicants.",
    recruitmentBodies: [
      "**Mizoram Public Service Commission (MPSC)** — Gazetted & Departmental Posts",
      "**Mizoram State e-Governance Society (MSeGS)** — IT & Technical Hiring",
      "**Mizoram Police** — Sub-Inspector & Constable Recruitment",
      "**NHM Mizoram & Directorate of School Education** — Health & Teaching Posts",
    ],
    majorRecruitersSummary:
      "**MPSC**, MSeGS portal, Mizoram Police and school education departments",
    upcomingJobs:
      "**Upcoming Recruitments:** Aspiring candidates can watch for the **MPSC Combined recruitment**, along with school teaching and state health department openings.",
  },

  tripura: {
    trendingIntro:
      "**Tripura** splits recruitment across three bodies: **TPSC** for civil and gazetted posts, **JRBT** for Group B and C combined exams, and **TRBT** for teachers. One thing to check before applying: some notifications specify **Bengali** or **Kokborok language requirements** for certain roles.",
    recruitmentBodies: [
      "**Tripura Public Service Commission (TPSC)** — Civil Services & Gazetted Posts",
      "**Joint Recruitment Board Tripura (JRBT)** — Group B & C Combined Exams",
      "**Teachers' Recruitment Board Tripura (TRBT)** — Teaching Posts",
      "**Tripura Police & Directorate of Skill Development** — Uniformed & Technical Roles",
    ],
    majorRecruitersSummary:
      "**TPSC**, JRBT, Teachers' Recruitment Board (TRBT) and Tripura Police",
    upcomingJobs:
      "**Upcoming Recruitments:** TPSC is anticipated to recruit for **civil services** and **junior engineers**, alongside state teacher and health department vacancies.",
  },

  sikkim: {
    trendingIntro:
      "**Sikkim's** civil service is small but centralized — **SPSC** handles nearly all gazetted and non-gazetted appointments, and the state's **SSO portal** makes applying relatively straightforward. Vacancy numbers are low, but so is **competition**. Worth keeping an eye on if you're eligible.",
    recruitmentBodies: [
      "**Sikkim Public Service Commission (SPSC)** — All Gazetted & Non-Gazetted Posts",
      "**Sikkim State Teachers' Recruitment Board (SSTRB)** — Teaching Posts",
      "**Sikkim Police & Home Guards** — Uniformed Recruitment",
      "**Sikkim SSO Portal** — Departmental & Technical Hiring",
    ],
    majorRecruitersSummary:
      "**SPSC**, SSTRB, Sikkim Police and departmental SSO boards",
    upcomingJobs:
      "**Upcoming Recruitments:** Upcoming vacancies are expected through **SPSC administrative recruitments**, **forest & environment** departments, plus technical and clerical services.",
  },
};

export interface QualificationCopyDetail {
  shortIntro: string;
  keyInsights: string[];
}

export const QUALIFICATION_COPY_DATA: Record<string, QualificationCopyDetail> =
  {
    "8th_pass": {
      shortIntro:
        "Track active **Grade IV vacancies**, support staff, and entry-level positions in {state} requiring an **8th Pass qualification**.",
      keyInsights: [
        "**Common Roles:** Includes Peon, Chowkidar, Khalasi, and departmental support staff.",
        "**Age Limits:** Typically 18–40 years, with standard +3 (OBC) and +5 (SC/ST) relaxations.",
        "**Selection Process:** Often direct merit-based or via a rudimentary written screening test.",
      ],
    },

    "10th_pass": {
      shortIntro:
        "Latest {state} government job notifications for **Matriculation (10th Pass / HSLC)** candidates, updated daily.",
      keyInsights: [
        "**Primary Gateway:** Excellent entry point for Police Constables, Forest Guards, and Multi-Tasking Staff (MTS).",
        "**Physical Tests:** Uniformed roles strictly mandate passing Physical Standard (PST) and Physical Efficiency (PET) tests.",
        "**Age Criteria:** General limits range from 18–38 years, varying slightly by specific departments.",
      ],
    },

    "12th_pass": {
      shortIntro:
        "Active **Higher Secondary (12th Pass / HS)** government job notifications in {state} for clerical and uniformed roles.",
      keyInsights: [
        "**Core Opportunities:** Eligible for Lower Division Clerk (LDC), Data Entry Operator (DEO), and specific Sub-Inspector posts.",
        "**Technical Skills:** Clerical roles strictly require basic computer certification and typing speed proficiency.",
        "**Age Limits:** Standard eligibility caps at 38 or 40 years for the general category.",
      ],
    },

    iti: {
      shortIntro:
        "Official {state} government job alerts for **ITI trade certificate** holders across technical departments.",
      keyInsights: [
        "**High-Demand Sectors:** Frequent openings in PWD, Electricity Boards, and Water Resources for Junior Technicians and Linemen.",
        "**Certification Rule:** Must hold a valid certificate from an NCVT or SCVT approved institute.",
        "**Apprenticeship Advantage:** National Apprenticeship Certificate (NAC) is heavily preferred or mandatory for select PSU roles.",
      ],
    },

    diploma: {
      shortIntro:
        "Aggregated **diploma-level government jobs** in {state} for Junior Engineer (JE) and Technical Assistant posts.",
      keyInsights: [
        "**Educational Requirement:** Requires a 3-year Diploma in Engineering from a recognized State Board of Technical Education.",
        "**Top Recruiters:** Direct hiring primarily driven by state PWD, PHED, Power, and Irrigation departments.",
        "**Mandatory Registry:** Valid registration with the state's engineering regulatory body is required before final appointment.",
      ],
    },

    graduate: {
      shortIntro:
        "Comprehensive list of active **graduate-level government jobs** in {state}, spanning civil services to banking.",
      keyInsights: [
        "**State Civil Services:** Minimum eligibility for State Civil Services competitive exams (Preliminary & Mains) and SSC CGL.",
        "**Teaching Profiles:** A valid B.Ed degree is strictly mandatory alongside graduation for school teacher recruitment.",
        "**Age Eligibility:** Ranges from 21–38 or 21–40 years, depending heavily on the gazetted status of the post.",
      ],
    },

    post_graduate: {
      shortIntro:
        "Track specialized **PG-level government vacancies** in {state}, including academic, research, and advisory roles.",
      keyInsights: [
        "**Academic Mandate:** Clearing UGC NET or state SLET is strictly mandatory for Assistant Professor and university Lecturer posts.",
        "**NET/SLET Exemption:** Valid PhD holders are often exempt from NET/SLET requirements under prevailing UGC norms.",
        "**Experience Factors:** Research Officer and specialized advisory roles typically require 2–3 years of prior domain experience.",
      ],
    },

    engineering: {
      shortIntro:
        "Active **B.E / B.Tech government job** notifications in {state} for Assistant Engineer (AE) and technical leadership roles.",
      keyInsights: [
        "**AICTE Approval:** Requires a degree in relevant engineering disciplines from an AICTE-approved institution.",
        "**Gateway Exams:** Selection primarily driven by State Engineering Service Exams or valid national GATE scores.",
        "**Council Registration:** Formal registration with the State Engineering Council is required for state-level PSU and departmental postings.",
      ],
    },

    medical: {
      shortIntro:
        "Latest {state} healthcare government job notifications for **MBBS, Nursing, and Pharmacy** professionals.",
      keyInsights: [
        "**NHM Vacancies:** Consistent recruitment via the National Health Mission (NHM) for Medical Officers, CHOs, and Staff Nurses.",
        "**Council Registration:** Valid, up-to-date registration with the respective State Medical, Nursing, or Pharmacy Council is strictly enforced.",
        "**Direct Walk-Ins:** Many NHM contractual or emergency recruitment profiles conduct walk-in interviews rather than standard written exams.",
      ],
    },
  };
