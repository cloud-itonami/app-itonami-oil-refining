import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditAttestationGatePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defaultPolicy: {
      displayName: 'DefaultPolicy';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredAttestationCount: {
      displayName: 'RequiredAttestationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceFile: {
      displayName: 'SourceFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceSizeBytes: {
      displayName: 'SourceSizeBytes';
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
   * Validate that the murakumo.kotoba gate still requires exactly the declared number of attestations and that deny-by-default is enforced.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defaultPolicy?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredAttestationCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly sourceSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate that the murakumo.kotoba gate still requires exactly the declared number of attestations and that deny-by-default is enforced.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditAttestationGatePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditAttestationGatePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate that the murakumo.kotoba gate still requires exactly the declared number of attestations and that deny-by-default is enforced.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [defaultPolicy]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} requiredAttestationCount
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"integer">} sourceSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditAttestationGatePolicy extends ActionDefinition<auditAttestationGatePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditAttestationGatePolicy';
    description: 'Validate that the murakumo.kotoba gate still requires exactly the declared number of attestations and that deny-by-default is enforced.';
    displayName: 'Audit Attestation Gate Policy';
    modifiedEntities: {
      AttestationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: auditAttestationGatePolicy.ParamsDefinition;
    rid: 'ri.action.audit-attestation-gate-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-attestation-gate-policy';

    signatures: auditAttestationGatePolicy.Signatures;
  };
  apiName: 'auditAttestationGatePolicy';
  type: 'action';
  unsanitizedApiName: 'audit-attestation-gate-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditAttestationGatePolicy: auditAttestationGatePolicy = {
  apiName: 'auditAttestationGatePolicy',
  type: 'action',
  unsanitizedApiName: 'audit-attestation-gate-policy',
  osdkMetadata: $osdkMetadata,
};
