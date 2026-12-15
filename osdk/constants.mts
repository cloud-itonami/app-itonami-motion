export const REPO_FULL_NAME = "cloud-itonami/app-itonami-motion" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-motion-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gftdmotionactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMotion" as const;
export const ONTOLOGY_DISPLAY_NAME = "Motion Generation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the gftd-motion-actor pipeline: persona-driven motion clip generation via sealed-intelligence tournament, murakumo async fleet submission, governor containment, and append-only ledger gov" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gftd-motion-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PersonaProfile": "entityId",
  "MotionClip": "entityId",
  "GenerationJob": "entityId",
  "LedgerEntry": "entityId",
  "GovernorPolicy": "entityId",
  "SiblingActor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-generation-job": {
    "objectType": "GenerationJob",
    "primaryKey": "entityId"
  },
  "approve-motion-clip": {
    "objectType": "MotionClip",
    "primaryKey": "entityId"
  },
  "reject-motion-clip": {
    "objectType": "MotionClip",
    "primaryKey": "entityId"
  },
  "register-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "register-sibling-actor": {
    "objectType": "SiblingActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
