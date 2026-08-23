window.MAP4_DATA = {
  "nodes": [
    {
      "id": "voters",
      "label": "County voters",
      "type": "civic",
      "pathway": "governance",
      "desc": "Elect Cumberland County commissioners."
    },
    {
      "id": "commissioners",
      "label": "County Commissioners",
      "type": "government",
      "pathway": "governance",
      "desc": "Current county executive/administrative hub."
    },
    {
      "id": "neiderer",
      "label": "Kelly Neiderer",
      "type": "government",
      "pathway": "governance",
      "desc": "Current commissioner; liaison roles connect county government to planning, economic development, transportation and other bodies."
    },
    {
      "id": "caedc",
      "label": "CAEDC",
      "type": "economic",
      "pathway": "governance",
      "desc": "County-chartered economic-development and tourism organization."
    },
    {
      "id": "ccida",
      "label": "CCIDA",
      "type": "economic",
      "pathway": "governance",
      "desc": "Cumberland County Industrial Development Authority; financing and grant-management public instrumentality."
    },
    {
      "id": "planning",
      "label": "County Planning",
      "type": "government",
      "pathway": "governance",
      "desc": "County subdivision, land-development and ordinance review."
    },
    {
      "id": "private",
      "label": "Private-sector network",
      "type": "economic",
      "pathway": "governance",
      "desc": "Law, real estate, banking, engineering, manufacturing, tourism and development organizations interacting with public economic-development institutions."
    },
    {
      "id": "capital",
      "label": "Developers / capital",
      "type": "developer",
      "pathway": "project",
      "desc": "Financing, land control and developer organization."
    },
    {
      "id": "padcp",
      "label": "PA Data Center Partners",
      "type": "developer",
      "pathway": "project",
      "desc": "Publicly announced PAX-1 joint-venture participant."
    },
    {
      "id": "powerhouse",
      "label": "PowerHouse Data Centers",
      "type": "developer",
      "pathway": "project",
      "desc": "Publicly announced PAX-1 joint-venture participant."
    },
    {
      "id": "pax",
      "label": "PAX-1",
      "type": "developer",
      "pathway": "project",
      "desc": "Pennsylvania Digital / PAX-1 data-center development in Middlesex Township."
    },
    {
      "id": "middlesex",
      "label": "Middlesex Township",
      "type": "government",
      "pathway": "project",
      "desc": "Primary municipal zoning and land-development authority."
    },
    {
      "id": "mma",
      "label": "Municipal Authority",
      "type": "infrastructure",
      "pathway": "project",
      "desc": "Middlesex water/sewer governance node."
    },
    {
      "id": "water",
      "label": "Water / sewer",
      "type": "infrastructure",
      "pathway": "project",
      "desc": "Public water and sewer infrastructure and capacity."
    },
    {
      "id": "power",
      "label": "Power / substations",
      "type": "infrastructure",
      "pathway": "project",
      "desc": "Electrical infrastructure required to serve PAX-1."
    },
    {
      "id": "countyreview",
      "label": "County plan review",
      "type": "government",
      "pathway": "project",
      "desc": "County review of PAX-1 subdivision and land-development phases."
    },
    {
      "id": "benefits",
      "label": "Community benefits",
      "type": "economic",
      "pathway": "project",
      "desc": "Proposed negotiated public-benefit commitments; completion status must be verified."
    },
    {
      "id": "residents",
      "label": "Residents / opposition",
      "type": "civic",
      "pathway": "oversight",
      "desc": "Public participation, advocacy and organized opposition."
    },
    {
      "id": "courts",
      "label": "Courts / appeals",
      "type": "civic",
      "pathway": "oversight",
      "desc": "Judicial and administrative oversight."
    },
    {
      "id": "ghar_pac",
      "label": "Greater Harrisburg Assn. of Realtors PAC",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Political action committee associated with the regional real-estate trade association."
    },
    {
      "id": "pa_prosperity",
      "label": "Pennsylvania Prosperity PAC",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Pennsylvania political committee appearing in campaign-finance records connected to Cumberland County committees."
    },
    {
      "id": "kelly_nate",
      "label": "Kelly and Nate for Cumberland",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Campaign committee associated with the 2023 Cumberland County commissioner race."
    },
    {
      "id": "kelly_campaign",
      "label": "Kelly Neiderer Campaign",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Campaign committee associated with Kelly Neiderer."
    },
    {
      "id": "foschi_campaign",
      "label": "Jean Marie Foschi",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Campaign-finance recipient record associated with Jean Foschi."
    },
    {
      "id": "cc_rep",
      "label": "Cumberland County Republican Committee",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "County political party committee appearing in Pennsylvania campaign-finance data aggregations."
    },
    {
      "id": "campaign_filings",
      "label": "Campaign-finance filings",
      "type": "government",
      "pathway": "campaign",
      "desc": "County/PA disclosure records used to verify campaign receipts, expenditures, dates and filer identities."
    },
    {
      "id": "parcels",
      "label": "Parcels / land ownership",
      "type": "land",
      "pathway": "land",
      "desc": "Parcel, deed, assessed-value and ownership-history layer."
    },
    {
      "id": "corp_registry",
      "label": "Corporate ownership resolver",
      "type": "economic",
      "pathway": "land",
      "desc": "LLC, parent-company and officer resolution layer."
    },
    {
      "id": "contracts",
      "label": "Contracts / procurement",
      "type": "economic",
      "pathway": "governance",
      "desc": "Government vendor, award, contract, amendment and payment layer."
    },
    {
      "id": "lobbying",
      "label": "Lobbying / advocacy",
      "type": "campaign",
      "pathway": "campaign",
      "desc": "Registered lobbying and issue-advocacy layer."
    },
    {
      "id": "pjm",
      "label": "PJM / grid interconnection",
      "type": "infrastructure",
      "pathway": "project",
      "desc": "Regional electric interconnection and transmission layer."
    }
  ],
  "edges": [
    {
      "id": "R001",
      "source": "voters",
      "target": "commissioners",
      "grade": "B",
      "pathway": "governance",
      "relationship": "elect",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing democratic authority",
      "evidence": "primary",
      "verified": true,
      "desc": "Voters elect the county commissioners.",
      "sources": [
        {
          "title": "Cumberland County Board of Commissioners",
          "url": "https://www.cumberlandcountypa.gov/27/Board-of-Commissioners",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R002",
      "source": "commissioners",
      "target": "caedc",
      "grade": "B",
      "pathway": "governance",
      "relationship": "appoint / governance connection",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing",
      "evidence": "primary",
      "verified": true,
      "desc": "CAEDC governance is connected to the county through commissioner appointments and representation.",
      "sources": [
        {
          "title": "CAEDC leadership / board",
          "url": "https://cumberlandbusiness.com/about-us/leadership-board/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R003",
      "source": "commissioners",
      "target": "planning",
      "grade": "B",
      "pathway": "governance",
      "relationship": "appointment / liaison",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing",
      "evidence": "primary",
      "verified": true,
      "desc": "Commissioners connect formally to county planning through appointments and liaison assignments.",
      "sources": [
        {
          "title": "Commissioner liaison meetings",
          "url": "https://www.cumberlandcountypa.gov/4561/Commissioner-Liaison-Meetings",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R004",
      "source": "neiderer",
      "target": "caedc",
      "grade": "B",
      "pathway": "governance",
      "relationship": "liaison / board connection",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing",
      "evidence": "primary",
      "verified": true,
      "desc": "Commissioner Neiderer is a high-connectivity governance node through formal liaison/board roles.",
      "sources": [
        {
          "title": "Commissioner liaison meetings",
          "url": "https://www.cumberlandcountypa.gov/4561/Commissioner-Liaison-Meetings",
          "type": "primary"
        },
        {
          "title": "CAEDC board",
          "url": "https://cumberlandbusiness.com/about-us/leadership-board/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R005",
      "source": "caedc",
      "target": "ccida",
      "grade": "B",
      "pathway": "governance",
      "relationship": "public-private development partnership",
      "date": "2025",
      "amount": 7000000,
      "amount_type": "grant administration (approx.)",
      "decision": "CAEDC administered nearly $7M in grant funding in 2025",
      "evidence": "primary",
      "verified": true,
      "desc": "CAEDC and CCIDA operate in close cooperation; CAEDC reported nearly $7M in 2025 grant administration.",
      "sources": [
        {
          "title": "CAEDC 2025 annual report highlights",
          "url": "https://cumberlandbusiness.com/2025-a-year-of-growth-in-cumberland-county/",
          "type": "primary"
        },
        {
          "title": "CCIDA overview",
          "url": "https://cumberlandbusiness.com/about-us/industrial-development-authority/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R006",
      "source": "caedc",
      "target": "private",
      "grade": "B",
      "pathway": "governance",
      "relationship": "development services / financing network",
      "date": "2025",
      "amount": 7300000,
      "amount_type": "economic impact via grants and loans",
      "decision": "reported 2025 impact",
      "evidence": "primary",
      "verified": true,
      "desc": "CAEDC reports $7.3M in economic impact through grant and loan activities and provides development/financing connections.",
      "sources": [
        {
          "title": "CAEDC 2025 annual report highlights",
          "url": "https://cumberlandbusiness.com/2025-a-year-of-growth-in-cumberland-county/",
          "type": "primary"
        },
        {
          "title": "CAEDC services",
          "url": "https://cumberlandbusiness.com/our-services/overview/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R007",
      "source": "private",
      "target": "commissioners",
      "grade": "D",
      "pathway": "governance",
      "relationship": "campaign-finance research lead",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "not established",
      "evidence": "unverified",
      "verified": false,
      "desc": "No donor-to-official relationship is asserted here. Candidate reports must be extracted and matched before promotion above Grade D.",
      "sources": [
        {
          "title": "County campaign finance reporting",
          "url": "https://www.cumberlandcountypa.gov/1898/Campaign-Finance-Reporting",
          "type": "primary"
        }
      ],
      "confidence": "Unverified",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R010",
      "source": "capital",
      "target": "padcp",
      "grade": "A",
      "pathway": "project",
      "relationship": "development capital / project entity",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "project organization",
      "evidence": "verified",
      "verified": true,
      "desc": "Development capital is organized through the project entities.",
      "sources": [],
      "confidence": "Corroborated",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R011",
      "source": "padcp",
      "target": "powerhouse",
      "grade": "A",
      "pathway": "project",
      "relationship": "joint venture",
      "date": "2025",
      "amount": 15000000000,
      "amount_type": "announced total project investment",
      "decision": "joint venture announced",
      "evidence": "primary",
      "verified": true,
      "desc": "Pennsylvania Data Center Partners and PowerHouse publicly announced the PAX-1 joint venture and described an approximately $15B project.",
      "sources": [
        {
          "title": "PowerHouse PAX-1 announcement",
          "url": "https://www.powerhousedata.com/news/pennsylvania-data-center-partners-and-powerhouse-data-centers-launch-joint-venture-to-build-next-gen-1-35-gw-hyperscale-data-center-campus-in-carlisle-pennsylvania",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R012",
      "source": "powerhouse",
      "target": "pax",
      "grade": "A",
      "pathway": "project",
      "relationship": "project development",
      "date": "2025",
      "amount": null,
      "amount_type": "",
      "decision": "development announced",
      "evidence": "primary",
      "verified": true,
      "desc": "PowerHouse is publicly identified as a PAX-1 development partner.",
      "sources": [
        {
          "title": "PowerHouse PAX-1 announcement",
          "url": "https://www.powerhousedata.com/news/pennsylvania-data-center-partners-and-powerhouse-data-centers-launch-joint-venture-to-build-next-gen-1-35-gw-hyperscale-data-center-campus-in-carlisle-pennsylvania",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Infrastructure",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R013",
      "source": "pax",
      "target": "countyreview",
      "grade": "C",
      "pathway": "project",
      "relationship": "Phase 1A final land-development review",
      "date": "2026-02-19",
      "amount": null,
      "amount_type": "",
      "decision": "county review issued",
      "evidence": "primary",
      "verified": true,
      "desc": "County docket lists PAX-1 Phase 1A final land-development review, dated February 19, 2026.",
      "sources": [
        {
          "title": "PAX-1 Phase 1A county review",
          "url": "https://www.cumberlandcountypa.gov/DocumentCenter/View/54936/Pennsylvania-Digital-PAX-1-Phase-1A-Final-LD-Review-Report-2026-02-19",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R014",
      "source": "pax",
      "target": "countyreview",
      "grade": "C",
      "pathway": "project",
      "relationship": "final subdivision review",
      "date": "2026-03-05",
      "amount": null,
      "amount_type": "",
      "decision": "county review issued",
      "evidence": "primary",
      "verified": true,
      "desc": "County docket lists PAX-1 final subdivision review dated March 5, 2026.",
      "sources": [
        {
          "title": "PAX-1 final subdivision county review",
          "url": "https://www.cumberlandcountypa.gov/DocumentCenter/View/54948/Pennsylvania-Digital-PAX-1-Final-SD-Review-Report-2026-03-05",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R015",
      "source": "pax",
      "target": "countyreview",
      "grade": "C",
      "pathway": "project",
      "relationship": "Phase 1C preliminary review",
      "date": "2026-04-23",
      "amount": null,
      "amount_type": "",
      "decision": "county review issued",
      "evidence": "primary",
      "verified": true,
      "desc": "County docket lists Phase 1C preliminary land-development review dated April 23, 2026.",
      "sources": [
        {
          "title": "2026 county planning docket",
          "url": "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R016",
      "source": "pax",
      "target": "countyreview",
      "grade": "C",
      "pathway": "project",
      "relationship": "Phase 1B final review",
      "date": "2026-05-20",
      "amount": null,
      "amount_type": "",
      "decision": "county review issued",
      "evidence": "primary",
      "verified": true,
      "desc": "County docket lists Phase 1B final land-development review dated May 20, 2026.",
      "sources": [
        {
          "title": "2026 county planning docket",
          "url": "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R017",
      "source": "pax",
      "target": "countyreview",
      "grade": "C",
      "pathway": "project",
      "relationship": "Phase 1C final review",
      "date": "2026-07-20",
      "amount": null,
      "amount_type": "",
      "decision": "county review issued",
      "evidence": "primary",
      "verified": true,
      "desc": "County docket lists Phase 1C final land-development review dated July 20, 2026.",
      "sources": [
        {
          "title": "2026 county planning docket",
          "url": "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R018",
      "source": "pax",
      "target": "power",
      "grade": "C",
      "pathway": "project",
      "relationship": "electrical infrastructure",
      "date": "2026-02-19",
      "amount": null,
      "amount_type": "",
      "decision": "documented in project review",
      "evidence": "primary",
      "verified": true,
      "desc": "County project review materials identify substation/electrical infrastructure associated with the campus.",
      "sources": [
        {
          "title": "PAX-1 Phase 1A county review",
          "url": "https://www.cumberlandcountypa.gov/DocumentCenter/View/54936/Pennsylvania-Digital-PAX-1-Phase-1A-Final-LD-Review-Report-2026-02-19",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R019",
      "source": "middlesex",
      "target": "mma",
      "grade": "B",
      "pathway": "project",
      "relationship": "appointment / governance",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing",
      "evidence": "primary",
      "verified": true,
      "desc": "Township supervisors appoint municipal authority governance.",
      "sources": [
        {
          "title": "Middlesex boards",
          "url": "https://middlesextwp.com/departments/boards/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R020",
      "source": "mma",
      "target": "water",
      "grade": "B",
      "pathway": "project",
      "relationship": "water/sewer governance",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "ongoing infrastructure authority",
      "evidence": "primary",
      "verified": true,
      "desc": "Municipal authority is the water/sewer governance node in the project pathway.",
      "sources": [
        {
          "title": "Middlesex boards",
          "url": "https://middlesextwp.com/departments/boards/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R021",
      "source": "pax",
      "target": "middlesex",
      "grade": "C",
      "pathway": "project",
      "relationship": "zoning / land-development process",
      "date": "2025-09-03",
      "amount": null,
      "amount_type": "",
      "decision": "township zoning ordinance enacted; project continues through land-development process",
      "evidence": "primary",
      "verified": true,
      "desc": "Middlesex lists its zoning ordinance and data-center-related municipal process on its official site.",
      "sources": [
        {
          "title": "Middlesex Township official site",
          "url": "https://middlesextwp.com/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R022",
      "source": "pax",
      "target": "water",
      "grade": "A",
      "pathway": "project",
      "relationship": "reported water/sewer agreement",
      "date": "2026",
      "amount": 14100000,
      "amount_type": "reported agreement value",
      "decision": "secondary-source reported; primary signed contract still needed",
      "evidence": "verified",
      "verified": true,
      "desc": "A $14.1M water/sewer relationship has been reported, but the signed primary agreement should be added before treating contract terms as definitive.",
      "sources": [
        {
          "title": "Reported Middlesex water/sewer agreement",
          "url": "https://www.commondreams.org/news/data-center-pennsylvania-town",
          "type": "secondary"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Infrastructure",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R023",
      "source": "pax",
      "target": "benefits",
      "grade": "A",
      "pathway": "project",
      "relationship": "proposed community-benefit commitment",
      "date": "2026",
      "amount": 12000000,
      "amount_type": "proposed community-benefit amount",
      "decision": "proposal / negotiation; not recorded here as paid",
      "evidence": "verified",
      "verified": true,
      "desc": "A roughly $12M community-benefit proposal was publicly described; this database does not characterize it as a completed payment.",
      "sources": [
        {
          "title": "FOX43 community benefit report",
          "url": "https://www.fox43.com/article/news/local/cumberland-county/middlesex-township-outlines-proposed-community-benefit-agreement-with-pax-1-data-center-developers/521-f4880e77-fc1a-4784-a398-21b579f1ec72",
          "type": "secondary"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R024",
      "source": "residents",
      "target": "middlesex",
      "grade": "C",
      "pathway": "oversight",
      "relationship": "public participation",
      "date": "2026-08-19",
      "amount": null,
      "amount_type": "",
      "decision": "special meeting scheduled",
      "evidence": "primary",
      "verified": true,
      "desc": "Middlesex posted a special Board of Supervisors meeting for August 19, 2026 at Middlesex Elementary School.",
      "sources": [
        {
          "title": "Middlesex Township official site",
          "url": "https://middlesextwp.com/",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Institutional / Governance",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R025",
      "source": "residents",
      "target": "courts",
      "grade": "C",
      "pathway": "oversight",
      "relationship": "legal / administrative challenges",
      "date": "2026",
      "amount": null,
      "amount_type": "",
      "decision": "reported litigation/appeals; merits not adjudicated here",
      "evidence": "verified",
      "verified": true,
      "desc": "Organized opponents report court and administrative challenges. Their substantive allegations are not treated as proven facts by this map.",
      "sources": [
        {
          "title": "Stop PAX-1 legal challenges",
          "url": "https://stoppax1.com/legal-challenges",
          "type": "advocacy"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Litigation / Oversight",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "R026",
      "source": "courts",
      "target": "pax",
      "grade": "C",
      "pathway": "oversight",
      "relationship": "judicial / administrative review",
      "date": "2026",
      "amount": null,
      "amount_type": "",
      "decision": "oversight pathway active/reported",
      "evidence": "verified",
      "verified": true,
      "desc": "Court and administrative proceedings operate as an external check on contested project decisions.",
      "sources": [
        {
          "title": "Stop PAX-1 legal challenges",
          "url": "https://stoppax1.com/legal-challenges",
          "type": "advocacy"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Regulatory / Land Use",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF001",
      "source": "ghar_pac",
      "target": "foschi_campaign",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "campaign payment / contribution",
      "date": "",
      "amount": 4500,
      "amount_type": "reported cumulative payment",
      "decision": "campaign-finance relationship only; no causal inference",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA reports $4,500 in payments from the Greater Harrisburg Association of Realtors PAC to Jean Marie Foschi.",
      "industry": "real estate",
      "recipient_type": "candidate/campaign",
      "later_decision_link": "none asserted",
      "sources": [
        {
          "title": "Transparency USA \u2014 Greater Harrisburg Association of Realtors PAC",
          "url": "https://www.transparencyusa.org/pa/committee/greater-harrisburg-association-of-realtorsr-pac-2007037",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF002",
      "source": "ghar_pac",
      "target": "kelly_campaign",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "campaign payment / contribution",
      "date": "",
      "amount": 2500,
      "amount_type": "reported cumulative payment",
      "decision": "campaign-finance relationship only; no causal inference",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA reports $2,500 in payments from the Greater Harrisburg Association of Realtors PAC to the Kelly Neiderer Campaign.",
      "industry": "real estate",
      "recipient_type": "campaign committee",
      "later_decision_link": "none asserted",
      "sources": [
        {
          "title": "Transparency USA \u2014 Greater Harrisburg Association of Realtors PAC",
          "url": "https://www.transparencyusa.org/pa/committee/greater-harrisburg-association-of-realtorsr-pac-2007037",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF003",
      "source": "pa_prosperity",
      "target": "kelly_nate",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "campaign payment",
      "date": "2023-04-17",
      "amount": 10000,
      "amount_type": "reported transaction",
      "decision": "campaign-finance relationship only; predates current PAX-1 review milestones",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA lists a $10,000 Pennsylvania Prosperity PAC payment to Kelly and Nate for Cumberland dated April 17, 2023.",
      "industry": "political committee",
      "recipient_type": "campaign committee",
      "later_decision_link": "chronology only",
      "sources": [
        {
          "title": "Transparency USA \u2014 Pennsylvania Prosperity PAC payments",
          "url": "https://www.transparencyusa.org/pa/committee/pennsylvania-prosperity-pac-pac-20150216/payments?cycle=2017-to-now",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF004",
      "source": "pa_prosperity",
      "target": "kelly_nate",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "campaign payment",
      "date": "2023-04-28",
      "amount": 15000,
      "amount_type": "reported transaction",
      "decision": "campaign-finance relationship only; predates current PAX-1 review milestones",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA lists a $15,000 Pennsylvania Prosperity PAC payment to Kelly and Nate for Cumberland dated April 28, 2023.",
      "industry": "political committee",
      "recipient_type": "campaign committee",
      "later_decision_link": "chronology only",
      "sources": [
        {
          "title": "Transparency USA \u2014 Pennsylvania Prosperity PAC payments",
          "url": "https://www.transparencyusa.org/pa/committee/pennsylvania-prosperity-pac-pac-20150216/payments?cycle=2017-to-now",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF005",
      "source": "kelly_nate",
      "target": "cc_rep",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "committee-to-committee contributions",
      "date": "",
      "amount": 65967.95,
      "amount_type": "reported cumulative contributions",
      "decision": "party-committee financial relationship; no project-decision inference",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA reports approximately $65,967.95 in cumulative contributions from Kelly and Nate for Cumberland to the Cumberland County Republican Committee in the displayed cycle.",
      "industry": "political committee",
      "recipient_type": "party committee",
      "later_decision_link": "none asserted",
      "sources": [
        {
          "title": "Transparency USA \u2014 Cumberland County Republican Committee",
          "url": "https://www.transparencyusa.org/pa/committee/cumberland-co-rep-com-pac-8000392",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF006",
      "source": "kelly_campaign",
      "target": "cc_rep",
      "grade": "A",
      "pathway": "campaign",
      "relationship": "committee-to-committee contributions",
      "date": "",
      "amount": 13250,
      "amount_type": "reported cumulative contributions",
      "decision": "party-committee financial relationship; no project-decision inference",
      "evidence": "secondary",
      "verified": true,
      "desc": "Transparency USA reports $13,250 in contributions from the Kelly Neiderer Campaign to the Cumberland County Republican Committee in the displayed cycle.",
      "industry": "political committee",
      "recipient_type": "party committee",
      "later_decision_link": "none asserted",
      "sources": [
        {
          "title": "Transparency USA \u2014 Kelly Neiderer Campaign contributor profile",
          "url": "https://www.transparencyusa.org/pa/contributor/kelly-neiderer-campaign",
          "type": "secondary"
        }
      ],
      "confidence": "Secondary",
      "relationship_type": "Financial / Commercial",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF007",
      "source": "campaign_filings",
      "target": "kelly_campaign",
      "grade": "B",
      "pathway": "campaign",
      "relationship": "disclosure system",
      "date": "2026",
      "amount": null,
      "amount_type": "",
      "decision": "county filing deadlines and reports govern local campaign-finance disclosure",
      "evidence": "primary",
      "verified": true,
      "desc": "Cumberland County publishes campaign-finance filing requirements and 2026 deadlines for local candidates and committees.",
      "industry": "government disclosure",
      "recipient_type": "campaign committee",
      "later_decision_link": "not applicable",
      "sources": [
        {
          "title": "Cumberland County Campaign Finance Reporting",
          "url": "https://www.cumberlandcountypa.gov/1898/Campaign-Finance-Reporting",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF008",
      "source": "kelly_campaign",
      "target": "neiderer",
      "grade": "B",
      "pathway": "campaign",
      "relationship": "candidate / committee association",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "identity/committee relationship",
      "evidence": "verified",
      "verified": true,
      "desc": "The campaign committee is associated with Kelly Neiderer; this edge does not indicate outside funding by itself.",
      "industry": "campaign",
      "recipient_type": "candidate",
      "later_decision_link": "not applicable",
      "sources": [
        {
          "title": "Transparency USA \u2014 Kelly Neiderer Campaign",
          "url": "https://www.transparencyusa.org/pa/payee/kelly-neiderer-campaign",
          "type": "secondary"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF009",
      "source": "foschi_campaign",
      "target": "commissioners",
      "grade": "B",
      "pathway": "campaign",
      "relationship": "candidate / current officeholder context",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "Jean Foschi is currently vice chairman of the Board of Commissioners",
      "evidence": "primary",
      "verified": true,
      "desc": "Jean Foschi is a current Cumberland County commissioner. This edge provides officeholder context only.",
      "industry": "government",
      "recipient_type": "officeholder",
      "later_decision_link": "context only",
      "sources": [
        {
          "title": "Cumberland County Board of Commissioners",
          "url": "https://www.cumberlandcountypa.gov/27/Board-of-Commissioners",
          "type": "primary"
        }
      ],
      "confidence": "Verified Primary",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "CF010",
      "source": "kelly_nate",
      "target": "neiderer",
      "grade": "B",
      "pathway": "campaign",
      "relationship": "candidate / committee context",
      "date": "2023",
      "amount": null,
      "amount_type": "",
      "decision": "campaign committee context only",
      "evidence": "verified",
      "verified": true,
      "desc": "Kelly and Nate for Cumberland is displayed in campaign-finance records associated with the 2023 Cumberland County political ecosystem. This database does not infer any project-specific quid pro quo.",
      "industry": "campaign",
      "recipient_type": "candidate context",
      "later_decision_link": "chronology only",
      "sources": [
        {
          "title": "Transparency USA \u2014 Kelly and Nate for Cumberland",
          "url": "https://www.transparencyusa.org/pa/payee/kelly-and-nate-for-cumberland",
          "type": "secondary"
        }
      ],
      "confidence": "Corroborated",
      "relationship_type": "Other",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "F001",
      "source": "pax",
      "target": "parcels",
      "grade": "D",
      "pathway": "land",
      "relationship": "parcel / deed research",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "research layer not yet populated",
      "evidence": "unverified",
      "verified": false,
      "desc": "Framework edge; add only after primary-record verification.",
      "sources": [],
      "confidence": "Unverified",
      "relationship_type": "Research Framework",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "F002",
      "source": "parcels",
      "target": "corp_registry",
      "grade": "D",
      "pathway": "land",
      "relationship": "entity resolution",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "research layer not yet populated",
      "evidence": "unverified",
      "verified": false,
      "desc": "Framework edge; add only after primary-record verification.",
      "sources": [],
      "confidence": "Unverified",
      "relationship_type": "Research Framework",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "F003",
      "source": "contracts",
      "target": "commissioners",
      "grade": "D",
      "pathway": "governance",
      "relationship": "procurement / contract overlay",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "research layer not yet populated",
      "evidence": "unverified",
      "verified": false,
      "desc": "Framework edge; add only after primary-record verification.",
      "sources": [],
      "confidence": "Unverified",
      "relationship_type": "Research Framework",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "F004",
      "source": "lobbying",
      "target": "commissioners",
      "grade": "D",
      "pathway": "campaign",
      "relationship": "lobbying / policy advocacy overlay",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "research layer not yet populated",
      "evidence": "unverified",
      "verified": false,
      "desc": "Framework edge; add only after primary-record verification.",
      "sources": [],
      "confidence": "Unverified",
      "relationship_type": "Research Framework",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    },
    {
      "id": "F005",
      "source": "power",
      "target": "pjm",
      "grade": "D",
      "pathway": "project",
      "relationship": "grid interconnection overlay",
      "date": "",
      "amount": null,
      "amount_type": "",
      "decision": "research layer not yet populated",
      "evidence": "unverified",
      "verified": false,
      "desc": "Framework edge; add only after primary-record verification.",
      "sources": [],
      "confidence": "Unverified",
      "relationship_type": "Research Framework",
      "retrieved_on": "2026-08-23",
      "causal_nexus": "Not established",
      "vote_status": "Unknown / not applicable",
      "filing_id": "",
      "parcel_id": "",
      "contract_id": ""
    }
  ],
  "events": [
    {
      "date": "2025-09-03",
      "title": "Middlesex zoning ordinance enacted",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official township record",
      "desc": "Middlesex lists its zoning ordinance as enacted September 3, 2025.",
      "sources": [
        "https://middlesextwp.com/"
      ]
    },
    {
      "date": "2025-12-10",
      "title": "County review: Heckman-Sunday Data Center Overlay",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county docket",
      "desc": "County ordinance-review docket records the Middlesex data-center overlay review.",
      "sources": [
        "https://www.cumberlandcountypa.gov/4893/Ordinance-Review-Comments"
      ]
    },
    {
      "date": "2026-02-19",
      "title": "PAX-1 Phase 1A final land-development review",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county review",
      "desc": "County planning review milestone for Phase 1A.",
      "sources": [
        "https://www.cumberlandcountypa.gov/DocumentCenter/View/54936/Pennsylvania-Digital-PAX-1-Phase-1A-Final-LD-Review-Report-2026-02-19"
      ]
    },
    {
      "date": "2026-03-05",
      "title": "PAX-1 final subdivision review",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county review",
      "desc": "County planning review milestone for final subdivision.",
      "sources": [
        "https://www.cumberlandcountypa.gov/DocumentCenter/View/54948/Pennsylvania-Digital-PAX-1-Final-SD-Review-Report-2026-03-05"
      ]
    },
    {
      "date": "2026-04-23",
      "title": "PAX-1 Phase 1C preliminary review",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county docket",
      "desc": "County docket milestone for Phase 1C preliminary land development.",
      "sources": [
        "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla"
      ]
    },
    {
      "date": "2026-05-20",
      "title": "PAX-1 Phase 1B final review",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county docket",
      "desc": "County docket milestone for Phase 1B final land development.",
      "sources": [
        "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla"
      ]
    },
    {
      "date": "2026-07-20",
      "title": "PAX-1 Phase 1C final review",
      "pathway": "project",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official county docket",
      "desc": "County docket milestone for Phase 1C final land development.",
      "sources": [
        "https://www.cumberlandcountypa.gov/4891/SubdivisionLand-Development-Comments-Pla"
      ]
    },
    {
      "date": "2026-08-19",
      "title": "Middlesex special Board of Supervisors meeting",
      "pathway": "oversight",
      "grade": "C",
      "amount": null,
      "amount_type": "",
      "status": "Official township notice",
      "desc": "Official township site posted a special meeting at Middlesex Elementary School.",
      "sources": [
        "https://middlesextwp.com/"
      ]
    },
    {
      "date": "2025",
      "title": "CAEDC reports 2025 economic-development results",
      "pathway": "governance",
      "grade": "A",
      "amount": 7300000,
      "amount_type": "economic impact via grants/loans",
      "status": "Organization annual report",
      "desc": "CAEDC reported $7.3M in economic impact through grant/loan activity and nearly $7M in grant administration.",
      "sources": [
        "https://cumberlandbusiness.com/2025-a-year-of-growth-in-cumberland-county/"
      ]
    },
    {
      "date": "2023-04-17",
      "title": "Pennsylvania Prosperity PAC \u2192 Kelly and Nate for Cumberland",
      "pathway": "campaign",
      "grade": "A",
      "amount": 10000,
      "amount_type": "reported campaign payment",
      "status": "Secondary campaign-finance aggregation",
      "desc": "Reported $10,000 transaction. This predates the 2026 PAX-1 county review timeline and is not treated as evidence of causation.",
      "sources": [
        "https://www.transparencyusa.org/pa/committee/pennsylvania-prosperity-pac-pac-20150216/payments?cycle=2017-to-now"
      ]
    },
    {
      "date": "2023-04-28",
      "title": "Pennsylvania Prosperity PAC \u2192 Kelly and Nate for Cumberland",
      "pathway": "campaign",
      "grade": "A",
      "amount": 15000,
      "amount_type": "reported campaign payment",
      "status": "Secondary campaign-finance aggregation",
      "desc": "Reported $15,000 transaction. Chronology is displayed without causal inference.",
      "sources": [
        "https://www.transparencyusa.org/pa/committee/pennsylvania-prosperity-pac-pac-20150216/payments?cycle=2017-to-now"
      ]
    },
    {
      "date": "2026-02-02",
      "title": "2025 Cumberland County annual campaign-finance report deadline",
      "pathway": "campaign",
      "grade": "B",
      "amount": null,
      "amount_type": "",
      "status": "Official county filing calendar",
      "desc": "County page lists February 2, 2026 as the deadline for the 2025 annual campaign-finance report.",
      "sources": [
        "https://www.cumberlandcountypa.gov/1898/Campaign-Finance-Reporting"
      ]
    },
    {
      "date": "2026-06-18",
      "title": "2026 thirty-day post-primary report deadline",
      "pathway": "campaign",
      "grade": "B",
      "amount": null,
      "amount_type": "",
      "status": "Official county filing calendar",
      "desc": "County campaign-finance page lists June 18, 2026 as the thirty-day post-primary filing deadline.",
      "sources": [
        "https://www.cumberlandcountypa.gov/1898/Campaign-Finance-Reporting"
      ]
    }
  ]
};
