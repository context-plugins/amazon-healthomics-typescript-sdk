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
import { getBatchResponseSchema, type GetBatchResponse } from "../models/get-batch-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listBatchResponseSchema, type ListBatchResponse } from "../models/list-batch-response.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  runBatchCancelRequestSchema,
  type RunBatchCancelRequest,
} from "../models/run-batch-cancel-request.js";
import {
  runBatchDeleteRequestSchema,
  type RunBatchDeleteRequest,
} from "../models/run-batch-delete-request.js";
import { runBatchRequestSchema, type RunBatchRequest } from "../models/run-batch-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startRunBatchResponseSchema,
  type StartRunBatchResponse,
} from "../models/start-run-batch-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Runbatch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Run Batch
   *
   * @remarks
   * Cancels all runs within a specified batch. This operation prevents not-yet-submitted runs from
   * starting and submits CancelRun requests for runs that have already started. Cancel is only
   * allowed on batches in PENDING, SUBMITTING, or INPROGRESS state. Cancel operations are
   * non-atomic and may be partially successful. Use GetBatch to review
   * successfulCancelSubmissionCount and failedCancelSubmissionCount in the submissionSummary. Only
   * one cancel or delete operation per batch is allowed at a time.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.CancelRunBatchError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelRunBatch(
    request: Runbatch.CancelRunBatchRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Runbatch.CancelRunBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runBatch/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runBatchCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Runbatch.CancelRunBatchError,
      },
      options,
    );
  }

  /**
   * Delete Batch
   *
   * @remarks
   * Deletes a run batch resource and its associated metadata. This operation does not delete the
   * individual workflow runs. To delete the runs, call DeleteRunBatch before calling DeleteBatch.
   * DeleteBatch requires the batch to be in a terminal state: PROCESSED, FAILED, CANCELLED,
   * RUNS_DELETE_FAILED, or RUNS_DELETED. After DeleteBatch completes, the batch metadata is no
   * longer accessible. You cannot call GetBatch, ListRunsInBatch, DeleteRunBatch, or CancelRunBatch
   * on a deleted batch.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.DeleteBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBatch(
    request: Runbatch.DeleteBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Runbatch.DeleteBatchError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/runBatch/{batchId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchId", value: request.batchId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Runbatch.DeleteBatchError,
      },
      options,
    );
  }

  /**
   * Delete Run Batch
   *
   * @remarks
   * Deletes the individual workflow runs within a batch. This operation is separate from
   * DeleteBatch, which removes the batch metadata. Delete is only allowed on batches in PROCESSED
   * or CANCELLED state. Delete operations are non-atomic and may be partially successful. Use
   * GetBatch to review successfulDeleteSubmissionCount and failedDeleteSubmissionCount in the
   * submissionSummary. Only one cancel or delete operation per batch is allowed at a time.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.DeleteRunBatchError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRunBatch(
    request: Runbatch.DeleteRunBatchRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Runbatch.DeleteRunBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runBatch/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Runbatch.DeleteRunBatchError,
      },
      options,
    );
  }

  /**
   * Get Batch
   *
   * @remarks
   * Retrieves details and current status for a specific run batch, including submission progress
   * and run execution counts.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.GetBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBatch(
    request: Runbatch.GetBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBatchResponse, Runbatch.GetBatchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/runBatch/{batchId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchId", value: request.batchId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBatchResponseSchema },
        errorFactory: Runbatch.GetBatchError,
      },
      options,
    );
  }

  /**
   * List Batch
   *
   * @remarks
   * Returns a list of run batches in your account, with optional filtering by status, name, or run
   * group. Results are paginated. Only one filter per call is supported.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.ListBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBatch(
    request: Runbatch.ListBatchRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBatchResponse, Runbatch.ListBatchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/runBatch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxItems", value: request.maxItems, schema: s.optional(s.int()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "runGroupId", value: request.runGroupId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBatchResponseSchema },
        errorFactory: Runbatch.ListBatchError,
      },
      options,
    );
  }

  /**
   * Start Run Batch
   *
   * @remarks
   * Starts a batch of workflow runs. You can group up to 100,000 runs into a single batch that
   * share a common configuration defined in defaultRunSetting. Per-run overrides can be provided
   * either inline via inlineSettings (up to 100 runs) or via a JSON file stored in Amazon S3 via
   * s3UriSettings (up to 100,000 runs). StartRunBatch validates common fields synchronously and
   * returns immediately with a batch ID and status CREATING. The batch transitions to PENDING once
   * initial setup completes. Runs are then submitted gradually and asynchronously at a rate
   * governed by your StartRun throughput quota.
   *
   * @returns Success
   *
   * @throws {@link Runbatch.StartRunBatchError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startRunBatch(
    request: Runbatch.StartRunBatchRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartRunBatchResponse, Runbatch.StartRunBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runBatch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => runBatchRequestSchema)) },
      },
      {
        success: { kind: "json", schema: startRunBatchResponseSchema },
        errorFactory: Runbatch.StartRunBatchError,
      },
      options,
    );
  }
}

export namespace Runbatch {
  export type CancelRunBatchRequest = {
    body?: RunBatchCancelRequest;
  };

  export class CancelRunBatchError extends ApiError {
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

    static readonly errors: ErrorDecoders<CancelRunBatchError> = [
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

  export type DeleteBatchRequest = {
    /** The identifier portion of the run batch ARN. */
    batchId: string;
  };

  export class DeleteBatchError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteBatchError> = [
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

  export type DeleteRunBatchRequest = {
    body?: RunBatchDeleteRequest;
  };

  export class DeleteRunBatchError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteRunBatchError> = [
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

  export type GetBatchRequest = {
    /** The identifier portion of the run batch ARN. */
    batchId: string;
  };

  export class GetBatchError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListBatchRequest = {
    /** The maximum number of batches to return. If not specified, defaults to 100. */
    maxItems?: number;
    /** A pagination token returned from a prior ListBatch call. */
    startingToken?: string;
    /** Filter batches by status. */
    status?: string;
    /** Filter batches by name. */
    name?: string;
    /** Filter batches by run group ID. */
    runGroupId?: string;
  };

  export class ListBatchError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBatchError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartRunBatchRequest = {
    body?: RunBatchRequest;
  };

  export class StartRunBatchError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartRunBatchError> = [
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
