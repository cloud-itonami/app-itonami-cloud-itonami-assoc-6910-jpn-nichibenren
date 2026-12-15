import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conveneGovernanceCommittee {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committeeName: {
      displayName: 'CommitteeName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastConvenedAt: {
      displayName: 'LastConvenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a committee session, updating the lastConvenedAt timestamp and triggering review of pending rule amendments.
   */
  export interface Params {
    readonly committeeName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastConvenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a committee session, updating the lastConvenedAt timestamp and triggering review of pending rule amendments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conveneGovernanceCommittee.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conveneGovernanceCommittee.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a committee session, updating the lastConvenedAt timestamp and triggering review of pending rule amendments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} committeeName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConvenedAt]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"integer">} quorumThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conveneGovernanceCommittee extends ActionDefinition<conveneGovernanceCommittee.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conveneGovernanceCommittee';
    description: 'Records a committee session, updating the lastConvenedAt timestamp and triggering review of pending rule amendments.';
    displayName: 'Convene Governance Committee';
    modifiedEntities: {
      RuleGovernanceCommittee: {
        created: true;
        modified: false;
      };
    };
    parameters: conveneGovernanceCommittee.ParamsDefinition;
    rid: 'ri.action.convene-governance-committee';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'convene-governance-committee';

    signatures: conveneGovernanceCommittee.Signatures;
  };
  apiName: 'conveneGovernanceCommittee';
  type: 'action';
  unsanitizedApiName: 'convene-governance-committee';
  osdkMetadata: typeof $osdkMetadata;
}

export const conveneGovernanceCommittee: conveneGovernanceCommittee = {
  apiName: 'conveneGovernanceCommittee',
  type: 'action',
  unsanitizedApiName: 'convene-governance-committee',
  osdkMetadata: $osdkMetadata,
};
