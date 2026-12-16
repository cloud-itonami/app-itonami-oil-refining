export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-refining" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-refining-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilrefiningactorgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilRefining" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Oil Refining Actor Governance" as const;
export const ONTOLOGY_SUMMARY = "Governance ontology for the superseded oil-refining actor descriptor, its attestation gate, and migration boundary — declaring what the actor claims without holding operational refinery data." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oilRefiningActorGovernanceToRepositoryAnchor",
    "fromObject": "ActorDescriptor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oilRefiningActorGovernanceToCanonicalParent",
    "fromObject": "ActorDescriptor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-refining-actor-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorDescriptor": "entityId",
  "AttestationGate": "entityId",
  "MigrationRecord": "entityId",
  "PipelineSegment": "entityId",
  "YieldModelDeclaration": "entityId",
  "RepositoryArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-actor-descriptor-integrity": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  },
  "confirm-supersession-boundary": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "block-new-work-on-legacy": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  },
  "register-yield-model-gap": {
    "objectType": "YieldModelDeclaration",
    "primaryKey": "entityId"
  },
  "audit-attestation-gate-policy": {
    "objectType": "AttestationGate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
