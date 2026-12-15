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

export namespace GuidelineComplianceReport {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isCompliant'
    | 'mandateId'
    | 'reportId'
    | 'reportingPeriod'
    | 'sectorConcentration'
    | 'stageConcentration'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly mandate: $SingleLinkAccessor<FundMandate>;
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
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MandateId'
     */
    readonly mandateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReportingPeriod'
     */
    readonly reportingPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorConcentration'
     */
    readonly sectorConcentration: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageConcentration'
     */
    readonly stageConcentration: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GuidelineComplianceReport, GuidelineComplianceReport.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuidelineComplianceReport.Props = keyof GuidelineComplianceReport.Props,
  > = $Osdk.Instance<GuidelineComplianceReport, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuidelineComplianceReport.Props = keyof GuidelineComplianceReport.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GuidelineComplianceReport extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GuidelineComplianceReport';
  primaryKeyApiName: 'reportId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GuidelineComplianceReport.ObjectSet;
    props: GuidelineComplianceReport.Props;
    linksType: GuidelineComplianceReport.Links;
    strictProps: GuidelineComplianceReport.StrictProps;
    requiredProps: 'reportId';
    apiName: 'GuidelineComplianceReport';
    description: 'A disclosure report showing sector and stage concentration compliance against fund guidelines for a given reporting period.';
    displayName: 'Guideline Compliance Report';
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
    primaryKeyApiName: 'reportId';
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
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MandateId'
       */
      mandateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportingPeriod'
       */
      reportingPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorConcentration'
       */
      sectorConcentration: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageConcentration'
       */
      stageConcentration: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.GuidelineComplianceReport';
    status: 'ACTIVE';
    titleProperty: 'reportId';
    type: 'object';
    visibility: undefined;
  };
}

export const GuidelineComplianceReport = {
  type: 'object',
  apiName: 'GuidelineComplianceReport',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reportId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GuidelineComplianceReport',
  },
} satisfies GuidelineComplianceReport & { internalDoNotUseMetadata: { rid: string } } as GuidelineComplianceReport;
