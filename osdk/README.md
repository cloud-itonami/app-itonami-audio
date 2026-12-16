<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-audio — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-audio-v1`
- **Display Name**: Itonami Audio Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAudioActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAudioActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AudioGenerationJob` (PK: `jobId`) — An async Murakumo generation job producing music or SFX assets; minutes-scale work managed by the durable outer loop (lease/tick/budget).
- `MurakumoAsset` (PK: `assetId`) — A generated audio artifact (music track or SFX clip) produced by the Murakumo engine and subject to governor admission.
- `CoScientistTournamentRound` (PK: `roundId`) — A single round in the co-scientist tournament where multiple candidate assets are evaluated by the judge subsystem.
- `AssetGovernorRecord` (PK: `governorId`) — An independent governor record that enforces containment policy on Murakumo assets — sealed intelligence ⊣ independent governor ⊣ append-only ledger.
- `AppendOnlyLedgerEntry` (PK: `entryId`) — An immutable entry in the append-only ledger recording governance decisions, tournament outcomes, and asset lifecycle events.
- `RitsuPersona` (PK: `personaId`) — The persona record for リツ (Ritsu), the composer actor — '静けさを恐れない作曲家。曲もSFXも間を大事にする — 音数より余白で語る。'
