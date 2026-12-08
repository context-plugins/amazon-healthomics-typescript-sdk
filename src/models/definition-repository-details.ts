import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceReferenceSchema, type SourceReference } from "./source-reference.js";

export type DefinitionRepositoryDetails = {
  /** The Amazon Resource Name (ARN) of the connection to the source code repository. */
  connectionArn?: string;
  /**
   * The full repository identifier, including the repository owner and name. For example,
   * 'repository-owner/repository-name'.
   */
  fullRepositoryId?: string;
  sourceReference?: SourceReference;
  /**
   * The provider type of the source code repository, such as Bitbucket, GitHub,
   * GitHubEnterpriseServer, GitLab, and GitLabSelfManaged.
   */
  providerType?: string;
  /** The endpoint URL of the source code repository provider. */
  providerEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const definitionRepositoryDetailsSchema: Schema<DefinitionRepositoryDetails> =
  s.object<DefinitionRepositoryDetails>(
    {
      connectionArn: s.optional(s.string()),
      fullRepositoryId: s.optional(s.string()),
      sourceReference: s.optional(s.lazy(() => sourceReferenceSchema)),
      providerType: s.optional(s.string()),
      providerEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
