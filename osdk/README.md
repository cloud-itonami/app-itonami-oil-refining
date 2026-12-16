<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-refining — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-refining-v1`
- **Display Name**: Itonami Oil Refining Actor Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilRefiningActorGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilRefiningActorGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorDescriptor` (PK: `entityId`) — The JSON-LD manifest declaring what the oil-refining actor is, what it requires, and which pipeline segment it owns.
- `AttestationGate` (PK: `entityId`) — The deny-by-default gate requiring all seven attestations before any effect is emitted.
- `MigrationRecord` (PK: `entityId`) — Record of the supersession boundary — what was migrated, what was not, and the do-not-extend directive.
- `PipelineSegment` (PK: `entityId`) — One of the seven oil-* pipeline segments declared in the actor manifest.
- `YieldModelDeclaration` (PK: `entityId`) — Declaration of the yield (歩留まり) data model scope — what is declared versus what is absent.
- `RepositoryArtifact` (PK: `entityId`) — A tracked artifact within the repository with its integrity digest and governance status.
