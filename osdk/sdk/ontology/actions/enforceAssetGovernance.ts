import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceAssetGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    containmentEnforced: {
      displayName: 'ContainmentEnforced';
      multiplicity: false;
      nullable: false;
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
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sealedIntelligenceHash: {
      displayName: 'SealedIntelligenceHash';
      multiplicity: false;
      nullable: true;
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Apply the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment check to an audio asset.
   */
  export interface Params {
    readonly containmentEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sealedIntelligenceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment check to an audio asset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceAssetGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceAssetGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment check to an audio asset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} containmentEnforced
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditAt
 * @param {ActionParam.PrimitiveType<"string">} [sealedIntelligenceHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface enforceAssetGovernance extends ActionDefinition<enforceAssetGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceAssetGovernance';
    description: 'Apply the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment check to an audio asset.';
    displayName: 'Enforce Asset Governance';
    modifiedEntities: {
      AssetGovernorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceAssetGovernance.ParamsDefinition;
    rid: 'ri.action.enforce-asset-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-asset-governance';

    signatures: enforceAssetGovernance.Signatures;
  };
  apiName: 'enforceAssetGovernance';
  type: 'action';
  unsanitizedApiName: 'enforce-asset-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceAssetGovernance: enforceAssetGovernance = {
  apiName: 'enforceAssetGovernance',
  type: 'action',
  unsanitizedApiName: 'enforce-asset-governance',
  osdkMetadata: $osdkMetadata,
};
