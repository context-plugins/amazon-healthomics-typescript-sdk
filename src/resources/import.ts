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
import {
  getAnnotationImportResponseSchema,
  type GetAnnotationImportResponse,
} from "../models/get-annotation-import-response.js";
import {
  getVariantImportResponseSchema,
  type GetVariantImportResponse,
} from "../models/get-variant-import-response.js";
import {
  importAnnotationRequestSchema,
  type ImportAnnotationRequest,
} from "../models/import-annotation-request.js";
import {
  importAnnotationsRequestSchema,
  type ImportAnnotationsRequest,
} from "../models/import-annotations-request.js";
import { importVariantRequestSchema, type ImportVariantRequest } from "../models/import-variant-request.js";
import {
  importVariantsRequestSchema,
  type ImportVariantsRequest,
} from "../models/import-variants-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnnotationImportJobsResponseSchema,
  type ListAnnotationImportJobsResponse,
} from "../models/list-annotation-import-jobs-response.js";
import {
  listVariantImportJobsResponseSchema,
  type ListVariantImportJobsResponse,
} from "../models/list-variant-import-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startAnnotationImportResponseSchema,
  type StartAnnotationImportResponse,
} from "../models/start-annotation-import-response.js";
import {
  startVariantImportResponseSchema,
  type StartVariantImportResponse,
} from "../models/start-variant-import-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Import {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Annotation Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Cancels an annotation import job.
   *
   * @returns Success
   *
   * @throws {@link Import.CancelAnnotationImportJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelAnnotationImportJob(
    request: Import.CancelAnnotationImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Import.CancelAnnotationImportJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/import/annotation/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Import.CancelAnnotationImportJobError,
      },
      options,
    );
  }

  /**
   * Cancel Variant Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Cancels a variant import job.
   *
   * @returns Success
   *
   * @throws {@link Import.CancelVariantImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelVariantImportJob(
    request: Import.CancelVariantImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Import.CancelVariantImportJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/import/variant/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Import.CancelVariantImportJobError,
      },
      options,
    );
  }

  /**
   * Get Annotation Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Gets information about an annotation import job.
   *
   * @returns Success
   *
   * @throws {@link Import.GetAnnotationImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnnotationImportJob(
    request: Import.GetAnnotationImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnnotationImportResponse, Import.GetAnnotationImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/import/annotation/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnnotationImportResponseSchema },
        errorFactory: Import.GetAnnotationImportJobError,
      },
      options,
    );
  }

  /**
   * Get Variant Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Gets information about a variant import job.
   *
   * @returns Success
   *
   * @throws {@link Import.GetVariantImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVariantImportJob(
    request: Import.GetVariantImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetVariantImportResponse, Import.GetVariantImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/import/variant/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getVariantImportResponseSchema },
        errorFactory: Import.GetVariantImportJobError,
      },
      options,
    );
  }

  /**
   * List Annotation Import Jobs
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Retrieves a list of annotation import jobs.
   *
   * @returns Success
   *
   * @throws {@link Import.ListAnnotationImportJobsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnnotationImportJobs(
    request: Import.ListAnnotationImportJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAnnotationImportJobsResponse, Import.ListAnnotationImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/import/annotations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importAnnotationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAnnotationImportJobsResponseSchema },
        errorFactory: Import.ListAnnotationImportJobsError,
      },
      options,
    );
  }

  /**
   * List Variant Import Jobs
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Retrieves a list of variant import jobs.
   *
   * @returns Success
   *
   * @throws {@link Import.ListVariantImportJobsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVariantImportJobs(
    request: Import.ListVariantImportJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListVariantImportJobsResponse, Import.ListVariantImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/import/variants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importVariantsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listVariantImportJobsResponseSchema },
        errorFactory: Import.ListVariantImportJobsError,
      },
      options,
    );
  }

  /**
   * Start Annotation Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Starts an annotation import job.
   *
   * @returns Success
   *
   * @throws {@link Import.StartAnnotationImportJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAnnotationImportJob(
    request: Import.StartAnnotationImportJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartAnnotationImportResponse, Import.StartAnnotationImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/import/annotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importAnnotationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAnnotationImportResponseSchema },
        errorFactory: Import.StartAnnotationImportJobError,
      },
      options,
    );
  }

  /**
   * Start Variant Import Job
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Starts a variant import job.
   *
   * @returns Success
   *
   * @throws {@link Import.StartVariantImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startVariantImportJob(
    request: Import.StartVariantImportJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartVariantImportResponse, Import.StartVariantImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/import/variant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importVariantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startVariantImportResponseSchema },
        errorFactory: Import.StartVariantImportJobError,
      },
      options,
    );
  }
}

export namespace Import {
  export type CancelAnnotationImportJobRequest = {
    /** The job's ID. */
    jobId: string;
  };

  export class CancelAnnotationImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAnnotationImportJobError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CancelVariantImportJobRequest = {
    /** The job's ID. */
    jobId: string;
  };

  export class CancelVariantImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelVariantImportJobError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAnnotationImportJobRequest = {
    /** The job's ID. */
    jobId: string;
  };

  export class GetAnnotationImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnnotationImportJobError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetVariantImportJobRequest = {
    /** The job's ID. */
    jobId: string;
  };

  export class GetVariantImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVariantImportJobError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAnnotationImportJobsRequest = {
    /** The maximum number of jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specifies the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ImportAnnotationsRequest;
  };

  export class ListAnnotationImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnnotationImportJobsError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListVariantImportJobsRequest = {
    /** The maximum number of import jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ImportVariantsRequest;
  };

  export class ListVariantImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVariantImportJobsError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartAnnotationImportJobRequest = {
    body?: ImportAnnotationRequest;
  };

  export class StartAnnotationImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAnnotationImportJobError> = [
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

  export type StartVariantImportJobRequest = {
    body?: ImportVariantRequest;
  };

  export class StartVariantImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartVariantImportJobError> = [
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
