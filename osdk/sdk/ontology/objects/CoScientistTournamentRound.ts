import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MurakumoAsset } from './MurakumoAsset.js';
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
    | 'assetId'
    | 'candidateCount'
    | 'canonicalTargetId'
    | 'concludedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConcluded'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'roundId'
    | 'roundNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'winnerAssetId';

  export interface Links {
    readonly evaluatedAssets: $SingleLinkAccessor<MurakumoAsset>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CandidateCount'
     */
    readonly candidateCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'IsConcluded'
     */
    readonly isConcluded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoundId'
     */
    readonly roundId: $PropType['string'];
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
     *   display name: 'WinnerAssetId'
     */
    readonly winnerAssetId: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'roundId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoScientistTournamentRound.ObjectSet;
    props: CoScientistTournamentRound.Props;
    linksType: CoScientistTournamentRound.Links;
    strictProps: CoScientistTournamentRound.StrictProps;
    requiredProps: 'roundId';
    apiName: 'CoScientistTournamentRound';
    description: 'A single round in the co-scientist tournament where multiple candidate assets are evaluated by the judge subsystem.';
    displayName: 'Co-Scientist Tournament Round';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      evaluatedAssets: $ObjectMetadata.Link<MurakumoAsset, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'roundId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CandidateCount'
       */
      candidateCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsConcluded'
       */
      isConcluded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoundId'
       */
      roundId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'WinnerAssetId'
       */
      winnerAssetId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CoScientistTournamentRound';
    status: 'ACTIVE';
    titleProperty: 'roundId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoScientistTournamentRound = {
  type: 'object',
  apiName: 'CoScientistTournamentRound',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'roundId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoScientistTournamentRound',
  },
} satisfies CoScientistTournamentRound & { internalDoNotUseMetadata: { rid: string } } as CoScientistTournamentRound;
