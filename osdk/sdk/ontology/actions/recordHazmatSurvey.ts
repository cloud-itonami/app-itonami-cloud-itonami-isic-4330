import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHazmatSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asbestosDetected: {
      displayName: 'AsbestosDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    clearanceStatus: {
      displayName: 'ClearanceStatus';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    leadDetected: {
      displayName: 'LeadDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectId: {
      displayName: 'ProjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyDate: {
      displayName: 'SurveyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    vocLevel: {
      displayName: 'VocLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Logs a pre-work hazardous materials survey (VOC, asbestos, lead) for a finishing project and updates the clearance status.
   */
  export interface Params {
    readonly asbestosDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly clearanceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leadDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly surveyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vocLevel: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a pre-work hazardous materials survey (VOC, asbestos, lead) for a finishing project and updates the clearance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHazmatSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHazmatSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a pre-work hazardous materials survey (VOC, asbestos, lead) for a finishing project and updates the clearance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [asbestosDetected]
 * @param {ActionParam.PrimitiveType<"string">} [clearanceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [leadDetected]
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vocLevel
 */
export interface recordHazmatSurvey extends ActionDefinition<recordHazmatSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHazmatSurvey';
    description: 'Logs a pre-work hazardous materials survey (VOC, asbestos, lead) for a finishing project and updates the clearance status.';
    displayName: 'Record Hazardous Materials Survey';
    modifiedEntities: {
      HazmatSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHazmatSurvey.ParamsDefinition;
    rid: 'ri.action.record-hazmat-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-hazmat-survey';

    signatures: recordHazmatSurvey.Signatures;
  };
  apiName: 'recordHazmatSurvey';
  type: 'action';
  unsanitizedApiName: 'record-hazmat-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHazmatSurvey: recordHazmatSurvey = {
  apiName: 'recordHazmatSurvey',
  type: 'action',
  unsanitizedApiName: 'record-hazmat-survey',
  osdkMetadata: $osdkMetadata,
};
