import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowRequestUpdateWorkflow = {
  /** A name for the workflow. */
  name?: string;
  /** A description for the workflow. */
  description?: string;
  /**
   * The default storage type for runs that use this workflow. STATIC storage allocates a fixed
   * amount of storage. DYNAMIC storage dynamically scales the storage up or down, based on file
   * system utilization. For more information about static and dynamic storage, see Running
   * workflows in the Amazon Web Services HealthOmics User Guide.
   */
  storageType?: string;
  /**
   * The default static storage capacity (in gibibytes) for runs that use this workflow or workflow
   * version.
   */
  storageCapacity?: number;
  /**
   * The markdown content for the workflow's README file. This provides documentation and usage
   * information for users of the workflow.
   */
  readmeMarkdown?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowRequestUpdateWorkflowSchema: Schema<WorkflowRequestUpdateWorkflow> =
  s.object<WorkflowRequestUpdateWorkflow>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      storageType: s.optional(s.string()),
      storageCapacity: s.optional(s.int()),
      readmeMarkdown: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
