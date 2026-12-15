import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace blockNewWorkOnLegacy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowsNewWork: {
      displayName: 'AllowsNewWork';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    legacyActorId: {
      displayName: 'LegacyActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationStatus: {
      displayName: 'MigrationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    successorActorId: {
      displayName: 'SuccessorActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    successorManifestPath: {
      displayName: 'SuccessorManifestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Enforce the do-not-extend directive by setting allowsNewWork to false and logging the enforcement event.
   */
  export interface Params {
    readonly allowsNewWork?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legacyActorId: ActionParam.PrimitiveType<'string'>;

    readonly migrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly successorActorId: ActionParam.PrimitiveType<'string'>;

    readonly successorManifestPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enforce the do-not-extend directive by setting allowsNewWork to false and logging the enforcement event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: blockNewWorkOnLegacy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<blockNewWorkOnLegacy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enforce the do-not-extend directive by setting allowsNewWork to false and logging the enforcement event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allowsNewWork]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legacyActorId
 * @param {ActionParam.PrimitiveType<"string">} [migrationStatus]
 * @param {ActionParam.PrimitiveType<"string">} successorActorId
 * @param {ActionParam.PrimitiveType<"string">} successorManifestPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface blockNewWorkOnLegacy extends ActionDefinition<blockNewWorkOnLegacy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'blockNewWorkOnLegacy';
    description: 'Enforce the do-not-extend directive by setting allowsNewWork to false and logging the enforcement event.';
    displayName: 'Block New Work on Legacy Actor';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: blockNewWorkOnLegacy.ParamsDefinition;
    rid: 'ri.action.block-new-work-on-legacy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'block-new-work-on-legacy';

    signatures: blockNewWorkOnLegacy.Signatures;
  };
  apiName: 'blockNewWorkOnLegacy';
  type: 'action';
  unsanitizedApiName: 'block-new-work-on-legacy';
  osdkMetadata: typeof $osdkMetadata;
}

export const blockNewWorkOnLegacy: blockNewWorkOnLegacy = {
  apiName: 'blockNewWorkOnLegacy',
  type: 'action',
  unsanitizedApiName: 'block-new-work-on-legacy',
  osdkMetadata: $osdkMetadata,
};
