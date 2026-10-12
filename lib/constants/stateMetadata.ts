export function getStateMetadata(state: string, stateName: string | undefined) {
  const stateData: Record<
    string,
    { title: string; description: string; keywords: string[] }
  > = {
    assam: {
      title: `Assam Career 2026: Latest Govt Jobs & Vacancies in Assam | NE Career Hub`,
      description: `Get daily Assam Career updates & govt job notifications for 2026. Live alerts for APSC, ADRE Grade 3 & 4, SLPRB Assam Police, and NHM.`,
      keywords: [
        "assam career",
        "assam career 2026",
        "jobs in assam",
        "upcoming govt jobs in assam 2026",
        "12th pass jobs in assam govt",
        "10th pass jobs in assam",
        "APSC recruitment",
        "ADRE Grade 3",
        "SLPRB Assam Police",
      ],
    },
    "arunachal-pradesh": {
      title: `Arunachal Pradesh Govt Jobs 2026: APPSC & APSSB Alerts | NE Career Hub`,
      description: `Track active and upcoming Arunachal Pradesh government jobs for 2026. Official updates for APSSB, APPSC, and AP Police notifications.`,
      keywords: [
        "Arunachal Pradesh govt jobs 2026",
        "APSSB recruitment",
        "APPSC jobs",
        "jobs in itanagar",
        "APST domicile jobs",
      ],
    },
    meghalaya: {
      title: `Meghalaya Govt Jobs 2026: MPSC & Shillong Vacancies | NE Career Hub`,
      description: `Latest active and upcoming Meghalaya government job notifications for 2026. Covers MPSC gazetted vacancies, DSC district posts, and Shillong job alerts.`,
      keywords: [
        "Meghalaya govt jobs 2026",
        "MPSC recruitment",
        "mpsc shillong",
        "jobs in shillong",
        "DSC Meghalaya jobs",
        "Meghalaya Police recruitment",
      ],
    },
    nagaland: {
      title: `Nagaland Govt Jobs 2026: NPSC & NSSB Recruitment | NE Career Hub`,
      description: `Find active and upcoming Nagaland government jobs for 2026. Direct alerts for NPSC CESE, NSSB Grade 3/4, and Kohima job openings.`,
      keywords: [
        "Nagaland govt jobs 2026",
        "NPSC recruitment",
        "NPSC CESE",
        "NSSB Nagaland jobs",
        "jobs in kohima",
      ],
    },
    manipur: {
      title: `Manipur Govt Jobs 2026: MPSC & Imphal Vacancies | NE Career Hub`,
      description: `Track upcoming Manipur government job notifications for 2026. Live updates for MPSC, MSSC Group C, Imphal vacancies, and Manipur Police roles.`,
      keywords: [
        "Manipur govt jobs 2026",
        "MPSC manipur",
        "MPSC recruitment",
        "job in imphal",
        "MSSC Manipur jobs",
      ],
    },
    mizoram: {
      title: `Mizoram Govt Jobs 2026: MPSC & Aizawl Vacancies | NE Career Hub`,
      description: `Discover active and upcoming Mizoram government jobs for 2026. Official updates for MPSC Circle Officer, Sub-Inspector, and Aizawl health sector posts.`,
      keywords: [
        "Mizoram govt jobs 2026",
        "MPSC mizoram",
        "Mizoram PSC recruitment",
        "job in aizawl",
      ],
    },
    tripura: {
      title: `Tripura Job Notification 2026: TPSC, JRBT & Govt Vacancies | NE Career Hub`,
      description: `Your central hub for upcoming Tripura job notifications in 2026. Daily updates for TPSC Civil Services, JRBT Group B/C, and TRBT teachers.`,
      keywords: [
        "tripura job notification 2026",
        "Tripura govt jobs 2026",
        "new job in tripura",
        "TPSC recruitment",
        "JRBT Tripura jobs",
      ],
    },
    sikkim: {
      title: `Sikkim Govt Jobs 2026: SPSC & Gangtok Vacancies | NE Career Hub`,
      description: `Track active and upcoming Sikkim government jobs for 2026. Daily notifications for SPSC administrative, medical, and SSTRB teaching vacancies.`,
      keywords: [
        "Sikkim govt jobs 2026",
        "SPSC sikkim",
        "SPSC recruitment",
        "gangtok job vacancy",
      ],
    },
  };

  return (
    stateData[state] ?? {
      title: `${stateName} Govt Jobs 2026: Latest & Upcoming | NE Career Hub`,
      description: `Find active and upcoming ${stateName} government job notifications updated daily. Apply for state recruitment boards, police, and PSC openings.`,
      keywords: [`${stateName} govt jobs`, `${stateName} government jobs`],
    }
  );
}
