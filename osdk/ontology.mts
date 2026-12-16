import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The JSON-LD manifest declaring what the oil-refining actor is, what it requires, and which pipeline segment it owns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    displayName: str(),
    pipelineSegment: str(),
    manifestDigest: str(),
    didDocumentDigest: str(),
    supersededBy: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "The deny-by-default gate requiring all seven attestations before any effect is emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    requiredAttestations: int(),
    currentAttestations: int(),
    gateOpen: bool(),
    lastEvaluated: ts(),
    sourceFileDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record of the supersession boundary — what was migrated, what was not, and the do-not-extend directive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceActor: str(),
    targetActor: str(),
    migrationDate: ts(),
    status: str(),
    migrationNotesDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "One of the seven oil-* pipeline segments declared in the actor manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentName: str(),
    segmentRole: str(),
    hasMigrationNotes: bool(),
    isOwnedByThisActor: bool(),
    declarationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldModelDeclaration = defineObject({
  apiName: "YieldModelDeclaration",
  displayName: "Yield Model Declaration",
  pluralDisplayName: "Yield Model Declarations",
  description: "Declaration of the yield (歩留まり) data model scope — what is declared versus what is absent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelId: str(),
    modelScope: str(),
    hasOperationalData: bool(),
    hasGraphAccess: bool(),
    declarationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryArtifact = defineObject({
  apiName: "RepositoryArtifact",
  displayName: "Repository Artifact",
  pluralDisplayName: "Repository Artifacts",
  description: "A tracked artifact within the repository with its integrity digest and governance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactDigest: str(),
    artifactSizeBytes: int(),
    isGoverned: bool(),
    lastVerified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasAttestationGate = defineLink({
  apiName: "actorHasAttestationGate",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHasMigrationRecord = defineLink({
  apiName: "actorHasMigrationRecord",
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
      apiName: "migratedActor",
      displayName: "migratedActor",
      pluralDisplayName: "migratedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeclaresPipelineSegment = defineLink({
  apiName: "actorDeclaresPipelineSegment",
  one: {
    object: objActorDescriptor,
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
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeclaresYieldModel = defineLink({
  apiName: "actorDeclaresYieldModel",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "yieldModelDeclarations",
      displayName: "yieldModelDeclarations",
      pluralDisplayName: "yieldModelDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldModelDeclaration,
    metadata: {
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordCoversArtifact = defineLink({
  apiName: "migrationRecordCoversArtifact",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "coveredArtifacts",
      displayName: "coveredArtifacts",
      pluralDisplayName: "coveredArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryArtifact,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilRefiningActorGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilRefiningActorGovernanceGovernedRecords",
      displayName: "oilRefiningActorGovernanceGovernedRecords",
      pluralDisplayName: "oilRefiningActorGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "oilRefiningActorGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilRefiningActorGovernanceDomainItems",
      displayName: "oilRefiningActorGovernanceDomainItems",
      pluralDisplayName: "oilRefiningActorGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyActorDescriptorIntegrity = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "verify-actor-descriptor-integrity",
  displayName: "Verify Actor Descriptor Integrity",
  description: "Recompute SHA-256 digests of actor-manifest.jsonld and .well-known/did.json and compare against stored values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    displayName: reqStr(),
    pipelineSegment: reqStr(),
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
  description: "Confirm that the successor actor (kamado) has declared :actor/supersedes and lock the migration record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceActor: reqStr(),
    targetActor: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlockNewWorkOnLegacy = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "block-new-work-on-legacy",
  displayName: "Block New Work on Legacy",
  description: "Set isSuperseded=true and prevent any new pipeline segment or yield model declarations from being added.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    displayName: reqStr(),
    pipelineSegment: reqStr(),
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
  description: "Record that the yield data model is declared but absent — no operational data, no graph, no implementation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelId: reqStr(),
    modelScope: reqStr(),
    hasOperationalData: reqBool(),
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
  description: "Re-evaluate all seven required attestations and update gateOpen status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    requiredAttestations: reqInt(),
    currentAttestations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
