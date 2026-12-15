import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AudioGenerationJob } from './AudioGenerationJob.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CoScientistTournamentRound {
  export type PropertyKeys =
    | 'concludedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'judgeVerdict'
    | 'participantCount'
    | 'roundNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'winningCandidateId';

  export interface Links {
    readonly evaluatingJob: $SingleLinkAccessor<AudioGenerationJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcludedAt'
     */
    readonly concludedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JudgeVerdict'
     */
    readonly judgeVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParticipantCount'
     */
    readonly participantCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoundNumber'
     */
    readonly roundNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WinningCandidateId'
     */
    readonly winningCandidateId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoScientistTournamentRound, CoScientistTournamentRound.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoScientistTournamentRound.Props = keyof CoScientistTournamentRound.Props,
  > = $Osdk.Instance<CoScientistTournamentRound, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoScientistTournamentRound.Props = keyof CoScientistTournamentRound.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoScientistTournamentRound extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoScientistTournamentRound';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoScientistTournamentRound.ObjectSet;
    props: CoScientistTournamentRound.Props;
    linksType: CoScientistTournamentRound.Links;
    strictProps: CoScientistTournamentRound.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CoScientistTournamentRound';
    description: 'A tournament round where co-scientist agents compete to produce audio generation candidates evaluated by the judge module.';
    displayName: 'Co-Scientist Tournament Round';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluatingJob: $ObjectMetadata.Link<AudioGenerationJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcludedAt'
       */
      concludedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JudgeVerdict'
       */
      judgeVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticipantCount'
       */
      participantCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoundNumber'
       */
      roundNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WinningCandidateId'
       */
      winningCandidateId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CoScientistTournamentRound';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoScientistTournamentRound = {
  type: 'object',
  apiName: 'CoScientistTournamentRound',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoScientistTournamentRound',
  },
} satisfies CoScientistTournamentRound & { internalDoNotUseMetadata: { rid: string } } as CoScientistTournamentRound;
