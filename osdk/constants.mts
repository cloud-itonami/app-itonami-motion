export const REPO_FULL_NAME = "cloud-itonami/app-itonami-motion" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-motion-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimotionactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMotion" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Motion Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the gftd-motion-actor pipeline: persona-driven motion clip generation, governor policy enforcement, sibling actor coordination, and append-only ledger tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMotionActorToRepositoryAnchor",
    "fromObject": "MotionClip",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMotionActorToCanonicalParent",
    "fromObject": "MotionClip",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-motion-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MotionClip": "entityId",
  "GenerationJob": "entityId",
  "GovernorPolicy": "entityId",
  "LedgerEntry": "entityId",
  "SiblingActor": "entityId",
  "PersonaProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-motion-clip": {
    "objectType": "MotionClip",
    "primaryKey": "entityId"
  },
  "reject-motion-clip": {
    "objectType": "MotionClip",
    "primaryKey": "entityId"
  },
  "submit-generation-job": {
    "objectType": "GenerationJob",
    "primaryKey": "entityId"
  },
  "register-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "register-sibling-actor": {
    "objectType": "SiblingActor",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
