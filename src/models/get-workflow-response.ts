import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRegistryMapSchema, type ContainerRegistryMap } from "./container-registry-map.js";
import {
  definitionRepositoryDetailsSchema,
  type DefinitionRepositoryDetails,
} from "./definition-repository-details.js";
import { workflowParameterSchema, type WorkflowParameter } from "./workflow-parameter.js";

export type GetWorkflowResponse = {
  /** The workflow's ARN. */
  arn?: string;
  /** The workflow's ID. */
  id?: string;
  /** The workflow's status. */
  status?: string;
  /** The workflow's type. */
  type?: string;
  /** The workflow's name. */
  name?: string;
  /** The workflow's description. */
  description?: string;
  /** The workflow's engine. */
  engine?: string;
  /** The workflow's definition. */
  definition?: string;
  /** The path of the main definition file for the workflow. */
  main?: string;
  /** The workflow's digest. */
  digest?: string;
  /** The workflow's parameter template. */
  parameterTemplate?: Record<string, WorkflowParameter>;
  /**
   * The default static storage capacity (in gibibytes) for runs that use this workflow or workflow
   * version.
   */
  storageCapacity?: number;
  /** When the workflow was created. */
  creationTime?: Date;
  /** The workflow's status message. */
  statusMessage?: string;
  /** The workflow's tags. */
  tags?: Record<string, string>;
  /** Gets metadata for the workflow. */
  metadata?: Record<string, string>;
  /** The computational accelerator specified to run the workflow. */
  accelerators?: string;
  /** The default storage type for runs using this workflow. */
  storageType?: string;
  /** The universally unique identifier (UUID) value for this workflow. */
  uuid?: string;
  containerRegistryMap?: ContainerRegistryMap;
  /** The README content for the workflow, providing documentation and usage information. */
  readme?: string;
  definitionRepositoryDetails?: DefinitionRepositoryDetails;
  /**
   * The path to the workflow README markdown file within the repository. This file provides
   * documentation and usage information for the workflow. If not specified, the README.md file from
   * the root directory of the repository will be used.
   */
  readmePath?: string;
  /**
   * The list of Nextflow profiles that are available for this workflow. Profiles allow you to
   * select predefined configuration settings at runtime.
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

export const getWorkflowResponseSchema: Schema<GetWorkflowResponse> = s.object<GetWorkflowResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    engine: s.optional(s.string()),
    definition: s.optional(s.string()),
    main: s.optional(s.string()),
    digest: s.optional(s.string()),
    parameterTemplate: s.optional(
      s.record(
        s.string(),
        s.lazy(() => workflowParameterSchema),
      ),
    ),
    storageCapacity: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    metadata: s.optional(s.record(s.string(), s.string())),
    accelerators: s.optional(s.string()),
    storageType: s.optional(s.string()),
    uuid: s.optional(s.string()),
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
