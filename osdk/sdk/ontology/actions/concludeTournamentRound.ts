import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace concludeTournamentRound {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    candidateCount: {
      displayName: 'CandidateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concludedAt: {
      displayName: 'ConcludedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isConcluded: {
      displayName: 'IsConcluded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    roundId: {
      displayName: 'RoundId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roundNumber: {
      displayName: 'RoundNumber';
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
    winnerAssetId: {
      displayName: 'WinnerAssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a co-scientist tournament round as concluded, recording the winner asset and advancing the durable outer loop.
   */
  export interface Params {
    readonly assetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly candidateCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concludedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConcluded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roundId: ActionParam.PrimitiveType<'string'>;

    readonly roundNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly winnerAssetId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a co-scientist tournament round as concluded, recording the winner asset and advancing the durable outer loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: concludeTournamentRound.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<concludeTournamentRound.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a co-scientist tournament round as concluded, recording the winner asset and advancing the durable outer loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assetId]
 * @param {ActionParam.PrimitiveType<"integer">} candidateCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [concludedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConcluded]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} roundId
 * @param {ActionParam.PrimitiveType<"integer">} roundNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} winnerAssetId
 */
export interface concludeTournamentRound extends ActionDefinition<concludeTournamentRound.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'concludeTournamentRound';
    description: 'Marks a co-scientist tournament round as concluded, recording the winner asset and advancing the durable outer loop.';
    displayName: 'Conclude Tournament Round';
    modifiedEntities: {
      CoScientistTournamentRound: {
        created: true;
        modified: false;
      };
    };
    parameters: concludeTournamentRound.ParamsDefinition;
    rid: 'ri.action.conclude-tournament-round';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conclude-tournament-round';

    signatures: concludeTournamentRound.Signatures;
  };
  apiName: 'concludeTournamentRound';
  type: 'action';
  unsanitizedApiName: 'conclude-tournament-round';
  osdkMetadata: typeof $osdkMetadata;
}

export const concludeTournamentRound: concludeTournamentRound = {
  apiName: 'concludeTournamentRound',
  type: 'action',
  unsanitizedApiName: 'conclude-tournament-round',
  osdkMetadata: $osdkMetadata,
};
