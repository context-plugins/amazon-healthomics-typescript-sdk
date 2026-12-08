import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRegistryMapSchema, type ContainerRegistryMap } from "./container-registry-map.js";
import {
  definitionRepositoryDetailsSchema,
  type DefinitionRepositoryDetails,
} from "./definition-repository-details.js";
import { workflowParameterSchema, type WorkflowParameter } from "./workflow-parameter.js";

export type GetWorkflowVersionResponse = {
  /** ARN of the workflow version. */
  arn?: string;
  /** The workflow's ID. */
  workflowId?: string;
  /** The workflow version name. */
  versionName?: string;
  /** The accelerator for this workflow version. */
  accelerators?: string;
  /** When the workflow version was created. */
  creationTime?: Date;
  /** Description of the workflow version. */
  description?: string;
  /** Definition of the workflow version. */
  definition?: string;
  /** The workflow version's digest. */
  digest?: string;
  /** The workflow engine for this workflow version. */
  engine?: string;
  /** The path of the main definition file for the workflow. */
  main?: string;
  /** The metadata for the workflow version. */
  metadata?: Record<string, string>;
  /** The parameter template for the workflow version. */
  parameterTemplate?: Record<string, WorkflowParameter>;
  /** The workflow version status */
  status?: string;
  /** The workflow version status message */
  statusMessage?: string;
  /** The default storage type for the run. */
  storageType?: string;
  /** The default run storage capacity for static storage. */
  storageCapacity?: number;
  /** The workflow version type */
  type?: string;
  /** The workflow version tags */
  tags?: Record<string, string>;
  /** The universally unique identifier (UUID) value for this workflow version */
  uuid?: string;
  /** Amazon Web Services Id of the owner of the bucket. */
  workflowBucketOwnerId?: string;
  containerRegistryMap?: ContainerRegistryMap;
  /**
   * The README content for the workflow version, providing documentation and usage information
   * specific to this version.
   */
  readme?: string;
  definitionRepositoryDetails?: DefinitionRepositoryDetails;
  /**
   * The path to the workflow version README markdown file within the repository. This file provides
   * documentation and usage information for the workflow. If not specified, the README.md file from
   * the root directory of the repository will be used.
   */
  readmePath?: string;
  /**
   * The list of Nextflow profiles that are available for this workflow version. Profiles allow you
   * to select predefined configuration settings at runtime.
   */
  profiles?: string[];
  /**
   * A mapping of profile names to their parameter templates. Each profile defines its own set of
   * parameters that you can use when starting a run with that profile.
   */
  profileParameterTemplates?: Record<string, WorkflowParameter>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowVersionResponseSchema: Schema<GetWorkflowVersionResponse> =
  s.object<GetWorkflowVersionResponse>(
    {
      arn: s.optional(s.string()),
      workflowId: s.optional(s.string()),
      versionName: s.optional(s.string()),
      accelerators: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      definition: s.optional(s.string()),
      digest: s.optional(s.string()),
      engine: s.optional(s.string()),
      main: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.string())),
      parameterTemplate: s.optional(
        s.record(
          s.string(),
          s.lazy(() => workflowParameterSchema),
        ),
      ),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      storageType: s.optional(s.string()),
      storageCapacity: s.optional(s.int()),
      type: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      uuid: s.optional(s.string()),
      workflowBucketOwnerId: s.optional(s.string()),
      containerRegistryMap: s.optional(s.lazy(() => containerRegistryMapSchema)),
      readme: s.optional(s.string()),
      definitionRepositoryDetails: s.optional(s.lazy(() => definitionRepositoryDetailsSchema)),
      readmePath: s.optional(s.string()),
      profiles: s.optional(s.array(s.string())),
      profileParameterTemplates: s.optional(
        s.record(
          s.string(),
          s.lazy(() => workflowParameterSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
