import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmSupersessionBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationNotesDigest: {
      displayName: 'MigrationNotesDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceActor: {
      displayName: 'SourceActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetActor: {
      displayName: 'TargetActor';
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
  };

  /**
   * Confirm that the successor actor (kamado) has declared :actor/supersedes and lock the migration record.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly migrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly migrationNotesDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetActor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that the successor actor (kamado) has declared :actor/supersedes and lock the migration record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmSupersessionBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmSupersessionBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm that the successor actor (kamado) has declared :actor/supersedes and lock the migration record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [migrationDate]
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} [migrationNotesDigest]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} targetActor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmSupersessionBoundary extends ActionDefinition<confirmSupersessionBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmSupersessionBoundary';
    description: 'Confirm that the successor actor (kamado) has declared :actor/supersedes and lock the migration record.';
    displayName: 'Confirm Supersession Boundary';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmSupersessionBoundary.ParamsDefinition;
    rid: 'ri.action.confirm-supersession-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-supersession-boundary';

    signatures: confirmSupersessionBoundary.Signatures;
  };
  apiName: 'confirmSupersessionBoundary';
  type: 'action';
  unsanitizedApiName: 'confirm-supersession-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmSupersessionBoundary: confirmSupersessionBoundary = {
  apiName: 'confirmSupersessionBoundary',
  type: 'action',
  unsanitizedApiName: 'confirm-supersession-boundary',
  osdkMetadata: $osdkMetadata,
};
