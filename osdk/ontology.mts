import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAudioGenerationJob = defineObject({
  apiName: "AudioGenerationJob",
  displayName: "Audio Generation Job",
  pluralDisplayName: "Audio Generation Jobs",
  description: "An async Murakumo generation job producing music or SFX assets; minutes-scale work managed by the durable outer loop (lease/tick/budget).",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    modality: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    budgetTokens: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoAsset = defineObject({
  apiName: "MurakumoAsset",
  displayName: "Murakumo Asset",
  pluralDisplayName: "Murakumo Assets",
  description: "A generated audio artifact (music track or SFX clip) produced by the Murakumo engine and subject to governor admission.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    assetType: str(),
    publishedAt: ts(),
    durationSeconds: dbl(),
    sampleRateHz: int(),
    jobId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoScientistTournamentRound = defineObject({
  apiName: "CoScientistTournamentRound",
  displayName: "Co-Scientist Tournament Round",
  pluralDisplayName: "Co-Scientist Tournament Rounds",
  description: "A single round in the co-scientist tournament where multiple candidate assets are evaluated by the judge subsystem.",
  primaryKeyPropertyApiName: "roundId",
  titlePropertyApiName: "roundId",
  implementsInterfaces: interfaceMapping,
  properties: {
    roundId: str(),
    roundNumber: int(),
    candidateCount: int(),
    winnerAssetId: str(),
    concludedAt: ts(),
    isConcluded: bool(),
    assetId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernorRecord = defineObject({
  apiName: "AssetGovernorRecord",
  displayName: "Asset Governor Record",
  pluralDisplayName: "Asset Governor Records",
  description: "An independent governor record that enforces containment policy on Murakumo assets — sealed intelligence ⊣ independent governor ⊣ append-only ledger.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    admissionDecision: str(),
    reviewedAt: ts(),
    containmentEnforced: bool(),
    assetId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppendOnlyLedgerEntry = defineObject({
  apiName: "AppendOnlyLedgerEntry",
  displayName: "Append-Only Ledger Entry",
  pluralDisplayName: "Append-Only Ledger Entrys",
  description: "An immutable entry in the append-only ledger recording governance decisions, tournament outcomes, and asset lifecycle events.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    payloadDigest: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    governorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRitsuPersona = defineObject({
  apiName: "RitsuPersona",
  displayName: "Ritsu Persona",
  pluralDisplayName: "Ritsu Personas",
  description: "The persona record for リツ (Ritsu), the composer actor — '静けさを恐れない作曲家。曲もSFXも間を大事にする — 音数より余白で語る。'",
  primaryKeyPropertyApiName: "personaId",
  titlePropertyApiName: "personaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    personaId: str(),
    personaName: str(),
    role: str(),
    personaDigest: str(),
    activeSince: ts(),
    jobId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedMurakumoAsset = defineLink({
  apiName: "producedMurakumoAsset",
  one: {
    object: objAudioGenerationJob,
    metadata: {
      apiName: "producedAssets",
      displayName: "producedAssets",
      pluralDisplayName: "producedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoAsset,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkEvaluatedInTournament = defineLink({
  apiName: "evaluatedInTournament",
  one: {
    object: objMurakumoAsset,
    metadata: {
      apiName: "tournamentRounds",
      displayName: "tournamentRounds",
      pluralDisplayName: "tournamentRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoScientistTournamentRound,
    metadata: {
      apiName: "evaluatedAssets",
      displayName: "evaluatedAssets",
      pluralDisplayName: "evaluatedAssets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkGovernedByRecord = defineLink({
  apiName: "governedByRecord",
  one: {
    object: objMurakumoAsset,
    metadata: {
      apiName: "governorRecords",
      displayName: "governorRecords",
      pluralDisplayName: "governorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "governedAsset",
      displayName: "governedAsset",
      pluralDisplayName: "governedAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkRecordedInLedger = defineLink({
  apiName: "recordedInLedger",
  one: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppendOnlyLedgerEntry,
    metadata: {
      apiName: "sourceGovernorRecord",
      displayName: "sourceGovernorRecord",
      pluralDisplayName: "sourceGovernorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperatedByPersona = defineLink({
  apiName: "operatedByPersona",
  one: {
    object: objAudioGenerationJob,
    metadata: {
      apiName: "operatedJobs",
      displayName: "operatedJobs",
      pluralDisplayName: "operatedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRitsuPersona,
    metadata: {
      apiName: "operatingPersona",
      displayName: "operatingPersona",
      pluralDisplayName: "operatingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAudioActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAudioActorGovernedRecords",
      displayName: "itonamiAudioActorGovernedRecords",
      pluralDisplayName: "itonamiAudioActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioGenerationJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiAudioActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAudioActorDomainItems",
      displayName: "itonamiAudioActorDomainItems",
      pluralDisplayName: "itonamiAudioActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioGenerationJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateMurakumoGeneration = defineCreateObjectAction({
  objectType: objAudioGenerationJob,
  apiName: "initiate-murakumo-generation",
  displayName: "Initiate Murakumo Generation",
  description: "Dispatches a new Murakumo generation job for music or SFX production, allocating token budget and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    modality: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConcludeTournamentRound = defineCreateObjectAction({
  objectType: objCoScientistTournamentRound,
  apiName: "conclude-tournament-round",
  displayName: "Conclude Tournament Round",
  description: "Marks a co-scientist tournament round as concluded, recording the winner asset and advancing the durable outer loop.",
  status: "active",
  parameterConfiguration: {
    roundId: reqStr(),
    roundNumber: reqInt(),
    candidateCount: reqInt(),
    winnerAssetId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceAssetGovernance = defineCreateObjectAction({
  objectType: objAssetGovernorRecord,
  apiName: "enforce-asset-governance",
  displayName: "Enforce Asset Governance",
  description: "Applies the independent governor policy to a Murakumo asset, producing an admission decision under the containment pattern.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    policyVersion: reqStr(),
    admissionDecision: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objAppendOnlyLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends an immutable event record to the append-only ledger for audit and containment traceability.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    payloadDigest: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAudioAsset = defineCreateObjectAction({
  objectType: objMurakumoAsset,
  apiName: "publish-audio-asset",
  displayName: "Publish Audio Asset",
  description: "Publishes a governance-admitted Murakumo asset to the Datalad storage profile for downstream consumption.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    assetType: reqStr(),
    publishedAt: reqTs(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
