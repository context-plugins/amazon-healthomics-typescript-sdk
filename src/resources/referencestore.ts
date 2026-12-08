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
  createReferenceStoreResponseSchema,
  type CreateReferenceStoreResponse,
} from "../models/create-reference-store-response.js";
import {
  getReferenceImportJobResponseSchema,
  type GetReferenceImportJobResponse,
} from "../models/get-reference-import-job-response.js";
import {
  getReferenceMetadataResponseSchema,
  type GetReferenceMetadataResponse,
} from "../models/get-reference-metadata-response.js";
import { getReferenceResponseSchema, type GetReferenceResponse } from "../models/get-reference-response.js";
import {
  getReferenceStoreResponseSchema,
  type GetReferenceStoreResponse,
} from "../models/get-reference-store-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listReferenceImportJobsResponseSchema,
  type ListReferenceImportJobsResponse,
} from "../models/list-reference-import-jobs-response.js";
import {
  listReferenceStoresResponseSchema,
  type ListReferenceStoresResponse,
} from "../models/list-reference-stores-response.js";
import {
  listReferencesResponseSchema,
  type ListReferencesResponse,
} from "../models/list-references-response.js";
import {
  rangeNotSatisfiableExceptionSchema,
  type RangeNotSatisfiableException,
} from "../models/range-not-satisfiable-exception.js";
import {
  referencestoreImportjobRequestSchema,
  type ReferencestoreImportjobRequest,
} from "../models/referencestore-importjob-request.js";
import {
  referencestoreImportjobsRequestSchema,
  type ReferencestoreImportjobsRequest,
} from "../models/referencestore-importjobs-request.js";
import {
  referencestoreReferencesRequestSchema,
  type ReferencestoreReferencesRequest,
} from "../models/referencestore-references-request.js";
import { referencestoreRequestSchema, type ReferencestoreRequest } from "../models/referencestore-request.js";
import {
  referencestoresRequestSchema,
  type ReferencestoresRequest,
} from "../models/referencestores-request.js";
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
import {
  startReferenceImportJobResponseSchema,
  type StartReferenceImportJobResponse,
} from "../models/start-reference-import-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Referencestore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Reference Store
   *
   * @remarks
   * Creates a reference store and returns metadata in JSON format. Reference stores are used to
   * store reference genomes in FASTA format. A reference store is created when the first reference
   * genome is imported. To import additional reference genomes from an Amazon S3 bucket, use the
   * StartReferenceImportJob API operation. For more information, see Creating a HealthOmics
   * reference store in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.CreateReferenceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createReferenceStore(
    request: Referencestore.CreateReferenceStoreRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateReferenceStoreResponse, Referencestore.CreateReferenceStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/referencestore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => referencestoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createReferenceStoreResponseSchema },
        errorFactory: Referencestore.CreateReferenceStoreError,
      },
      options,
    );
  }

  /**
   * Delete Reference
   *
   * @remarks
   * Deletes a reference genome and returns a response with no body if the operation is successful.
   * The read set associated with the reference genome must first be deleted before deleting the
   * reference genome. After the reference genome is deleted, you can delete the reference store
   * using the DeleteReferenceStore API operation. For more information, see Deleting HealthOmics
   * reference and sequence stores in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.DeleteReferenceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteReference(
    request: Referencestore.DeleteReferenceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Referencestore.DeleteReferenceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/reference/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Referencestore.DeleteReferenceError,
      },
      options,
    );
  }

  /**
   * Delete Reference Store
   *
   * @remarks
   * Deletes a reference store and returns a response with no body if the operation is successful.
   * You can only delete a reference store when it does not contain any reference genomes. To empty
   * a reference store, use DeleteReference. For more information about your workflow status, see
   * Deleting HealthOmics reference and sequence stores in the Amazon Web Services HealthOmics User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.DeleteReferenceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteReferenceStore(
    request: Referencestore.DeleteReferenceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Referencestore.DeleteReferenceStoreError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/referencestore/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Referencestore.DeleteReferenceStoreError,
      },
      options,
    );
  }

  /**
   * Get Reference
   *
   * @remarks
   * Downloads parts of data from a reference genome and returns the reference file in the same
   * format that it was uploaded. For more information, see Creating a HealthOmics reference store
   * in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.GetReferenceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReference(
    request: Referencestore.GetReferenceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReferenceResponse, Referencestore.GetReferenceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/reference/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() },
        ],
        query: [
          { name: "partNumber", value: request.partNumber, schema: s.int() },
          { name: "file", value: request.file, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Range", value: request.range, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReferenceResponseSchema },
        errorFactory: Referencestore.GetReferenceError,
      },
      options,
    );
  }

  /**
   * Get Reference Import Job
   *
   * @remarks
   * Monitors the status of a reference import job. This operation can be called after calling the
   * StartReferenceImportJob operation.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.GetReferenceImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReferenceImportJob(
    request: Referencestore.GetReferenceImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReferenceImportJobResponse, Referencestore.GetReferenceImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/importjob/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReferenceImportJobResponseSchema },
        errorFactory: Referencestore.GetReferenceImportJobError,
      },
      options,
    );
  }

  /**
   * Get Reference Metadata
   *
   * @remarks
   * Retrieves metadata for a reference genome. This operation returns the number of parts, part
   * size, and MD5 of an entire file. This operation does not return tags. To retrieve the list of
   * tags for a read set, use the ListTagsForResource API operation.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.GetReferenceMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReferenceMetadata(
    request: Referencestore.GetReferenceMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReferenceMetadataResponse, Referencestore.GetReferenceMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/reference/{id}/metadata"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReferenceMetadataResponseSchema },
        errorFactory: Referencestore.GetReferenceMetadataError,
      },
      options,
    );
  }

  /**
   * Get Reference Store
   *
   * @remarks
   * Gets information about a reference store.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.GetReferenceStoreError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReferenceStore(
    request: Referencestore.GetReferenceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReferenceStoreResponse, Referencestore.GetReferenceStoreError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/referencestore/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReferenceStoreResponseSchema },
        errorFactory: Referencestore.GetReferenceStoreError,
      },
      options,
    );
  }

  /**
   * List Reference Import Jobs
   *
   * @remarks
   * Retrieves the metadata of one or more reference import jobs for a reference store.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.ListReferenceImportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReferenceImportJobs(
    request: Referencestore.ListReferenceImportJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReferenceImportJobsResponse, Referencestore.ListReferenceImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/importjobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => referencestoreImportjobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReferenceImportJobsResponseSchema },
        errorFactory: Referencestore.ListReferenceImportJobsError,
      },
      options,
    );
  }

  /**
   * List Reference Stores
   *
   * @remarks
   * Retrieves a list of reference stores linked to your account and returns their metadata in JSON
   * format. For more information, see Creating a reference store in the Amazon Web Services
   * HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.ListReferenceStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReferenceStores(
    request: Referencestore.ListReferenceStoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListReferenceStoresResponse, Referencestore.ListReferenceStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/referencestores"),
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
          schema: s.optional(s.lazy(() => referencestoresRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReferenceStoresResponseSchema },
        errorFactory: Referencestore.ListReferenceStoresError,
      },
      options,
    );
  }

  /**
   * List References
   *
   * @remarks
   * Retrieves the metadata of one or more reference genomes in a reference store. For more
   * information, see Creating a reference store in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.ListReferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReferences(
    request: Referencestore.ListReferencesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReferencesResponse, Referencestore.ListReferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/references"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => referencestoreReferencesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReferencesResponseSchema },
        errorFactory: Referencestore.ListReferencesError,
      },
      options,
    );
  }

  /**
   * Start Reference Import Job
   *
   * @remarks
   * Imports a reference genome from Amazon S3 into a specified reference store. You can have
   * multiple reference genomes in a reference store. You can only import reference genomes one at a
   * time into each reference store. Monitor the status of your reference import job by using the
   * GetReferenceImportJob API operation.
   *
   * @returns Success
   *
   * @throws {@link Referencestore.StartReferenceImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startReferenceImportJob(
    request: Referencestore.StartReferenceImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartReferenceImportJobResponse, Referencestore.StartReferenceImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/referencestore/{referenceStoreId}/importjob"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "referenceStoreId", value: request.referenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => referencestoreImportjobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startReferenceImportJobResponseSchema },
        errorFactory: Referencestore.StartReferenceImportJobError,
      },
      options,
    );
  }
}

export namespace Referencestore {
  export type CreateReferenceStoreRequest = {
    body?: ReferencestoreRequest;
  };

  export class CreateReferenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateReferenceStoreError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteReferenceRequest = {
    /** The reference's ID. */
    id: string;
    /** The reference's store ID. */
    referenceStoreId: string;
  };

  export class DeleteReferenceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReferenceError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteReferenceStoreRequest = {
    /** The store's ID. */
    id: string;
  };

  export class DeleteReferenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReferenceStoreError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetReferenceRequest = {
    /** The reference's ID. */
    id: string;
    /** The reference's store ID. */
    referenceStoreId: string;
    /** The part number to retrieve. */
    partNumber: number;
    /** The file to retrieve. */
    file?: string;
    /** The range to retrieve. */
    range?: string;
  };

  export class GetReferenceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"rangeNotSatisfiableException", RangeNotSatisfiableException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReferenceError> = [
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
        on: 416,
        kind: "rangeNotSatisfiableException",
        decode: { kind: "json", schema: rangeNotSatisfiableExceptionSchema },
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

  export type GetReferenceImportJobRequest = {
    /** The job's ID. */
    id: string;
    /** The job's reference store ID. */
    referenceStoreId: string;
  };

  export class GetReferenceImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReferenceImportJobError> = [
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

  export type GetReferenceMetadataRequest = {
    /** The reference's ID. */
    id: string;
    /** The reference's reference store ID. */
    referenceStoreId: string;
  };

  export class GetReferenceMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReferenceMetadataError> = [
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

  export type GetReferenceStoreRequest = {
    /** The store's ID. */
    id: string;
  };

  export class GetReferenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReferenceStoreError> = [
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

  export type ListReferenceImportJobsRequest = {
    /** The job's reference store ID. */
    referenceStoreId: string;
    /** The maximum number of jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ReferencestoreImportjobsRequest;
  };

  export class ListReferenceImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReferenceImportJobsError> = [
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

  export type ListReferenceStoresRequest = {
    /** The maximum number of stores to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ReferencestoresRequest;
  };

  export class ListReferenceStoresError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReferenceStoresError> = [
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

  export type ListReferencesRequest = {
    /** The references' reference store ID. */
    referenceStoreId: string;
    /** The maximum number of references to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ReferencestoreReferencesRequest;
  };

  export class ListReferencesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReferencesError> = [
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

  export type StartReferenceImportJobRequest = {
    /** The job's reference store ID. */
    referenceStoreId: string;
    body?: ReferencestoreImportjobRequest;
  };

  export class StartReferenceImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartReferenceImportJobError> = [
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
