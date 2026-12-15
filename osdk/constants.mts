export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-refining" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-refining-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilrefiningactordescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilRefining" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Oil Refining Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governance ontology for the superseded oil-refining actor descriptor, its deny-by-default attestation gate, and the migration boundary toward the successor actor kamado." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-refining-actor-descriptor-osdk/1" as const;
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
  "audit-attestation-gate-policy": {
    "objectType": "AttestationGate",
    "primaryKey": "entityId"
  },
  "register-yield-model-gap": {
    "objectType": "YieldModelDeclaration",
    "primaryKey": "entityId"
  },
  "block-new-work-on-legacy": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
