import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionFinishingPhase {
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
    estimatedDurationHours: {
      displayName: 'EstimatedDurationHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseStatus: {
      displayName: 'PhaseStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectId: {
      displayName: 'ProjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Advances a finishing phase through its lifecycle (pending → in-progress → completed or blocked) and records the transition in the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances a finishing phase through its lifecycle (pending → in-progress → completed or blocked) and records the transition in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionFinishingPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionFinishingPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances a finishing phase through its lifecycle (pending → in-progress → completed or blocked) and records the transition in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} [phaseStatus]
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionFinishingPhase extends ActionDefinition<transitionFinishingPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionFinishingPhase';
    description: 'Advances a finishing phase through its lifecycle (pending → in-progress → completed or blocked) and records the transition in the audit ledger.';
    displayName: 'Transition Finishing Phase';
    modifiedEntities: {
      FinishingPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionFinishingPhase.ParamsDefinition;
    rid: 'ri.action.transition-finishing-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-finishing-phase';

    signatures: transitionFinishingPhase.Signatures;
  };
  apiName: 'transitionFinishingPhase';
  type: 'action';
  unsanitizedApiName: 'transition-finishing-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionFinishingPhase: transitionFinishingPhase = {
  apiName: 'transitionFinishingPhase',
  type: 'action',
  unsanitizedApiName: 'transition-finishing-phase',
  osdkMetadata: $osdkMetadata,
};
