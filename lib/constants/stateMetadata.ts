export function getStateMetadata(state: string, stateName: string | undefined) {
  const stateData: Record<
    string,
    { title: string; description: string; keywords: string[] }
  > = {
    assam: {
      title: `Latest & Upcoming Assam Govt Jobs 2026 – APSC, ADRE & SLPRB Alerts`,
      description: `Find active and upcoming Assam govt jobs 2026. Live updates for APSC Civil Services, ADRE Grade III/IV, SLPRB Police, and NHM notifications.`,
      keywords: [
        "Assam govt jobs 2026",
        "upcoming govt jobs in assam 2026",
        "APSC recruitment",
        "ADRE Grade III",
        "SLPRB Assam Police",
      ],
    },
    "arunachal-pradesh": {
      title: `Latest & Upcoming Arunachal Pradesh Govt Jobs 2026 – APSSB & APPSC`,
      description: `Track active and upcoming Arunachal Pradesh government jobs for 2026. APSSB Group C, APPSC, and AP Police notifications. Check APST domicile rules.`,
      keywords: [
        "Arunachal Pradesh govt jobs 2026",
        "APSSB recruitment",
        "APPSC jobs",
        "APST domicile jobs",
      ],
    },
    meghalaya: {
      title: `Latest & Upcoming Meghalaya Govt Jobs 2026 – MPSC & DSC Alerts`,
      description: `Latest active and upcoming Meghalaya government job notifications for 2026. Covers MPSC gazetted vacancies, DSC district posts, and Meghalaya Police.`,
      keywords: [
        "Meghalaya govt jobs 2026",
        "MPSC recruitment",
        "DSC Meghalaya jobs",
        "Meghalaya Police recruitment",
      ],
    },
    nagaland: {
      title: `Latest & Upcoming Nagaland Govt Jobs 2026 – NPSC & NSSB Openings`,
      description: `Find active and upcoming Nagaland government jobs for 2026. Updates on NPSC CESE, NSSB Grade 3/4, and Police posts with Indigenous Inhabitant quotas.`,
      keywords: [
        "Nagaland govt jobs 2026",
        "NPSC CESE recruitment",
        "NSSB Nagaland jobs",
        "Nagaland government jobs",
      ],
    },
    manipur: {
      title: `Latest & Upcoming Manipur Govt Jobs 2026 – MPSC & MSSC Vacancies`,
      description: `Track upcoming Manipur government job notifications for 2026. Live updates for MPSC, MSSC Group C, and Police roles. Manipuri language required for state posts.`,
      keywords: [
        "Manipur govt jobs 2026",
        "MPSC recruitment",
        "MSSC Manipur jobs",
        "Manipur government jobs",
      ],
    },
    mizoram: {
      title: `Latest & Upcoming Mizoram Govt Jobs 2026 – MPSC & Police Alerts`,
      description: `Discover active and upcoming Mizoram government jobs for 2026. Official updates for MPSC Circle Officer, Sub-Inspector, and NHM health sector vacancies.`,
      keywords: [
        "Mizoram govt jobs 2026",
        "Mizoram PSC recruitment",
        "Mizoram government jobs",
      ],
    },
    tripura: {
      title: `Latest & Upcoming Tripura Govt Jobs 2026 – TPSC & JRBT Alerts`,
      description: `Your central hub for upcoming Tripura government job notifications in 2026. Daily updates for TPSC Civil Services, JRBT Group B/C, and TRBT teachers.`,
      keywords: [
        "Tripura govt jobs 2026",
        "tripura job notification 2026",
        "TPSC recruitment",
        "JRBT Tripura jobs",
      ],
    },
    sikkim: {
      title: `Latest & Upcoming Sikkim Govt Jobs 2026 – SPSC & SSTRB Portal`,
      description: `Track active and upcoming Sikkim government jobs for 2026. Daily notifications for SPSC administrative, medical, and SSTRB teaching vacancies.`,
      keywords: [
        "Sikkim govt jobs 2026",
        "SPSC recruitment",
        "Sikkim government jobs",
      ],
    },
  };

  return (
    stateData[state] ?? {
      title: `Latest & Upcoming ${stateName} Govt Jobs 2026 | Active Vacancies`,
      description: `Find active and upcoming ${stateName} government job notifications updated daily. Apply for state recruitment boards, police, and PSC openings.`,
      keywords: [`${stateName} govt jobs`, `${stateName} government jobs`],
    }
  );
}
