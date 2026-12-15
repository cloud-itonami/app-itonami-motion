import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectMotionClip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clipId: {
      displayName: 'ClipId';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    generationSeed: {
      displayName: 'GenerationSeed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    personaFitScore: {
      displayName: 'PersonaFitScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceAssetPath: {
      displayName: 'SourceAssetPath';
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
   * Reject a motion clip that fails governor policy evaluation, recording the rejection in the append-only ledger.
   */
  export interface Params {
    readonly clipId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly generationSeed: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly personaFitScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceAssetPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reject a motion clip that fails governor policy evaluation, recording the rejection in the append-only ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectMotionClip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectMotionClip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reject a motion clip that fails governor policy evaluation, recording the rejection in the append-only ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clipId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} generationSeed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} [personaFitScore]
 * @param {ActionParam.PrimitiveType<"string">} sourceAssetPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectMotionClip extends ActionDefinition<rejectMotionClip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectMotionClip';
    description: 'Reject a motion clip that fails governor policy evaluation, recording the rejection in the append-only ledger.';
    displayName: 'Reject Motion Clip';
    modifiedEntities: {
      MotionClip: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectMotionClip.ParamsDefinition;
    rid: 'ri.action.reject-motion-clip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-motion-clip';

    signatures: rejectMotionClip.Signatures;
  };
  apiName: 'rejectMotionClip';
  type: 'action';
  unsanitizedApiName: 'reject-motion-clip';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectMotionClip: rejectMotionClip = {
  apiName: 'rejectMotionClip',
  type: 'action',
  unsanitizedApiName: 'reject-motion-clip',
  osdkMetadata: $osdkMetadata,
};
