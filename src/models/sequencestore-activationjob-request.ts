import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startReadSetActivationJobSourceItemSchema,
  type StartReadSetActivationJobSourceItem,
} from "./start-read-set-activation-job-source-item.js";

export type SequencestoreActivationjobRequest = {
  /** To ensure that jobs don't run multiple times, specify a unique token for each job. */
  clientToken?: string;
  /** The job's source files. */
  sources: StartReadSetActivationJobSourceItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequencestoreActivationjobRequestSchema: Schema<SequencestoreActivationjobRequest> =
  s.object<SequencestoreActivationjobRequest>(
    {
      clientToken: s.optional(s.string()),
      sources: s.array(s.lazy(() => startReadSetActivationJobSourceItemSchema)),
    },
    { additionalProperties: s.json() },
  );
