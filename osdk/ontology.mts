import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-audio under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRitsuPersona = defineObject({
  apiName: "RitsuPersona",
  displayName: "Ritsu Composer Persona",
  pluralDisplayName: "Ritsu Composer Personas",
  description: "The persona definition for Ritsu (リツ), the composer actor responsible for music and SFX generation with emphasis on silence and whitespace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaKanji: str(),
    roleTitle: str(),
    personaDescription: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudioGenerationJob = defineObject({
  apiName: "AudioGenerationJob",
  displayName: "Audio Generation Job",
  pluralDisplayName: "Audio Generation Jobs",
  description: "A durable outer-loop job for generating music or SFX assets via Murakumo, running asynchronously on minutes-scale lease/tick/budget cycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modality: str(),
    status: str(),
    leaseId: str(),
    tickCount: int(),
    budgetRemaining: dbl(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernorRecord = defineObject({
  apiName: "AssetGovernorRecord",
  displayName: "Asset Governor Record",
  pluralDisplayName: "Asset Governor Records",
  description: "Governance record for audio assets, enforcing the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorVersion: str(),
    containmentEnforced: bool(),
    lastAuditAt: ts(),
    violationCount: int(),
    sealedIntelligenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppendOnlyLedgerEntry = defineObject({
  apiName: "AppendOnlyLedgerEntry",
  displayName: "Append-Only Ledger Entry",
  pluralDisplayName: "Append-Only Ledger Entrys",
  description: "An immutable entry in the append-only ledger recording audio generation events, governance decisions, and asset lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    payloadHash: str(),
    previousEntryId: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoAsset = defineObject({
  apiName: "MurakumoAsset",
  displayName: "Murakumo Audio Asset",
  pluralDisplayName: "Murakumo Audio Assets",
  description: "A generated audio asset (music track or SFX clip) produced by the Murakumo generation system under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetModality: str(),
    durationSeconds: dbl(),
    sampleRateHz: int(),
    storagePath: str(),
    publicationStatus: str(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoScientistTournamentRound = defineObject({
  apiName: "CoScientistTournamentRound",
  displayName: "Co-Scientist Tournament Round",
  pluralDisplayName: "Co-Scientist Tournament Rounds",
  description: "A tournament round where co-scientist agents compete to produce audio generation candidates evaluated by the judge module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundNumber: int(),
    participantCount: int(),
    judgeVerdict: str(),
    winningCandidateId: str(),
    concludedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernedByAssetGovernor = defineLink({
  apiName: "governedByAssetGovernor",
  one: {
    object: objMurakumoAsset,
    metadata: {
      apiName: "governedAssets",
      displayName: "governedAssets",
      pluralDisplayName: "governedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "governingRecord",
      displayName: "governingRecord",
      pluralDisplayName: "governingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedInLedger = defineLink({
  apiName: "recordedInLedger",
  one: {
    object: objMurakumoAsset,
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
      apiName: "recordedAsset",
      displayName: "recordedAsset",
      pluralDisplayName: "recordedAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByGenerationJob = defineLink({
  apiName: "producedByGenerationJob",
  one: {
    object: objMurakumoAsset,
    metadata: {
      apiName: "producedAssets",
      displayName: "producedAssets",
      pluralDisplayName: "producedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioGenerationJob,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatedInTournament = defineLink({
  apiName: "evaluatedInTournament",
  one: {
    object: objAudioGenerationJob,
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
      apiName: "evaluatingJob",
      displayName: "evaluatingJob",
      pluralDisplayName: "evaluatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateMurakumoGeneration = defineCreateObjectAction({
  objectType: objAudioGenerationJob,
  apiName: "initiate-murakumo-generation",
  displayName: "Initiate Murakumo Generation",
  description: "Create a new durable outer-loop generation job for music or SFX production under the lease/tick/budget pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modality: reqStr(),
    status: reqStr(),
    leaseId: reqStr(),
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
  description: "Apply the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment check to an audio asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorVersion: reqStr(),
    containmentEnforced: reqBool(),
    lastAuditAt: reqTs(),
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
  description: "Record an immutable event in the append-only ledger with chain integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    payloadHash: reqStr(),
    previousEntryId: reqStr(),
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
  description: "Transition an audio asset from reviewed to published status after governance approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetModality: reqStr(),
    durationSeconds: reqDbl(),
    sampleRateHz: reqInt(),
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
  description: "Finalize a co-scientist tournament round with judge verdict and winning candidate selection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundNumber: reqInt(),
    participantCount: reqInt(),
    judgeVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
