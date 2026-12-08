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
import { getRunResponseSchema, type GetRunResponse } from "../models/get-run-response.js";
import { getRunTaskResponseSchema, type GetRunTaskResponse } from "../models/get-run-task-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listRunTasksResponseSchema, type ListRunTasksResponse } from "../models/list-run-tasks-response.js";
import {
  listRunsInBatchResponseSchema,
  type ListRunsInBatchResponse,
} from "../models/list-runs-in-batch-response.js";
import { listRunsResponseSchema, type ListRunsResponse } from "../models/list-runs-response.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { runRequestSchema, type RunRequest } from "../models/run-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startRunResponseSchema, type StartRunResponse } from "../models/start-run-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Run {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Run
   *
   * @remarks
   * Cancels a run using its ID and returns a response with no body if the operation is successful.
   * To confirm that the run has been cancelled, use the ListRuns API operation to check that it is
   * no longer listed.
   *
   * @returns Success
   *
   * @throws {@link Run.CancelRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelRun(request: Run.CancelRunRequest, options?: RequestOptions): ApiPromise<string, Run.CancelRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/run/{id}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Run.CancelRunError,
      },
      options,
    );
  }

  /**
   * Delete Run
   *
   * @remarks
   * Deletes a run and returns a response with no body if the operation is successful. You can only
   * delete a run that has reached a COMPLETED, FAILED, or CANCELLED stage. A completed run has
   * delivered an output, or was cancelled and resulted in no output. When you delete a run, only
   * the metadata associated with the run is deleted. The run outputs remain in Amazon S3 and logs
   * remain in CloudWatch. To verify that the workflow is deleted: Use ListRuns to confirm the
   * workflow no longer appears in the list. Use GetRun to verify the workflow cannot be found.
   *
   * @returns Success
   *
   * @throws {@link Run.DeleteRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRun(request: Run.DeleteRunRequest, options?: RequestOptions): ApiPromise<string, Run.DeleteRunError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/run/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Run.DeleteRunError,
      },
      options,
    );
  }

  /**
   * Get Run
   *
   * @remarks
   * Gets detailed information about a specific run using its ID. Amazon Web Services HealthOmics
   * stores a configurable number of runs, as determined by service limits, that are available to
   * the console and API. If GetRun does not return the requested run, you can find all run logs in
   * the CloudWatch logs. For more information about viewing the run logs, see CloudWatch logs in
   * the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Run.GetRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRun(request: Run.GetRunRequest, options?: RequestOptions): ApiPromise<GetRunResponse, Run.GetRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/run/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "export", value: request.export, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRunResponseSchema },
        errorFactory: Run.GetRunError,
      },
      options,
    );
  }

  /**
   * Get Run Task
   *
   * @remarks
   * Gets detailed information about a run task using its ID.
   *
   * @returns Success
   *
   * @throws {@link Run.GetRunTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRunTask(
    request: Run.GetRunTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRunTaskResponse, Run.GetRunTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/run/{id}/task/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "taskId", value: request.taskId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRunTaskResponseSchema },
        errorFactory: Run.GetRunTaskError,
      },
      options,
    );
  }

  /**
   * List Run Tasks
   *
   * @remarks
   * Returns a list of tasks and status information within their specified run. Use this operation
   * to monitor runs and to identify which specific tasks have failed.
   *
   * @returns Success
   *
   * @throws {@link Run.ListRunTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRunTasks(
    request: Run.ListRunTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRunTasksResponse, Run.ListRunTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/run/{id}/task"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRunTasksResponseSchema },
        errorFactory: Run.ListRunTasksError,
      },
      options,
    );
  }

  /**
   * List Runs
   *
   * @remarks
   * Retrieves a list of runs and returns each run's metadata and status. Amazon Web Services
   * HealthOmics stores a configurable number of runs, as determined by service limits, that are
   * available to the console and API. If the ListRuns response doesn't include specific runs that
   * you expected, you can find all run logs in the CloudWatch logs. For more information about
   * viewing the run logs, see CloudWatch logs in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Run.ListRunsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRuns(
    request: Run.ListRunsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRunsResponse, Run.ListRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/run"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "runGroupId", value: request.runGroupId, schema: s.optional(s.string()) },
          { name: "batchId", value: request.batchId, schema: s.optional(s.string()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRunsResponseSchema },
        errorFactory: Run.ListRunsError,
      },
      options,
    );
  }

  /**
   * List Runs In Batch
   *
   * @remarks
   * Returns a paginated list of individual workflow runs within a specific batch. Use this
   * operation to map each runSettingId to its HealthOmics-generated runId, and to check the
   * submission status of each run. Only one filter per call is supported.
   *
   * @returns Success
   *
   * @throws {@link Run.ListRunsInBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRunsInBatch(
    request: Run.ListRunsInBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRunsInBatchResponse, Run.ListRunsInBatchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/runBatch/{batchId}/run"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchId", value: request.batchId, schema: s.string() }],
        query: [
          { name: "maxItems", value: request.maxItems, schema: s.optional(s.int()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "submissionStatus", value: request.submissionStatus, schema: s.optional(s.string()) },
          { name: "runSettingId", value: request.runSettingId, schema: s.optional(s.string()) },
          { name: "runId", value: request.runId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRunsInBatchResponseSchema },
        errorFactory: Run.ListRunsInBatchError,
      },
      options,
    );
  }

  /**
   * Start Run
   *
   * @remarks
   * Starts a new run and returns details about the run, or duplicates an existing run. A run is a
   * single invocation of a workflow. If you provide request IDs, Amazon Web Services HealthOmics
   * identifies duplicate requests and starts the run only once. Monitor the progress of the run by
   * calling the GetRun API operation. To start a new run, the following inputs are required: A
   * service role ARN (roleArn). The run's workflow ID (workflowId, not the uuid or runId). An
   * Amazon S3 location (outputUri) where the run outputs will be saved. All required workflow
   * parameters (parameter), which can include optional parameters from the parameter template. The
   * run cannot include any parameters that are not defined in the parameter template. To see all
   * possible parameters, use the GetRun API operation. For runs with a STATIC (default) storage
   * type, specify the required storage capacity (in gibibytes). A storage capacity value is not
   * required for runs that use DYNAMIC storage. StartRun can also duplicate an existing run using
   * the run's default values. You can modify these default values and/or add other optional inputs.
   * To duplicate a run, the following inputs are required: A service role ARN (roleArn).
   *
   * @returns Success
   *
   * @throws {@link Run.StartRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startRun(
    request: Run.StartRunRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartRunResponse, Run.StartRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/run"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => runRequestSchema)) },
      },
      {
        success: { kind: "json", schema: startRunResponseSchema },
        errorFactory: Run.StartRunError,
      },
      options,
    );
  }
}

export namespace Run {
  export type CancelRunRequest = {
    /** The run's ID. */
    id: string;
  };

  export class CancelRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<CancelRunError> = [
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

  export type DeleteRunRequest = {
    /** The run's ID. */
    id: string;
  };

  export class DeleteRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteRunError> = [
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

  export type GetRunRequest = {
    /** The run's ID. */
    id: string;
    /** The run's export format. */
    export?: string[];
  };

  export class GetRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetRunError> = [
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

  export type GetRunTaskRequest = {
    /** The workflow run ID. */
    id: string;
    /** The task's ID. */
    taskId: string;
  };

  export class GetRunTaskError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetRunTaskError> = [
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

  export type ListRunTasksRequest = {
    /** The run's ID. */
    id: string;
    /** Filter the list by status. */
    status?: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    startingToken?: string;
    /** The maximum number of run tasks to return in one page of results. */
    maxResults?: number;
  };

  export class ListRunTasksError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListRunTasksError> = [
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

  export type ListRunsRequest = {
    /** Filter the list by run name. */
    name?: string;
    /** Filter the list by run group ID. */
    runGroupId?: string;
    /** Filter by batch ID. */
    batchId?: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    startingToken?: string;
    /** The maximum number of runs to return in one page of results. */
    maxResults?: number;
    /** The status of a run. */
    status?: string;
  };

  export class ListRunsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListRunsError> = [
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

  export type ListRunsInBatchRequest = {
    /** The identifier portion of the run batch ARN. */
    batchId: string;
    /** The maximum number of runs to return. */
    maxItems?: number;
    /** A pagination token returned from a prior ListRunsInBatch call. */
    startingToken?: string;
    /** Filter runs by submission status. */
    submissionStatus?: string;
    /** Filter runs by the customer-provided run setting ID. */
    runSettingId?: string;
    /** Filter runs by the HealthOmics-generated run ID. */
    runId?: string;
  };

  export class ListRunsInBatchError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListRunsInBatchError> = [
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

  export type StartRunRequest = {
    body?: RunRequest;
  };

  export class StartRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartRunError> = [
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
