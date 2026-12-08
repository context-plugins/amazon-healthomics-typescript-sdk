import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceReferenceSchema, type SourceReference } from "./source-reference.js";

export type DefinitionRepository = {
  /** The Amazon Resource Name (ARN) of the connection to the source code repository. */
  connectionArn: string;
  /**
   * The full repository identifier, including the repository owner and name. For example,
   * 'repository-owner/repository-name'.
   */
  fullRepositoryId: string;
  sourceReference?: SourceReference;
  /**
   * A list of file patterns to exclude when retrieving the workflow definition from the repository.
   */
  excludeFilePatterns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const definitionRepositorySchema: Schema<DefinitionRepository> = s.object<DefinitionRepository>(
  {
    connectionArn: s.string(),
    fullRepositoryId: s.string(),
    sourceReference: s.optional(s.lazy(() => sourceReferenceSchema)),
    excludeFilePatterns: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
