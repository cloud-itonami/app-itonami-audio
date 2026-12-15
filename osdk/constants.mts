export const REPO_FULL_NAME = "cloud-itonami/app-itonami-audio" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-audio-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gftdaudioactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAudio" as const;
export const ONTOLOGY_DISPLAY_NAME = "GFTD Audio Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the dual-modality (music + SFX) free-generation loop actor Ritsu, governing sealed intelligence, independent governance, and append-only ledger workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gftd-audio-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RitsuPersona": "entityId",
  "AudioGenerationJob": "entityId",
  "AssetGovernorRecord": "entityId",
  "AppendOnlyLedgerEntry": "entityId",
  "MurakumoAsset": "entityId",
  "CoScientistTournamentRound": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-murakumo-generation": {
    "objectType": "AudioGenerationJob",
    "primaryKey": "entityId"
  },
  "enforce-asset-governance": {
    "objectType": "AssetGovernorRecord",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "AppendOnlyLedgerEntry",
    "primaryKey": "entityId"
  },
  "publish-audio-asset": {
    "objectType": "MurakumoAsset",
    "primaryKey": "entityId"
  },
  "conclude-tournament-round": {
    "objectType": "CoScientistTournamentRound",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
