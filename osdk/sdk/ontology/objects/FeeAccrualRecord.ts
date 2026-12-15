import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FundMandate } from './FundMandate.js';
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

export namespace FeeAccrualRecord {
  export type PropertyKeys =
    | 'accrualDate'
    | 'accrualId'
    | 'accrualPeriod'
    | 'accruedAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'mandateId'
    | 'navBasis'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly mandate: $SingleLinkAccessor<FundMandate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccrualDate'
     */
    readonly accrualDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AccrualId'
     */
    readonly accrualId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AccrualPeriod'
     */
    readonly accrualPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AccruedAmount'
     */
    readonly accruedAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MandateId'
     */
    readonly mandateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NavBasis'
     */
    readonly navBasis: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FeeAccrualRecord, FeeAccrualRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeeAccrualRecord.Props = keyof FeeAccrualRecord.Props,
  > = $Osdk.Instance<FeeAccrualRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeeAccrualRecord.Props = keyof FeeAccrualRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FeeAccrualRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FeeAccrualRecord';
  primaryKeyApiName: 'accrualId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FeeAccrualRecord.ObjectSet;
    props: FeeAccrualRecord.Props;
    linksType: FeeAccrualRecord.Links;
    strictProps: FeeAccrualRecord.StrictProps;
    requiredProps: 'accrualId';
    apiName: 'FeeAccrualRecord';
    description: 'A ledger entry recording management fee accrual for a given period, computed by the fee_accrual WASM kernel.';
    displayName: 'Fee Accrual Record';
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
      mandate: $ObjectMetadata.Link<FundMandate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'accrualId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccrualDate'
       */
      accrualDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccrualId'
       */
      accrualId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccrualPeriod'
       */
      accrualPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccruedAmount'
       */
      accruedAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MandateId'
       */
      mandateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NavBasis'
       */
      navBasis: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FeeAccrualRecord';
    status: 'ACTIVE';
    titleProperty: 'accrualId';
    type: 'object';
    visibility: undefined;
  };
}

export const FeeAccrualRecord = {
  type: 'object',
  apiName: 'FeeAccrualRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'accrualId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FeeAccrualRecord',
  },
} satisfies FeeAccrualRecord & { internalDoNotUseMetadata: { rid: string } } as FeeAccrualRecord;
