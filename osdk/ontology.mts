import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-motion under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPersonaProfile = defineObject({
  apiName: "PersonaProfile",
  displayName: "Persona Profile",
  pluralDisplayName: "Persona Profiles",
  description: "A persona definition (e.g. Mai the choreographer) that constrains generation style, aesthetic priorities, and evaluation criteria for motion clips.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaRole: str(),
    aestheticPriority: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMotionClip = defineObject({
  apiName: "MotionClip",
  displayName: "Motion Clip",
  pluralDisplayName: "Motion Clips",
  description: "A generated motion clip artifact produced by the murakumo fleet, evaluated against persona-fit criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clipId: str(),
    sourceAssetPath: str(),
    generationSeed: int(),
    personaFitScore: dbl(),
    isApproved: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationJob = defineObject({
  apiName: "GenerationJob",
  displayName: "Generation Job",
  pluralDisplayName: "Generation Jobs",
  description: "An async job submitted to the murakumo fleet for motion clip generation, tracked through the durable outer loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobId: str(),
    status: str(),
    budgetTokens: int(),
    leaseExpiry: ts(),
    retryCount: int(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only record in the governance ledger capturing decisions, approvals, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    actorIdentity: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the AssetGovernor to contain sealed-intelligence outputs within governance boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    ruleExpression: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiblingActor = defineObject({
  apiName: "SiblingActor",
  displayName: "Sibling Actor",
  pluralDisplayName: "Sibling Actors",
  description: "A peer actor in the gftdcojp multi-modality asset pipeline (e.g. gftd-illust-actor, gftd-audio-actor) that shares the containment pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    modality: str(),
    adrReference: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaGuidesClip = defineLink({
  apiName: "personaGuidesClip",
  one: {
    object: objPersonaProfile,
    metadata: {
      apiName: "guidedClips",
      displayName: "guidedClips",
      pluralDisplayName: "guidedClips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotionClip,
    metadata: {
      apiName: "guidingPersona",
      displayName: "guidingPersona",
      pluralDisplayName: "guidingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJobProducesClip = defineLink({
  apiName: "jobProducesClip",
  one: {
    object: objGenerationJob,
    metadata: {
      apiName: "producedClips",
      displayName: "producedClips",
      pluralDisplayName: "producedClips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotionClip,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsJob = defineLink({
  apiName: "policyGovernsJob",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationJob,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsEntry = defineLink({
  apiName: "ledgerRecordsEntry",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "recordedClips",
      displayName: "recordedClips",
      pluralDisplayName: "recordedClips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotionClip,
    metadata: {
      apiName: "recordingEntry",
      displayName: "recordingEntry",
      pluralDisplayName: "recordingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiblingSharesPattern = defineLink({
  apiName: "siblingSharesPattern",
  one: {
    object: objSiblingActor,
    metadata: {
      apiName: "sharedPolicies",
      displayName: "sharedPolicies",
      pluralDisplayName: "sharedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "sharedSibling",
      displayName: "sharedSibling",
      pluralDisplayName: "sharedSibling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitGenerationJob = defineCreateObjectAction({
  objectType: objGenerationJob,
  apiName: "submit-generation-job",
  displayName: "Submit Generation Job",
  description: "Submit a new motion generation job to the murakumo fleet with persona-flavored gene pool constraints and token budget allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobId: reqStr(),
    status: reqStr(),
    budgetTokens: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMotionClip = defineCreateObjectAction({
  objectType: objMotionClip,
  apiName: "approve-motion-clip",
  displayName: "Approve Motion Clip",
  description: "Mark a motion clip as approved by the AssetGovernor after persona-fit scoring, triggering a ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clipId: reqStr(),
    sourceAssetPath: reqStr(),
    generationSeed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectMotionClip = defineCreateObjectAction({
  objectType: objMotionClip,
  apiName: "reject-motion-clip",
  displayName: "Reject Motion Clip",
  description: "Reject a motion clip that fails governor policy evaluation, recording the rejection in the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clipId: reqStr(),
    sourceAssetPath: reqStr(),
    generationSeed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "register-governor-policy",
  displayName: "Register Governor Policy",
  description: "Register a new containment policy rule for the sealed-intelligence tournament, specifying enforcement level and kotoba expression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    ruleExpression: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSiblingActor = defineCreateObjectAction({
  objectType: objSiblingActor,
  apiName: "register-sibling-actor",
  displayName: "Register Sibling Actor",
  description: "Register a new sibling actor in the multi-modality pipeline, linking its modality and ADR reference to the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    modality: reqStr(),
    adrReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
