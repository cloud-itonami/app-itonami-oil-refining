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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-refining under ADR-2608130100 and ADR-0093.",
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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The JSON-LD manifest that declares what the oil-refining actor is, what it requires, and which pipeline it owns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    manifestSizeBytes: int(),
    didDocumentSizeBytes: int(),
    declaredSegment: str(),
    isSuperseded: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate (Murakumo)",
  pluralDisplayName: "Attestation Gate (Murakumo)s",
  description: "The deny-by-default gate in murakumo.kotoba that blocks all effects unless seven attestations are present.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFile: str(),
    sourceSizeBytes: int(),
    requiredAttestationCount: int(),
    defaultPolicy: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of the supersession boundary between the legacy oil-refining actor and its successor kamado.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legacyActorId: str(),
    successorActorId: str(),
    successorManifestPath: str(),
    migrationStatus: str(),
    verifiedAt: ts(),
    allowsNewWork: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "One of the seven oil-* pipeline segments declared across the Itonami actor ecosystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentName: str(),
    isMetaActor: bool(),
    hasMigrationNotes: bool(),
    declaredOwnerActorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldModelDeclaration = defineObject({
  apiName: "YieldModelDeclaration",
  displayName: "Yield Model Declaration",
  pluralDisplayName: "Yield Model Declarations",
  description: "A declaration of what a yield (歩留まり) data model would look like if it existed — currently absent from the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    existsInRepo: bool(),
    mentionedInProseOnly: bool(),
    expectedFields: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryArtifact = defineObject({
  apiName: "RepositoryArtifact",
  displayName: "Repository Artifact",
  pluralDisplayName: "Repository Artifacts",
  description: "A file or directory artifact tracked within the cloud-itonami/app-itonami-oil-refining repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    fileSizeBytes: int(),
    artifactCategory: str(),
    isExecutable: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorDescriptorHasAttestationGate = defineLink({
  apiName: "actorDescriptorHasAttestationGate",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "attestationGates",
      displayName: "attestationGates",
      pluralDisplayName: "attestationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorSupersededByMigration = defineLink({
  apiName: "actorDescriptorSupersededByMigration",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineSegmentOwnedByActor = defineLink({
  apiName: "pipelineSegmentOwnedByActor",
  one: {
    object: objPipelineSegment,
    metadata: {
      apiName: "actorDescriptors",
      displayName: "actorDescriptors",
      pluralDisplayName: "actorDescriptors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "pipelineSegments",
      displayName: "pipelineSegments",
      pluralDisplayName: "pipelineSegments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordCoversSegment = defineLink({
  apiName: "migrationRecordCoversSegment",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "pipelineSegments",
      displayName: "pipelineSegments",
      pluralDisplayName: "pipelineSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineSegment,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryArtifactBelongsToSegment = defineLink({
  apiName: "repositoryArtifactBelongsToSegment",
  one: {
    object: objRepositoryArtifact,
    metadata: {
      apiName: "pipelineSegments",
      displayName: "pipelineSegments",
      pluralDisplayName: "pipelineSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineSegment,
    metadata: {
      apiName: "repositoryArtifacts",
      displayName: "repositoryArtifacts",
      pluralDisplayName: "repositoryArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyActorDescriptorIntegrity = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "verify-actor-descriptor-integrity",
  displayName: "Verify Actor Descriptor Integrity",
  description: "Re-verify the actor-manifest.jsonld and .well-known/did.json against known checksums and update lastVerifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    manifestSizeBytes: reqInt(),
    didDocumentSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSupersessionBoundary = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "confirm-supersession-boundary",
  displayName: "Confirm Supersession Boundary",
  description: "Re-confirm that the successor actor kamado still declares :actor/supersedes for this legacy actor and update verifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legacyActorId: reqStr(),
    successorActorId: reqStr(),
    successorManifestPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditAttestationGatePolicy = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "audit-attestation-gate-policy",
  displayName: "Audit Attestation Gate Policy",
  description: "Validate that the murakumo.kotoba gate still requires exactly the declared number of attestations and that deny-by-default is enforced.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFile: reqStr(),
    sourceSizeBytes: reqInt(),
    requiredAttestationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterYieldModelGap = defineCreateObjectAction({
  objectType: objYieldModelDeclaration,
  apiName: "register-yield-model-gap",
  displayName: "Register Yield Model Gap",
  description: "Record or update the known absence of a concrete yield (歩留まり) data model in this repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    existsInRepo: reqBool(),
    mentionedInProseOnly: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlockNewWorkOnLegacy = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "block-new-work-on-legacy",
  displayName: "Block New Work on Legacy Actor",
  description: "Enforce the do-not-extend directive by setting allowsNewWork to false and logging the enforcement event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legacyActorId: reqStr(),
    successorActorId: reqStr(),
    successorManifestPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
