import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRegistryMapSchema, type ContainerRegistryMap } from "./container-registry-map.js";
import { definitionRepositorySchema, type DefinitionRepository } from "./definition-repository.js";
import { workflowParameterSchema, type WorkflowParameter } from "./workflow-parameter.js";

export type WorkflowVersionRequest = {
  /**
   * A name for the workflow version. Provide a version name that is unique for this workflow. You
   * cannot change the name after HealthOmics creates the version. The version name must start with
   * a letter or number and it can include upper-case and lower-case letters, numbers, hyphens,
   * periods and underscores. The maximum length is 64 characters. You can use a simple naming
   * scheme, such as version1, version2, version3. You can also match your workflow versions with
   * your own internal versioning conventions, such as 2.7.0, 2.7.1, 2.7.2.
   */
  versionName: string;
  /**
   * A ZIP archive containing the main workflow definition file and dependencies that it imports for
   * this workflow version. You can use a file with a ://fileb prefix instead of the Base64 string.
   * For more information, see Workflow definition requirements in the Amazon Web Services
   * HealthOmics User Guide.
   */
  definitionZip?: string;
  /**
   * The S3 URI of a definition for this workflow version. The S3 bucket must be in the same region
   * as this workflow version.
   */
  definitionUri?: string;
  /** The computational accelerator for this workflow version. */
  accelerators?: string;
  /** A description for this workflow version. */
  description?: string;
  /**
   * The workflow engine for this workflow version. This is only required if you have workflow
   * definition files from more than one engine in your zip file. Otherwise, the service can detect
   * the engine automatically from your workflow definition.
   */
  engine?: string;
  /**
   * The path of the main definition file for this workflow version. This parameter is not required
   * if the ZIP archive contains only one workflow definition file, or if the main definition file
   * is named “main”. An example path is: workflow-definition/main-file.wdl.
   */
  main?: string;
  /**
   * A parameter template for this workflow version. If this field is blank, Amazon Web Services
   * HealthOmics will automatically parse the parameter template values from your workflow
   * definition file. To override these service generated default values, provide a parameter
   * template. To view an example of a parameter template, see Parameter template files in the
   * Amazon Web Services HealthOmics User Guide.
   */
  parameterTemplate?: Record<string, WorkflowParameter>;
  /**
   * An idempotency token to ensure that duplicate workflows are not created when Amazon Web
   * Services HealthOmics submits retry requests.
   */
  requestId: string;
  /**
   * The default storage type for runs that use this workflow version. The storageType can be
   * overridden at run time. DYNAMIC storage dynamically scales the storage up or down, based on
   * file system utilization. STATIC storage allocates a fixed amount of storage. For more
   * information about dynamic and static storage types, see Run storage types in the Amazon Web
   * Services HealthOmics User Guide.
   */
  storageType?: string;
  /**
   * The default static storage capacity (in gibibytes) for runs that use this workflow version. The
   * storageCapacity can be overwritten at run time. The storage capacity is not required for runs
   * with a DYNAMIC storage type.
   */
  storageCapacity?: number;
  /**
   * Tags for this workflow version. You can define up to 50 tags for the workflow. For more
   * information, see Adding a tag in the Amazon Web Services HealthOmics User Guide.
   */
  tags?: Record<string, string>;
  /**
   * Amazon Web Services Id of the owner of the S3 bucket that contains the workflow definition. You
   * need to specify this parameter if your account is not the bucket owner.
   */
  workflowBucketOwnerId?: string;
  containerRegistryMap?: ContainerRegistryMap;
  /** (Optional) URI of the S3 location for the registry mapping file. */
  containerRegistryMapUri?: string;
  /**
   * The markdown content for the workflow version's README file. This provides documentation and
   * usage information for users of this specific workflow version.
   */
  readmeMarkdown?: string;
  /**
   * The path to the workflow version parameter template JSON file within the repository. This file
   * defines the input parameters for runs that use this workflow version. If not specified, the
   * workflow version will be created without a parameter template.
   */
  parameterTemplatePath?: string;
  /**
   * The path to the workflow version README markdown file within the repository. This file provides
   * documentation and usage information for the workflow. If not specified, the README.md file from
   * the root directory of the repository will be used.
   */
  readmePath?: string;
  definitionRepository?: DefinitionRepository;
  /**
   * The S3 URI of the README file for the workflow version. This file provides documentation and
   * usage information for the workflow version. Requirements include: The S3 URI must begin with
   * s3://USER-OWNED-BUCKET/ The requester must have access to the S3 bucket and object. The max
   * README content length is 500 KiB.
   */
  readmeUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowVersionRequestSchema: Schema<WorkflowVersionRequest> = s.object<WorkflowVersionRequest>(
  {
    versionName: s.string(),
    definitionZip: s.optional(s.string()),
    definitionUri: s.optional(s.string()),
    accelerators: s.optional(s.string()),
    description: s.optional(s.string()),
    engine: s.optional(s.string()),
    main: s.optional(s.string()),
    parameterTemplate: s.optional(
      s.record(
        s.string(),
        s.lazy(() => workflowParameterSchema),
      ),
    ),
    requestId: s.string(),
    storageType: s.optional(s.string()),
    storageCapacity: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    workflowBucketOwnerId: s.optional(s.string()),
    containerRegistryMap: s.optional(s.lazy(() => containerRegistryMapSchema)),
    containerRegistryMapUri: s.optional(s.string()),
    readmeMarkdown: s.optional(s.string()),
    parameterTemplatePath: s.optional(s.string()),
    readmePath: s.optional(s.string()),
    definitionRepository: s.optional(s.lazy(() => definitionRepositorySchema)),
    readmeUri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
