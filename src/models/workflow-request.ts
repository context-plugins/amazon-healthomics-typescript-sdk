import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRegistryMapSchema, type ContainerRegistryMap } from "./container-registry-map.js";
import { definitionRepositorySchema, type DefinitionRepository } from "./definition-repository.js";
import { workflowParameterSchema, type WorkflowParameter } from "./workflow-parameter.js";

export type WorkflowRequest = {
  /**
   * Name (optional but highly recommended) for the workflow to locate relevant information in the
   * CloudWatch logs and Amazon Web Services HealthOmics console.
   */
  name?: string;
  /** A description for the workflow. */
  description?: string;
  /**
   * The workflow engine for the workflow. By default, Amazon Web Services HealthOmics detects the
   * engine automatically from your workflow definition. Provide a value if you have workflow
   * definition files from more than one engine in your zip file, or to use WDL lenient. WDL lenient
   * is designed to handle workflows migrated from Cromwell. It supports customer Cromwell
   * directives and some non-conformant logic. For details, see Implicit type conversion in WDL
   * lenient in the Amazon Web Services HealthOmics User Guide.
   */
  engine?: string;
  /**
   * A ZIP archive containing the main workflow definition file and dependencies that it imports for
   * the workflow. You can use a file with a ://fileb prefix instead of the Base64 string. For more
   * information, see Workflow definition requirements in the Amazon Web Services HealthOmics User
   * Guide.
   */
  definitionZip?: string;
  /**
   * The S3 URI of a definition for the workflow. The S3 bucket must be in the same region as the
   * workflow.
   */
  definitionUri?: string;
  /**
   * The path of the main definition file for the workflow. This parameter is not required if the
   * ZIP archive contains only one workflow definition file, or if the main definition file is named
   * “main”. An example path is: workflow-definition/main-file.wdl.
   */
  main?: string;
  /**
   * A parameter template for the workflow. If this field is blank, Amazon Web Services HealthOmics
   * will automatically parse the parameter template values from your workflow definition file. To
   * override these service generated default values, provide a parameter template. To view an
   * example of a parameter template, see Parameter template files in the Amazon Web Services
   * HealthOmics User Guide.
   */
  parameterTemplate?: Record<string, WorkflowParameter>;
  /**
   * The default static storage capacity (in gibibytes) for runs that use this workflow or workflow
   * version. The storageCapacity can be overwritten at run time. The storage capacity is not
   * required for runs with a DYNAMIC storage type.
   */
  storageCapacity?: number;
  /**
   * Tags for the workflow. You can define up to 50 tags for the workflow. For more information, see
   * Adding a tag in the Amazon Web Services HealthOmics User Guide.
   */
  tags?: Record<string, string>;
  /**
   * An idempotency token to ensure that duplicate workflows are not created when Amazon Web
   * Services HealthOmics submits retry requests.
   */
  requestId: string;
  /** The computational accelerator specified to run the workflow. */
  accelerators?: string;
  /**
   * The default storage type for runs that use this workflow. The storageType can be overridden at
   * run time. DYNAMIC storage dynamically scales the storage up or down, based on file system
   * utilization. STATIC storage allocates a fixed amount of storage. For more information about
   * dynamic and static storage types, see Run storage types in the Amazon Web Services HealthOmics
   * User Guide.
   */
  storageType?: string;
  containerRegistryMap?: ContainerRegistryMap;
  /** (Optional) URI of the S3 location for the registry mapping file. */
  containerRegistryMapUri?: string;
  /**
   * The markdown content for the workflow's README file. This provides documentation and usage
   * information for users of the workflow.
   */
  readmeMarkdown?: string;
  /**
   * The path to the workflow parameter template JSON file within the repository. This file defines
   * the input parameters for runs that use this workflow. If not specified, the workflow will be
   * created without a parameter template.
   */
  parameterTemplatePath?: string;
  /**
   * The path to the workflow README markdown file within the repository. This file provides
   * documentation and usage information for the workflow. If not specified, the README.md file from
   * the root directory of the repository will be used.
   */
  readmePath?: string;
  definitionRepository?: DefinitionRepository;
  /**
   * The Amazon Web Services account ID of the expected owner of the S3 bucket that contains the
   * workflow definition. If not specified, the service skips the validation.
   */
  workflowBucketOwnerId?: string;
  /**
   * The S3 URI of the README file for the workflow. This file provides documentation and usage
   * information for the workflow. Requirements include: The S3 URI must begin with
   * s3://USER-OWNED-BUCKET/ The requester must have access to the S3 bucket and object. The max
   * README content length is 500 KiB.
   */
  readmeUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowRequestSchema: Schema<WorkflowRequest> = s.object<WorkflowRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    engine: s.optional(s.string()),
    definitionZip: s.optional(s.string()),
    definitionUri: s.optional(s.string()),
    main: s.optional(s.string()),
    parameterTemplate: s.optional(
      s.record(
        s.string(),
        s.lazy(() => workflowParameterSchema),
      ),
    ),
    storageCapacity: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    requestId: s.string(),
    accelerators: s.optional(s.string()),
    storageType: s.optional(s.string()),
    containerRegistryMap: s.optional(s.lazy(() => containerRegistryMapSchema)),
    containerRegistryMapUri: s.optional(s.string()),
    readmeMarkdown: s.optional(s.string()),
    parameterTemplatePath: s.optional(s.string()),
    readmePath: s.optional(s.string()),
    definitionRepository: s.optional(s.lazy(() => definitionRepositorySchema)),
    workflowBucketOwnerId: s.optional(s.string()),
    readmeUri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
