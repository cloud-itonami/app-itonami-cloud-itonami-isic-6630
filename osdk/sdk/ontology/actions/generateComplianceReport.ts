import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateComplianceReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mandateId: {
      displayName: 'MandateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorConcentration: {
      displayName: 'SectorConcentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stageConcentration: {
      displayName: 'StageConcentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generates a sector/stage concentration compliance report for a reporting period against fund guidelines.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mandateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly sectorConcentration: ActionParam.PrimitiveType<'double'>;

    readonly stageConcentration: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a sector/stage concentration compliance report for a reporting period against fund guidelines.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateComplianceReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateComplianceReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a sector/stage concentration compliance report for a reporting period against fund guidelines.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [mandateId]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportingPeriod
 * @param {ActionParam.PrimitiveType<"double">} sectorConcentration
 * @param {ActionParam.PrimitiveType<"double">} stageConcentration
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateComplianceReport extends ActionDefinition<generateComplianceReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateComplianceReport';
    description: 'Generates a sector/stage concentration compliance report for a reporting period against fund guidelines.';
    displayName: 'Generate Compliance Report';
    modifiedEntities: {
      GuidelineComplianceReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateComplianceReport.ParamsDefinition;
    rid: 'ri.action.generate-compliance-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-compliance-report';

    signatures: generateComplianceReport.Signatures;
  };
  apiName: 'generateComplianceReport';
  type: 'action';
  unsanitizedApiName: 'generate-compliance-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateComplianceReport: generateComplianceReport = {
  apiName: 'generateComplianceReport',
  type: 'action',
  unsanitizedApiName: 'generate-compliance-report',
  osdkMetadata: $osdkMetadata,
};
