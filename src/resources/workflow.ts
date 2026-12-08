import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createWorkflowResponseSchema,
  type CreateWorkflowResponse,
} from "../models/create-workflow-response.js";
import { getWorkflowResponseSchema, type GetWorkflowResponse } from "../models/get-workflow-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listWorkflowsResponseSchema,
  type ListWorkflowsResponse,
} from "../models/list-workflows-response.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workflowRequestUpdateWorkflowSchema,
  type WorkflowRequestUpdateWorkflow,
} from "../models/workflow-request-update-workflow.js";
import { workflowRequestSchema, type WorkflowRequest } from "../models/workflow-request.js";
import type { Servers } from "../servers.js";

export class Workflow {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Workflow
   *
   * @remarks
   * Creates a private workflow. Before you create a private workflow, you must create and configure
   * these required resources: Workflow definition file: A workflow definition file written in WDL,
   * Nextflow, or CWL. The workflow definition specifies the inputs and outputs for runs that use
   * the workflow. It also includes specifications for the runs and run tasks for your workflow,
   * including compute and memory requirements. The workflow definition file must be in .zip format.
   * For more information, see Workflow definition files in Amazon Web Services HealthOmics. You can
   * use Amazon Q CLI to build and validate your workflow definition files in WDL, Nextflow, and
   * CWL. For more information, see Example prompts for Amazon Q CLI and the Amazon Web Services
   * HealthOmics Agentic generative AI tutorial on GitHub. (Optional) Parameter template file: A
   * parameter template file written in JSON. Create the file to define the run parameters, or
   * Amazon Web Services HealthOmics generates the parameter template for you. For more information,
   * see Parameter template files for HealthOmics workflows. ECR container images: Create container
   * images for the workflow in a private ECR repository, or synchronize images
   *
   * @returns Success
   *
   * @throws {@link Workflow.CreateWorkflowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkflow(
    request: Workflow.CreateWorkflowRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWorkflowResponse, Workflow.CreateWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workflow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => workflowRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createWorkflowResponseSchema },
        errorFactory: Workflow.CreateWorkflowError,
      },
      options,
    );
  }

  /**
   * Delete Workflow
   *
   * @remarks
   * Deletes a workflow by specifying its ID. This operation returns a response with no body if the
   * deletion is successful. To verify that the workflow is deleted: Use ListWorkflows to confirm
   * the workflow no longer appears in the list. Use GetWorkflow to verify the workflow cannot be
   * found.
   *
   * @returns Success
   *
   * @throws {@link Workflow.DeleteWorkflowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkflow(
    request: Workflow.DeleteWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Workflow.DeleteWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workflow/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Workflow.DeleteWorkflowError,
      },
      options,
    );
  }

  /**
   * Get Workflow
   *
   * @remarks
   * Gets all information about a workflow using its ID. If a workflow is shared with you, you
   * cannot export the workflow. For more information about your workflow status, see Verify the
   * workflow status in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Workflow.GetWorkflowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflow(
    request: Workflow.GetWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowResponse, Workflow.GetWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workflow/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "export", value: request.export, schema: s.optional(s.array(s.string())) },
          { name: "workflowOwnerId", value: request.workflowOwnerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowResponseSchema },
        errorFactory: Workflow.GetWorkflowError,
      },
      options,
    );
  }

  /**
   * List Workflows
   *
   * @remarks
   * Retrieves a list of existing workflows. You can filter for specific workflows by their name and
   * type. Using the type parameter, specify PRIVATE to retrieve a list of private workflows or
   * specify READY2RUN for a list of all Ready2Run workflows. If you do not specify the type of
   * workflow, this operation returns a list of existing workflows.
   *
   * @returns Success
   *
   * @throws {@link Workflow.ListWorkflowsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflows(
    request: Workflow.ListWorkflowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowsResponse, Workflow.ListWorkflowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workflow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkflowsResponseSchema },
        errorFactory: Workflow.ListWorkflowsError,
      },
      options,
    );
  }

  /**
   * Update Workflow
   *
   * @remarks
   * Updates information about a workflow. You can update the following workflow information: Name
   * Description Default storage type Default storage capacity (with workflow ID) This operation
   * returns a response with no body if the operation is successful. You can check the workflow
   * updates by calling the GetWorkflow API operation. For more information, see Update a private
   * workflow in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Workflow.UpdateWorkflowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkflow(
    request: Workflow.UpdateWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Workflow.UpdateWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workflow/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workflowRequestUpdateWorkflowSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Workflow.UpdateWorkflowError,
      },
      options,
    );
  }
}

export namespace Workflow {
  export type CreateWorkflowRequest = {
    body?: WorkflowRequest;
  };

  export class CreateWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkflowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 408,
        kind: "requestTimeoutException",
        decode: { kind: "json", schema: requestTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteWorkflowRequest = {
    /** The workflow's ID. */
    id: string;
  };

  export class DeleteWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkflowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 408,
        kind: "requestTimeoutException",
        decode: { kind: "json", schema: requestTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetWorkflowRequest = {
    /** The workflow's ID. */
    id: string;
    /** The workflow's type. */
    type?: string;
    /** The export format for the workflow. */
    export?: string[];
    /** The ID of the workflow owner. */
    workflowOwnerId?: string;
  };

  export class GetWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 408,
        kind: "requestTimeoutException",
        decode: { kind: "json", schema: requestTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListWorkflowsRequest = {
    /** Filter the list by workflow type. */
    type?: string;
    /** Filter the list by workflow name. */
    name?: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    startingToken?: string;
    /** The maximum number of workflows to return in one page of results. */
    maxResults?: number;
  };

  export class ListWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 408,
        kind: "requestTimeoutException",
        decode: { kind: "json", schema: requestTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateWorkflowRequest = {
    /** The workflow's ID. */
    id: string;
    body?: WorkflowRequestUpdateWorkflow;
  };

  export class UpdateWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkflowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 408,
        kind: "requestTimeoutException",
        decode: { kind: "json", schema: requestTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
