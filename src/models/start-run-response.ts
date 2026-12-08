import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationDetailsSchema, type ConfigurationDetails } from "./configuration-details.js";

export type StartRunResponse = {
  /** Unique resource identifier for the run. */
  arn?: string;
  /** The run's ID. */
  id?: string;
  /** The run's status. */
  status?: string;
  /** The run's tags. */
  tags?: Record<string, string>;
  /** The universally unique identifier for a run. */
  uuid?: string;
  /** The destination for workflow outputs. */
  runOutputUri?: string;
  configuration?: ConfigurationDetails;
  /** Networking mode for the workflow run. */
  networkingMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRunResponseSchema: Schema<StartRunResponse> = s.object<StartRunResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    uuid: s.optional(s.string()),
    runOutputUri: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => configurationDetailsSchema)),
    networkingMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
