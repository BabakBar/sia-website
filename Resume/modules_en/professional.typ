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
    [Own the architecture of a global Salesforce–SAP–Databricks integration platform on Azure serving 57 countries; lead a team of 6 across the USA, Germany, India and Malaysia plus an external delivery partner],
    [Set security standards across Azure and Databricks: identity-first access, least privilege, secrets hygiene, ISO 27001 audit readiness],
    [Built resilience into business-critical CRM data through backup and recovery, incident response and blameless post-mortems],
    [Own platform cost and engineering practice: introduced FinOps with AI/LLM cost attribution, drive Terraform IaC on Azure Verified Modules and lead the team's move to GitHub and Copilot],
  ),
)

// Continental AG - Cloud Engineer
#cv-entry(
  title: [Cloud Engineer],
  society: [Continental AG - OESL],
  date: [07/2025 – 05/2026],
  location: [Hannover, Germany],
  description: list(
    [Architected Azure Databricks platform (dev+prod) for a 13-person Data/Analytics team; Terraform-built secure baseline (VNet injection, private endpoints, NSGs, Unity Catalog) for repeatable, auditable AI/ML deployments],
    [Automated SFTP credential rotation for 3 plants (Azure Automation, Key Vault); shipped a CMDB microservice (5 Azure Functions)],
  ),
)

// Continental AG - IT Systems Engineer
#cv-entry(
  title: [IT Systems Engineer],
  society: [Continental AG],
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
