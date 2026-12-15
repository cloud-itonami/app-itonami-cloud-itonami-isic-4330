import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorGate {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationResult: {
      displayName: 'EvaluationResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    overrideAttempted: {
      displayName: 'OverrideAttempted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Runs the Finishing Governor's closed-op allowlist, site-verification, fall-protection, hazmat-survey, and unresolved-concern checks against a proposal. Blocking gates are un-overri
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly overrideAttempted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the Finishing Governor's closed-op allowlist, site-verification, fall-protection, hazmat-survey, and unresolved-concern checks against a proposal. Blocking gates are un-overri
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the Finishing Governor's closed-op allowlist, site-verification, fall-protection, hazmat-survey, and unresolved-concern checks against a proposal. Blocking gates are un-overri
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evaluationResult]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBlocking
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluatedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [overrideAttempted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorGate extends ActionDefinition<evaluateGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorGate';
    description: "Runs the Finishing Governor's closed-op allowlist, site-verification, fall-protection, hazmat-survey, and unresolved-concern checks against a proposal. Blocking gates are un-overri";
    displayName: 'Evaluate Governor Gate';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorGate.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-gate';

    signatures: evaluateGovernorGate.Signatures;
  };
  apiName: 'evaluateGovernorGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorGate: evaluateGovernorGate = {
  apiName: 'evaluateGovernorGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-gate',
  osdkMetadata: $osdkMetadata,
};
