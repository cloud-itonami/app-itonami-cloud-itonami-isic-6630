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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6630 under ADR-2608130100 and ADR-0093.",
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

export const objFundMandate = defineObject({
  apiName: "FundMandate",
  displayName: "Fund Mandate",
  pluralDisplayName: "Fund Mandates",
  description: "A legal mandate governing the relationship between the GP entity and the fund vehicle, defining scope, fee structure, and operational authority.",
  primaryKeyPropertyApiName: "mandateId",
  titlePropertyApiName: "mandateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mandateId: str(),
    fundVehicleId: str(),
    feeStructure: str(),
    effectiveDate: ts(),
    expiryDate: ts(),
    isActive: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeeAccrualRecord = defineObject({
  apiName: "FeeAccrualRecord",
  displayName: "Fee Accrual Record",
  pluralDisplayName: "Fee Accrual Records",
  description: "A ledger entry recording management fee accrual for a given period, computed by the fee_accrual WASM kernel.",
  primaryKeyPropertyApiName: "accrualId",
  titlePropertyApiName: "accrualId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accrualId: str(),
    accrualPeriod: str(),
    accruedAmount: dbl(),
    accrualDate: ts(),
    isVerified: bool(),
    navBasis: dbl(),
    mandateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuidelineComplianceReport = defineObject({
  apiName: "GuidelineComplianceReport",
  displayName: "Guideline Compliance Report",
  pluralDisplayName: "Guideline Compliance Reports",
  description: "A disclosure report showing sector and stage concentration compliance against fund guidelines for a given reporting period.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportingPeriod: str(),
    sectorConcentration: dbl(),
    stageConcentration: dbl(),
    isCompliant: bool(),
    generatedAt: ts(),
    mandateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateDecision = defineObject({
  apiName: "GovernorGateDecision",
  displayName: "Governor Gate Decision",
  pluralDisplayName: "Governor Gate Decisions",
  description: "An independent governance decision record from the FundManagementGovernor that approves, rejects, or escalates a proposed operation.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    proposedActionId: str(),
    decisionOutcome: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    decidedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentCustodyRecord = defineObject({
  apiName: "DocumentCustodyRecord",
  displayName: "Document Custody Record",
  pluralDisplayName: "Document Custody Records",
  description: "A custody entry tracking physical document storage and retrieval managed by the document-custody robot.",
  primaryKeyPropertyApiName: "custodyId",
  titlePropertyApiName: "custodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    custodyId: str(),
    documentType: str(),
    storageLocation: str(),
    robotOperatorId: str(),
    lastAccessedAt: ts(),
    isSealed: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified identity record for a qualified, licensed fund management operator with data-sovereignty guarantees.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    licenseNumber: str(),
    jurisdiction: str(),
    identityVerifiedAt: ts(),
    dataSovereigntyAttested: bool(),
    accessLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMandateAccruals = defineLink({
  apiName: "mandateAccruals",
  one: {
    object: objFundMandate,
    metadata: {
      apiName: "accrualRecords",
      displayName: "accrualRecords",
      pluralDisplayName: "accrualRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeeAccrualRecord,
    metadata: {
      apiName: "mandate",
      displayName: "mandate",
      pluralDisplayName: "mandate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mandateId",
});

export const linkMandateComplianceReports = defineLink({
  apiName: "mandateComplianceReports",
  one: {
    object: objFundMandate,
    metadata: {
      apiName: "complianceReports",
      displayName: "complianceReports",
      pluralDisplayName: "complianceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuidelineComplianceReport,
    metadata: {
      apiName: "mandate",
      displayName: "mandate",
      pluralDisplayName: "mandate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mandateId",
});

export const linkGovernorDecisions = defineLink({
  apiName: "governorDecisions",
  one: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "governedMandates",
      displayName: "governedMandates",
      pluralDisplayName: "governedMandates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundMandate,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperatorCustodies = defineLink({
  apiName: "operatorCustodies",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentCustodyRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkOperatorGovernance = defineLink({
  apiName: "operatorGovernance",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionComputeFeeAccrual = defineCreateObjectAction({
  objectType: objFeeAccrualRecord,
  apiName: "compute-fee-accrual",
  displayName: "Compute Fee Accrual",
  description: "Invokes the fee_accrual WASM kernel to compute management fee accrual for a given period based on NAV and mandate terms.",
  status: "active",
  parameterConfiguration: {
    accrualId: reqStr(),
    accrualPeriod: reqStr(),
    accruedAmount: reqDbl(),
    accrualDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernorGateDecision,
  apiName: "gate-governance-decision",
  displayName: "Gate Governance Decision",
  description: "Submits a proposed operation to the FundManagementGovernor for independent gating; high and safety-critical actions require human sign-off.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    proposedActionId: reqStr(),
    decisionOutcome: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateComplianceReport = defineCreateObjectAction({
  objectType: objGuidelineComplianceReport,
  apiName: "generate-compliance-report",
  displayName: "Generate Compliance Report",
  description: "Generates a sector/stage concentration compliance report for a reporting period against fund guidelines.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportingPeriod: reqStr(),
    sectorConcentration: reqDbl(),
    stageConcentration: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "register-operator-identity",
  displayName: "Register Operator Identity",
  description: "Registers a qualified, licensed operator with verified identity and data-sovereignty attestation.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    licenseNumber: reqStr(),
    jurisdiction: reqStr(),
    identityVerifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealDocumentCustody = defineCreateObjectAction({
  objectType: objDocumentCustodyRecord,
  apiName: "seal-document-custody",
  displayName: "Seal Document Custody",
  description: "Instructs the document-custody robot to place a document in sealed physical custody under governor oversight.",
  status: "active",
  parameterConfiguration: {
    custodyId: reqStr(),
    documentType: reqStr(),
    storageLocation: reqStr(),
    robotOperatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
