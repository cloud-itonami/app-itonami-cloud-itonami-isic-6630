import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessLevel: {
      displayName: 'AccessLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataSovereigntyAttested: {
      displayName: 'DataSovereigntyAttested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    identityVerifiedAt: {
      displayName: 'IdentityVerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a qualified, licensed operator with verified identity and data-sovereignty attestation.
   */
  export interface Params {
    readonly accessLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataSovereigntyAttested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a qualified, licensed operator with verified identity and data-sovereignty attestation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a qualified, licensed operator with verified identity and data-sovereignty attestation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accessLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dataSovereigntyAttested]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} identityVerifiedAt
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorIdentity extends ActionDefinition<registerOperatorIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorIdentity';
    description: 'Registers a qualified, licensed operator with verified identity and data-sovereignty attestation.';
    displayName: 'Register Operator Identity';
    modifiedEntities: {
      OperatorIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorIdentity.ParamsDefinition;
    rid: 'ri.action.register-operator-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-identity';

    signatures: registerOperatorIdentity.Signatures;
  };
  apiName: 'registerOperatorIdentity';
  type: 'action';
  unsanitizedApiName: 'register-operator-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorIdentity: registerOperatorIdentity = {
  apiName: 'registerOperatorIdentity',
  type: 'action',
  unsanitizedApiName: 'register-operator-identity',
  osdkMetadata: $osdkMetadata,
};
