import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeFeeAccrual {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accrualDate: {
      displayName: 'AccrualDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    accrualId: {
      displayName: 'AccrualId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accrualPeriod: {
      displayName: 'AccrualPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accruedAmount: {
      displayName: 'AccruedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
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
    navBasis: {
      displayName: 'NavBasis';
      multiplicity: false;
      nullable: true;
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
   * Invokes the fee_accrual WASM kernel to compute management fee accrual for a given period based on NAV and mandate terms.
   */
  export interface Params {
    readonly accrualDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly accrualId: ActionParam.PrimitiveType<'string'>;

    readonly accrualPeriod: ActionParam.PrimitiveType<'string'>;

    readonly accruedAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mandateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly navBasis?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the fee_accrual WASM kernel to compute management fee accrual for a given period based on NAV and mandate terms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeFeeAccrual.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeFeeAccrual.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the fee_accrual WASM kernel to compute management fee accrual for a given period based on NAV and mandate terms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accrualDate
 * @param {ActionParam.PrimitiveType<"string">} accrualId
 * @param {ActionParam.PrimitiveType<"string">} accrualPeriod
 * @param {ActionParam.PrimitiveType<"double">} accruedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [mandateId]
 * @param {ActionParam.PrimitiveType<"double">} [navBasis]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeFeeAccrual extends ActionDefinition<computeFeeAccrual.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeFeeAccrual';
    description: 'Invokes the fee_accrual WASM kernel to compute management fee accrual for a given period based on NAV and mandate terms.';
    displayName: 'Compute Fee Accrual';
    modifiedEntities: {
      FeeAccrualRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computeFeeAccrual.ParamsDefinition;
    rid: 'ri.action.compute-fee-accrual';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-fee-accrual';

    signatures: computeFeeAccrual.Signatures;
  };
  apiName: 'computeFeeAccrual';
  type: 'action';
  unsanitizedApiName: 'compute-fee-accrual';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeFeeAccrual: computeFeeAccrual = {
  apiName: 'computeFeeAccrual',
  type: 'action',
  unsanitizedApiName: 'compute-fee-accrual',
  osdkMetadata: $osdkMetadata,
};
