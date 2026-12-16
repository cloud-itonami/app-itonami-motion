<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-motion — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-motion-v1`
- **Display Name**: Itonami Motion Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMotionActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMotionActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MotionClip` (PK: `entityId`) — A generated motion clip artifact produced by the murakumo fleet, subject to governor approval and ledger recording.
- `GenerationJob` (PK: `entityId`) — An asynchronous job submitted to the murakumo fleet for motion clip generation, tracked through a durable outer loop.
- `GovernorPolicy` (PK: `entityId`) — An independent governance policy registered with the AssetGovernor to constrain or permit motion generation actions.
- `LedgerEntry` (PK: `entityId`) — An append-only record in the sealed intelligence ledger capturing governance decisions and generation outcomes.
- `SiblingActor` (PK: `entityId`) — A registered sibling actor in the gftdcojp network-isekai ecosystem that can coordinate with the motion actor.
- `PersonaProfile` (PK: `entityId`) — A persona definition used to drive choreographic intent and creative direction for motion generation.
