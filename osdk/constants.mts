export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6910-jpn-nichibenren" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-69-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nichibenrenassociationrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6910JpnNi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nichibenren Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Japan Federation of Bar Associations (Nichibenren) industry self-regulatory rule catalog, governing association-level compliance facts, rule governance, and audit-ledger traceability" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nichibenren-association-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationRule": "entityId",
  "PrefecturalBarAssociation": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerEntry": "entityId",
  "RuleGovernanceCommittee": "entityId",
  "CitationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "entityId"
  },
  "revise-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "entityId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "verify-citation-record": {
    "objectType": "CitationRecord",
    "primaryKey": "entityId"
  },
  "convene-governance-committee": {
    "objectType": "RuleGovernanceCommittee",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
