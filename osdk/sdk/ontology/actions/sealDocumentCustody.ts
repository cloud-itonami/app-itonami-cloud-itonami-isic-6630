import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealDocumentCustody {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyId: {
      displayName: 'CustodyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAccessedAt: {
      displayName: 'LastAccessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageLocation: {
      displayName: 'StorageLocation';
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
   * Instructs the document-custody robot to place a document in sealed physical custody under governor oversight.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyId: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAccessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotOperatorId: ActionParam.PrimitiveType<'string'>;

    readonly storageLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Instructs the document-custody robot to place a document in sealed physical custody under governor oversight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealDocumentCustody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealDocumentCustody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Instructs the document-custody robot to place a document in sealed physical custody under governor oversight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} custodyId
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAccessedAt]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} robotOperatorId
 * @param {ActionParam.PrimitiveType<"string">} storageLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealDocumentCustody extends ActionDefinition<sealDocumentCustody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealDocumentCustody';
    description: 'Instructs the document-custody robot to place a document in sealed physical custody under governor oversight.';
    displayName: 'Seal Document Custody';
    modifiedEntities: {
      DocumentCustodyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: sealDocumentCustody.ParamsDefinition;
    rid: 'ri.action.seal-document-custody';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-document-custody';

    signatures: sealDocumentCustody.Signatures;
  };
  apiName: 'sealDocumentCustody';
  type: 'action';
  unsanitizedApiName: 'seal-document-custody';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealDocumentCustody: sealDocumentCustody = {
  apiName: 'sealDocumentCustody',
  type: 'action',
  unsanitizedApiName: 'seal-document-custody',
  osdkMetadata: $osdkMetadata,
};
