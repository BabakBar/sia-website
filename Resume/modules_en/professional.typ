// Professional Experience
#import "@preview/brilliant-cv:3.1.1": cv-section, cv-entry

#cv-section("Professional Experience")

// Continental AG - Cloud Architect (Current Role)
#cv-entry(
  title: [Cloud Architect],
  society: [Continental AG - CRM IT],
  date: [06/2026 – Present],
  location: [Hannover, Germany],
  description: list(
    [Own the end-to-end architecture of a global Salesforce–Azure–SAP integration platform (APIs, event-driven integration, Databricks); lead a team of 6 across the USA, Germany, India and Malaysia],
    [Own security and compliance architecture: ISO 27001 controls, workload identities, secrets governance from code to runtime],
    [Drive the modernization strategy and advise leadership on architecture, cost and tooling decisions: Terraform on Azure Verified Modules, GitHub, AI-assisted engineering],
    [Own platform cost and reliability: introduced FinOps across Azure, Databricks and AI/LLM services; lead root-cause analysis of cross-platform incidents],
  ),
)

// Continental AG - Cloud Engineer
#cv-entry(
  title: [Cloud Engineer],
  society: [Continental AG - OESL],
  date: [07/2025 – 05/2026],
  location: [Hannover, Germany],
  description: list(
    [Architected the Azure Databricks platform (dev and prod) for a 13-person data team; its Terraform-defined secure baseline (VNet injection, private endpoints, NSGs, Unity Catalog) made AI/ML deployments repeatable and auditable],
    [Automated SFTP credential rotation at 3 plants, replacing a manual process; built a CMDB service for asset compliance],
  ),
)

// Continental AG - IT Systems Engineer
#cv-entry(
  title: [IT Systems Engineer],
  society: [Continental AG - Automotive - R&D],
  date: [09/2022 – 06/2025],
  location: [Germany & Mexico],
  description: list(
    [Automated daily Talent Matching pipeline (56 countries, 70k+ employee records): Python on AWS Lambda from SuccessFactors],
    [Built ML for Tires R&D (Virtual Lab: 150+ models, 10k+ lab tests) and RAG for planning; led UAT readiness for SAP PP/IBP/APO rollouts],
  ),
)

// TechTalent-Lab - AI Researcher
#cv-entry(
  title: [AI Researcher (Part-time)],
  society: [TechTalent-Lab – UPC],
  date: [12/2020 – 02/2022],
  location: [Barcelona, Spain],
  description: list(
    [Deployed conversational AI for PhD program inquiries across 4 Spanish universities (DialogFlow on GCP: Cloud Functions)],
  ),
)

// FANAP - Software Implementation Expert
#cv-entry(
  title: [Software Implementation Expert],
  society: [FANAP ICT],
  date: [07/2018 – 09/2020],
  location: [Tehran, Iran],
  description: list(
    [Implemented ERP Supply Chain module for MIDHCO mining (7,000+ employees), incl. integration and data migration],
  ),
)
