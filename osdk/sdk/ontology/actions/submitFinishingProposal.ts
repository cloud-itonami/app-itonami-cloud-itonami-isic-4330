import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFinishingProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorModel: {
      displayName: 'AdvisorModel';
      multiplicity: false;
      nullable: false;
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hazmatRequired: {
      displayName: 'HazmatRequired';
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
    proposalText: {
      displayName: 'ProposalText';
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
   * Creates a new proposal-only artifact from the Finishing Advisor for a finishing project. The proposal is routed to the Governor for gate evaluation and never carries execution auth
   */
  export interface Params {
    readonly advisorModel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly hazmatRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly proposalText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new proposal-only artifact from the Finishing Advisor for a finishing project. The proposal is routed to the Governor for gate evaluation and never carries execution auth
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFinishingProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFinishingProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new proposal-only artifact from the Finishing Advisor for a finishing project. The proposal is routed to the Governor for gate evaluation and never carries execution auth
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorModel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatRequired]
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"string">} proposalText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFinishingProposal extends ActionDefinition<submitFinishingProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFinishingProposal';
    description: 'Creates a new proposal-only artifact from the Finishing Advisor for a finishing project. The proposal is routed to the Governor for gate evaluation and never carries execution auth';
    displayName: 'Submit Finishing Proposal';
    modifiedEntities: {
      FinishingProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFinishingProposal.ParamsDefinition;
    rid: 'ri.action.submit-finishing-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-finishing-proposal';

    signatures: submitFinishingProposal.Signatures;
  };
  apiName: 'submitFinishingProposal';
  type: 'action';
  unsanitizedApiName: 'submit-finishing-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFinishingProposal: submitFinishingProposal = {
  apiName: 'submitFinishingProposal',
  type: 'action',
  unsanitizedApiName: 'submit-finishing-proposal',
  osdkMetadata: $osdkMetadata,
};
