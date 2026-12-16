import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAssociationRule = defineObject({
  apiName: "AssociationRule",
  displayName: "Association Rule",
  pluralDisplayName: "Association Rules",
  description: "A self-regulatory rule published by the Japan Federation of Bar Associations (Nichibenren) governing legal activities under ISIC 6910.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrefecturalBarAssociation = defineObject({
  apiName: "PrefecturalBarAssociation",
  displayName: "Prefectural Bar Association",
  pluralDisplayName: "Prefectural Bar Associations",
  description: "A regional bar association affiliated with Nichibenren, representing legal practitioners within a specific Japanese prefecture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prefectureCode: str(),
    associationName: str(),
    memberCount: int(),
    foundingDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a compliance event or determination under a Nichibenren association rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factType: str(),
    factDescription: str(),
    occurredAt: ts(),
    severityScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger tracking changes to association rules, compliance facts, and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleGovernanceCommittee = defineObject({
  apiName: "RuleGovernanceCommittee",
  displayName: "Rule Governance Committee",
  pluralDisplayName: "Rule Governance Committees",
  description: "A committee within Nichibenren responsible for reviewing, amending, and approving self-regulatory rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    memberCount: int(),
    quorumThreshold: int(),
    lastConvenedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A verified citation linking a compliance fact or rule to an authoritative source document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    sourceTitle: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    verificationScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsAssociationRule = defineLink({
  apiName: "governsAssociationRule",
  one: {
    object: objRuleGovernanceCommittee,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "governingCommittees",
      displayName: "governingCommittees",
      pluralDisplayName: "governingCommittees",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAffiliatedPrefecture = defineLink({
  apiName: "affiliatedPrefecture",
  one: {
    object: objPrefecturalBarAssociation,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "affiliatedPrefectures",
      displayName: "affiliatedPrefectures",
      pluralDisplayName: "affiliatedPrefectures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentsComplianceFact = defineLink({
  apiName: "documentsComplianceFact",
  one: {
    object: objAssociationRule,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "documentingRule",
      displayName: "documentingRule",
      pluralDisplayName: "documentingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsAuditEntry = defineLink({
  apiName: "recordsAuditEntry",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedFact",
      displayName: "recordedFact",
      pluralDisplayName: "recordedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitesSourceForFact = defineLink({
  apiName: "citesSourceForFact",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "citations",
      displayName: "citations",
      pluralDisplayName: "citations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRecord,
    metadata: {
      apiName: "citedFact",
      displayName: "citedFact",
      pluralDisplayName: "citedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishAssociationRule = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "publish-association-rule",
  displayName: "Publish Association Rule",
  description: "Publishes a new self-regulatory rule into the Nichibenren catalog, creating an initial audit ledger entry and setting the rule to active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseAssociationRule = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "revise-association-rule",
  displayName: "Revise Association Rule",
  description: "Applies an amendment to an existing association rule, incrementing the revision count and recording the change in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Logs a new compliance event against an association rule, assigning severity and marking the fact as pending verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factType: reqStr(),
    factDescription: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCitationRecord = defineCreateObjectAction({
  objectType: objCitationRecord,
  apiName: "verify-citation-record",
  displayName: "Verify Citation Record",
  description: "Runs the verify_citations script against a citation record to confirm source integrity and update the verification score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    sourceTitle: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConveneGovernanceCommittee = defineCreateObjectAction({
  objectType: objRuleGovernanceCommittee,
  apiName: "convene-governance-committee",
  displayName: "Convene Governance Committee",
  description: "Records a committee session, updating the lastConvenedAt timestamp and triggering review of pending rule amendments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    committeeName: reqStr(),
    memberCount: reqInt(),
    quorumThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
