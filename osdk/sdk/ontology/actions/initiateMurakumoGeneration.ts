import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateMurakumoGeneration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetRemaining: {
      displayName: 'BudgetRemaining';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    leaseId: {
      displayName: 'LeaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modality: {
      displayName: 'Modality';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tickCount: {
      displayName: 'TickCount';
      multiplicity: false;
      nullable: true;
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
   * Create a new durable outer-loop generation job for music or SFX production under the lease/tick/budget pattern.
   */
  export interface Params {
    readonly budgetRemaining?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leaseId: ActionParam.PrimitiveType<'string'>;

    readonly modality: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly tickCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new durable outer-loop generation job for music or SFX production under the lease/tick/budget pattern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateMurakumoGeneration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateMurakumoGeneration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new durable outer-loop generation job for music or SFX production under the lease/tick/budget pattern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [budgetRemaining]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} leaseId
 * @param {ActionParam.PrimitiveType<"string">} modality
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} [tickCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateMurakumoGeneration extends ActionDefinition<initiateMurakumoGeneration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateMurakumoGeneration';
    description: 'Create a new durable outer-loop generation job for music or SFX production under the lease/tick/budget pattern.';
    displayName: 'Initiate Murakumo Generation';
    modifiedEntities: {
      AudioGenerationJob: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateMurakumoGeneration.ParamsDefinition;
    rid: 'ri.action.initiate-murakumo-generation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-murakumo-generation';

    signatures: initiateMurakumoGeneration.Signatures;
  };
  apiName: 'initiateMurakumoGeneration';
  type: 'action';
  unsanitizedApiName: 'initiate-murakumo-generation';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateMurakumoGeneration: initiateMurakumoGeneration = {
  apiName: 'initiateMurakumoGeneration',
  type: 'action',
  unsanitizedApiName: 'initiate-murakumo-generation',
  osdkMetadata: $osdkMetadata,
};
