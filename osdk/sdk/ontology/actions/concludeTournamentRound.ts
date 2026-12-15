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
    judgeVerdict: {
      displayName: 'JudgeVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participantCount: {
      displayName: 'ParticipantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    winningCandidateId: {
      displayName: 'WinningCandidateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Finalize a co-scientist tournament round with judge verdict and winning candidate selection.
   */
  export interface Params {
    readonly concludedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgeVerdict: ActionParam.PrimitiveType<'string'>;

    readonly participantCount: ActionParam.PrimitiveType<'integer'>;

    readonly roundNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly winningCandidateId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize a co-scientist tournament round with judge verdict and winning candidate selection.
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
 * Finalize a co-scientist tournament round with judge verdict and winning candidate selection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [concludedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} judgeVerdict
 * @param {ActionParam.PrimitiveType<"integer">} participantCount
 * @param {ActionParam.PrimitiveType<"integer">} roundNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [winningCandidateId]
 */
export interface concludeTournamentRound extends ActionDefinition<concludeTournamentRound.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'concludeTournamentRound';
    description: 'Finalize a co-scientist tournament round with judge verdict and winning candidate selection.';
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
