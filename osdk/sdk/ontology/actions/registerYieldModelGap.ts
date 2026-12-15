import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerYieldModelGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conceptName: {
      displayName: 'ConceptName';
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
    existsInRepo: {
      displayName: 'ExistsInRepo';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    expectedFields: {
      displayName: 'ExpectedFields';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mentionedInProseOnly: {
      displayName: 'MentionedInProseOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Record or update the known absence of a concrete yield (歩留まり) data model in this repository.
   */
  export interface Params {
    readonly conceptName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly existsInRepo: ActionParam.PrimitiveType<'boolean'>;

    readonly expectedFields?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mentionedInProseOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record or update the known absence of a concrete yield (歩留まり) data model in this repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerYieldModelGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerYieldModelGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record or update the known absence of a concrete yield (歩留まり) data model in this repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conceptName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} existsInRepo
 * @param {ActionParam.PrimitiveType<"string">} [expectedFields]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} mentionedInProseOnly
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerYieldModelGap extends ActionDefinition<registerYieldModelGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerYieldModelGap';
    description: 'Record or update the known absence of a concrete yield (歩留まり) data model in this repository.';
    displayName: 'Register Yield Model Gap';
    modifiedEntities: {
      YieldModelDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerYieldModelGap.ParamsDefinition;
    rid: 'ri.action.register-yield-model-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-yield-model-gap';

    signatures: registerYieldModelGap.Signatures;
  };
  apiName: 'registerYieldModelGap';
  type: 'action';
  unsanitizedApiName: 'register-yield-model-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerYieldModelGap: registerYieldModelGap = {
  apiName: 'registerYieldModelGap',
  type: 'action',
  unsanitizedApiName: 'register-yield-model-gap',
  osdkMetadata: $osdkMetadata,
};
