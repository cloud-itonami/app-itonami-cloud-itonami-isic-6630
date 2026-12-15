import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeeAccrualRecord } from './FeeAccrualRecord.js';
import type { GuidelineComplianceReport } from './GuidelineComplianceReport.js';
import type { GovernorGateDecision } from './GovernorGateDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FundMandate {
  export type PropertyKeys =
    | 'createdAt'
    | 'decisionId'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'feeStructure'
    | 'fundVehicleId'
    | 'governanceStatus'
    | 'isActive'
    | 'mandateId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly accrualRecords: FeeAccrualRecord.ObjectSet;
    readonly complianceReports: GuidelineComplianceReport.ObjectSet;
    readonly decision: $SingleLinkAccessor<GovernorGateDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeeStructure'
     */
    readonly feeStructure: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundVehicleId'
     */
    readonly fundVehicleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MandateId'
     */
    readonly mandateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FundMandate, FundMandate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundMandate.Props = keyof FundMandate.Props,
  > = $Osdk.Instance<FundMandate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundMandate.Props = keyof FundMandate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FundMandate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FundMandate';
  primaryKeyApiName: 'mandateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FundMandate.ObjectSet;
    props: FundMandate.Props;
    linksType: FundMandate.Links;
    strictProps: FundMandate.StrictProps;
    requiredProps: 'mandateId';
    apiName: 'FundMandate';
    description: 'A legal mandate governing the relationship between the GP entity and the fund vehicle, defining scope, fee structure, and operational authority.';
    displayName: 'Fund Mandate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      accrualRecords: $ObjectMetadata.Link<FeeAccrualRecord, true>;
      complianceReports: $ObjectMetadata.Link<GuidelineComplianceReport, true>;
      decision: $ObjectMetadata.Link<GovernorGateDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mandateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeeStructure'
       */
      feeStructure: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundVehicleId'
       */
      fundVehicleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MandateId'
       */
      mandateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FundMandate';
    status: 'ACTIVE';
    titleProperty: 'mandateId';
    type: 'object';
    visibility: undefined;
  };
}

export const FundMandate = {
  type: 'object',
  apiName: 'FundMandate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mandateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FundMandate',
  },
} satisfies FundMandate & { internalDoNotUseMetadata: { rid: string } } as FundMandate;
