import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAudioAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetModality: {
      displayName: 'AssetModality';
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
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleRateHz: {
      displayName: 'SampleRateHz';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storagePath: {
      displayName: 'StoragePath';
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
  };

  /**
   * Transition an audio asset from reviewed to published status after governance approval.
   */
  export interface Params {
    readonly assetModality: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleRateHz: ActionParam.PrimitiveType<'integer'>;

    readonly storagePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition an audio asset from reviewed to published status after governance approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAudioAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAudioAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition an audio asset from reviewed to published status after governance approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetModality
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [publicationStatus]
 * @param {ActionParam.PrimitiveType<"integer">} sampleRateHz
 * @param {ActionParam.PrimitiveType<"string">} [storagePath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAudioAsset extends ActionDefinition<publishAudioAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAudioAsset';
    description: 'Transition an audio asset from reviewed to published status after governance approval.';
    displayName: 'Publish Audio Asset';
    modifiedEntities: {
      MurakumoAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAudioAsset.ParamsDefinition;
    rid: 'ri.action.publish-audio-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-audio-asset';

    signatures: publishAudioAsset.Signatures;
  };
  apiName: 'publishAudioAsset';
  type: 'action';
  unsanitizedApiName: 'publish-audio-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAudioAsset: publishAudioAsset = {
  apiName: 'publishAudioAsset',
  type: 'action',
  unsanitizedApiName: 'publish-audio-asset',
  osdkMetadata: $osdkMetadata,
};
