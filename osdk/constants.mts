export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4330" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-433-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.buildingcompletionfinishing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4330" as const;
export const ONTOLOGY_DISPLAY_NAME = "Building Completion & Finishing Operations" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 4330 building-completion and finishing projects, governing proposals, governor gates, hazard surveys, and phase tracking without holding trade-equipment or st" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/building-completion-finishing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FinishingProject": "entityId",
  "FinishingProposal": "entityId",
  "HazmatSurvey": "entityId",
  "FinishingPhase": "entityId",
  "GovernorGate": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-finishing-proposal": {
    "objectType": "FinishingProposal",
    "primaryKey": "entityId"
  },
  "evaluate-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "record-hazmat-survey": {
    "objectType": "HazmatSurvey",
    "primaryKey": "entityId"
  },
  "transition-finishing-phase": {
    "objectType": "FinishingPhase",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
