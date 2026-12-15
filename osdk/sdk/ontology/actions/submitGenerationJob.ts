import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitGenerationJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetTokens: {
      displayName: 'BudgetTokens';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leaseExpiry: {
      displayName: 'LeaseExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Submit a new motion generation job to the murakumo fleet with persona-flavored gene pool constraints and token budget allocation.
   */
  export interface Params {
    readonly budgetTokens: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly leaseExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new motion generation job to the murakumo fleet with persona-flavored gene pool constraints and token budget allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitGenerationJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitGenerationJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new motion generation job to the murakumo fleet with persona-flavored gene pool constraints and token budget allocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} budgetTokens
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"timestamp">} [leaseExpiry]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitGenerationJob extends ActionDefinition<submitGenerationJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitGenerationJob';
    description: 'Submit a new motion generation job to the murakumo fleet with persona-flavored gene pool constraints and token budget allocation.';
    displayName: 'Submit Generation Job';
    modifiedEntities: {
      GenerationJob: {
        created: true;
        modified: false;
      };
    };
    parameters: submitGenerationJob.ParamsDefinition;
    rid: 'ri.action.submit-generation-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-generation-job';

    signatures: submitGenerationJob.Signatures;
  };
  apiName: 'submitGenerationJob';
  type: 'action';
  unsanitizedApiName: 'submit-generation-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitGenerationJob: submitGenerationJob = {
  apiName: 'submitGenerationJob',
  type: 'action',
  unsanitizedApiName: 'submit-generation-job',
  osdkMetadata: $osdkMetadata,
};
