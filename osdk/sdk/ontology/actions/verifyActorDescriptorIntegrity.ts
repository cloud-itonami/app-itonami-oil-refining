import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyActorDescriptorIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaredSegment: {
      displayName: 'DeclaredSegment';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    didDocumentSizeBytes: {
      displayName: 'DidDocumentSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestSizeBytes: {
      displayName: 'ManifestSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-verify the actor-manifest.jsonld and .well-known/did.json against known checksums and update lastVerifiedAt.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredSegment?: ActionParam.PrimitiveType<'string'> | null;

    readonly didDocumentSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify the actor-manifest.jsonld and .well-known/did.json against known checksums and update lastVerifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyActorDescriptorIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyActorDescriptorIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify the actor-manifest.jsonld and .well-known/did.json against known checksums and update lastVerifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declaredSegment]
 * @param {ActionParam.PrimitiveType<"integer">} didDocumentSizeBytes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} manifestSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyActorDescriptorIntegrity extends ActionDefinition<verifyActorDescriptorIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyActorDescriptorIntegrity';
    description: 'Re-verify the actor-manifest.jsonld and .well-known/did.json against known checksums and update lastVerifiedAt.';
    displayName: 'Verify Actor Descriptor Integrity';
    modifiedEntities: {
      ActorDescriptor: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyActorDescriptorIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-actor-descriptor-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-actor-descriptor-integrity';

    signatures: verifyActorDescriptorIntegrity.Signatures;
  };
  apiName: 'verifyActorDescriptorIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-actor-descriptor-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyActorDescriptorIntegrity: verifyActorDescriptorIntegrity = {
  apiName: 'verifyActorDescriptorIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-actor-descriptor-integrity',
  osdkMetadata: $osdkMetadata,
};
