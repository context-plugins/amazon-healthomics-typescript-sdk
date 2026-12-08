import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowVersionRequestUpdateWorkflowVersion = {
  /** Description of the workflow version. */
  description?: string;
  /**
   * The default storage type for runs that use this workflow version. The storageType can be
   * overridden at run time. DYNAMIC storage dynamically scales the storage up or down, based on
   * file system utilization. STATIC storage allocates a fixed amount of storage. For more
   * information about dynamic and static storage types, see Run storage types in the in the Amazon
   * Web Services HealthOmics User Guide .
   */
  storageType?: string;
  /**
   * The default static storage capacity (in gibibytes) for runs that use this workflow version. The
   * storageCapacity can be overwritten at run time. The storage capacity is not required for runs
   * with a DYNAMIC storage type.
   */
  storageCapacity?: number;
  /**
   * The markdown content for the workflow version's README file. This provides documentation and
   * usage information for users of this specific workflow version.
   */
  readmeMarkdown?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowVersionRequestUpdateWorkflowVersionSchema: Schema<WorkflowVersionRequestUpdateWorkflowVersion> =
  s.object<WorkflowVersionRequestUpdateWorkflowVersion>(
    {
      description: s.optional(s.string()),
      storageType: s.optional(s.string()),
      storageCapacity: s.optional(s.int()),
      readmeMarkdown: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
