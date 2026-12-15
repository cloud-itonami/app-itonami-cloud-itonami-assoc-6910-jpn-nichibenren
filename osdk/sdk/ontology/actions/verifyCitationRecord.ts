import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationRecord {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceTitle: {
      displayName: 'SourceTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
    verificationScore: {
      displayName: 'VerificationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Runs the verify_citations script against a citation record to confirm source integrity and update the verification score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retrievedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the verify_citations script against a citation record to confirm source integrity and update the verification score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the verify_citations script against a citation record to confirm source integrity and update the verification score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceTitle
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [verificationScore]
 */
export interface verifyCitationRecord extends ActionDefinition<verifyCitationRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationRecord';
    description: 'Runs the verify_citations script against a citation record to confirm source integrity and update the verification score.';
    displayName: 'Verify Citation Record';
    modifiedEntities: {
      CitationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationRecord.ParamsDefinition;
    rid: 'ri.action.verify-citation-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-record';

    signatures: verifyCitationRecord.Signatures;
  };
  apiName: 'verifyCitationRecord';
  type: 'action';
  unsanitizedApiName: 'verify-citation-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationRecord: verifyCitationRecord = {
  apiName: 'verifyCitationRecord',
  type: 'action',
  unsanitizedApiName: 'verify-citation-record',
  osdkMetadata: $osdkMetadata,
};
