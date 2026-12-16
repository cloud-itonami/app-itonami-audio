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

export namespace RitsuPersona {
  export type PropertyKeys =
    | 'activeSince'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'ontologyVerificationState'
    | 'personaDigest'
    | 'personaId'
    | 'personaName'
    | 'repositoryAnchorId'
    | 'role'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatingPersona: $SingleLinkAccessor<AudioGenerationJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveSince'
     */
    readonly activeSince: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonaDigest'
     */
    readonly personaDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonaId'
     */
    readonly personaId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PersonaName'
     */
    readonly personaName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RitsuPersona, RitsuPersona.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RitsuPersona.Props = keyof RitsuPersona.Props,
  > = $Osdk.Instance<RitsuPersona, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RitsuPersona.Props = keyof RitsuPersona.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RitsuPersona extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RitsuPersona';
  primaryKeyApiName: 'personaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RitsuPersona.ObjectSet;
    props: RitsuPersona.Props;
    linksType: RitsuPersona.Links;
    strictProps: RitsuPersona.StrictProps;
    requiredProps: 'personaId';
    apiName: 'RitsuPersona';
    description: "The persona record for リツ (Ritsu), the composer actor — '静けさを恐れない作曲家。曲もSFXも間を大事にする — 音数より余白で語る。'";
    displayName: 'Ritsu Persona';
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
      operatingPersona: $ObjectMetadata.Link<AudioGenerationJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'personaId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveSince'
       */
      activeSince: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaDigest'
       */
      personaDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaId'
       */
      personaId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaName'
       */
      personaName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RitsuPersona';
    status: 'ACTIVE';
    titleProperty: 'personaId';
    type: 'object';
    visibility: undefined;
  };
}

export const RitsuPersona = {
  type: 'object',
  apiName: 'RitsuPersona',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'personaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RitsuPersona',
  },
} satisfies RitsuPersona & { internalDoNotUseMetadata: { rid: string } } as RitsuPersona;
