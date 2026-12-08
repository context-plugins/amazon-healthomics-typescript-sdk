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
  createSequenceStoreResponseSchema,
  type CreateSequenceStoreResponse,
} from "../models/create-sequence-store-response.js";
import {
  getSequenceStoreResponseSchema,
  type GetSequenceStoreResponse,
} from "../models/get-sequence-store-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSequenceStoresResponseSchema,
  type ListSequenceStoresResponse,
} from "../models/list-sequence-stores-response.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sequencestoreRequestUpdateSequenceStoreSchema,
  type SequencestoreRequestUpdateSequenceStore,
} from "../models/sequencestore-request-update-sequence-store.js";
import { sequencestoreRequestSchema, type SequencestoreRequest } from "../models/sequencestore-request.js";
import { sequencestoresRequestSchema, type SequencestoresRequest } from "../models/sequencestores-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateSequenceStoreResponseSchema,
  type UpdateSequenceStoreResponse,
} from "../models/update-sequence-store-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sequencestores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Sequence Store
   *
   * @remarks
   * Creates a sequence store and returns its metadata. Sequence stores are used to store sequence
   * data files called read sets that are saved in FASTQ, BAM, uBAM, or CRAM formats. For aligned
   * formats (BAM and CRAM), a sequence store can only use one reference genome. For unaligned
   * formats (FASTQ and uBAM), a reference genome is not required. You can create multiple sequence
   * stores per region per account. The following are optional parameters you can specify for your
   * sequence store: Use s3AccessConfig to configure your sequence store with S3 access logs
   * (recommended). Use sseConfig to define your own KMS key for encryption. Use eTagAlgorithmFamily
   * to define which algorithm to use for the HealthOmics eTag on objects. Use fallbackLocation to
   * define a backup location for storing files that have failed a direct upload. Use
   * propagatedSetLevelTags to configure tags that propagate to all objects in your store. For more
   * information, see Creating a HealthOmics sequence store in the Amazon Web Services HealthOmics
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestores.CreateSequenceStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSequenceStore2(
    request: Sequencestores.CreateSequenceStore2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSequenceStoreResponse, Sequencestores.CreateSequenceStore2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSequenceStoreResponseSchema },
        errorFactory: Sequencestores.CreateSequenceStore2Error,
      },
      options,
    );
  }

  /**
   * Delete Sequence Store
   *
   * @remarks
   * Deletes a sequence store and returns a response with no body if the operation is successful.
   * You can only delete a sequence store when it does not contain any read sets. Use the
   * BatchDeleteReadSet API operation to ensure that all read sets in the sequence store are
   * deleted. When a sequence store is deleted, all tags associated with the store are also deleted.
   * For more information, see Deleting HealthOmics reference and sequence stores in the Amazon Web
   * Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestores.DeleteSequenceStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSequenceStore2(
    request: Sequencestores.DeleteSequenceStore2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sequencestores.DeleteSequenceStore2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sequencestore/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Sequencestores.DeleteSequenceStore2Error,
      },
      options,
    );
  }

  /**
   * Get Sequence Store
   *
   * @remarks
   * Retrieves metadata for a sequence store using its ID and returns it in JSON format.
   *
   * @returns Success
   *
   * @throws {@link Sequencestores.GetSequenceStore2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSequenceStore2(
    request: Sequencestores.GetSequenceStore2Request,
    options?: RequestOptions,
  ): ApiPromise<GetSequenceStoreResponse, Sequencestores.GetSequenceStore2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSequenceStoreResponseSchema },
        errorFactory: Sequencestores.GetSequenceStore2Error,
      },
      options,
    );
  }

  /**
   * List Sequence Stores
   *
   * @remarks
   * Retrieves a list of sequence stores and returns each sequence store's metadata. For more
   * information, see Creating a HealthOmics sequence store in the Amazon Web Services HealthOmics
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestores.ListSequenceStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSequenceStores(
    request: Sequencestores.ListSequenceStoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSequenceStoresResponse, Sequencestores.ListSequenceStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestores"),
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
          schema: s.optional(s.lazy(() => sequencestoresRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSequenceStoresResponseSchema },
        errorFactory: Sequencestores.ListSequenceStoresError,
      },
      options,
    );
  }

  /**
   * Update Sequence Store
   *
   * @remarks
   * Update one or more parameters for the sequence store.
   *
   * @returns Success
   *
   * @throws {@link Sequencestores.UpdateSequenceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSequenceStore(
    request: Sequencestores.UpdateSequenceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSequenceStoreResponse, Sequencestores.UpdateSequenceStoreError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/sequencestore/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreRequestUpdateSequenceStoreSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSequenceStoreResponseSchema },
        errorFactory: Sequencestores.UpdateSequenceStoreError,
      },
      options,
    );
  }
}

export namespace Sequencestores {
  export type CreateSequenceStore2Request = {
    body?: SequencestoreRequest;
  };

  export class CreateSequenceStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSequenceStore2Error> = [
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

  export type DeleteSequenceStore2Request = {
    /** The sequence store's ID. */
    id: string;
  };

  export class DeleteSequenceStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSequenceStore2Error> = [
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

  export type GetSequenceStore2Request = {
    /** The store's ID. */
    id: string;
  };

  export class GetSequenceStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSequenceStore2Error> = [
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

  export type ListSequenceStoresRequest = {
    /** The maximum number of stores to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: SequencestoresRequest;
  };

  export class ListSequenceStoresError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSequenceStoresError> = [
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

  export type UpdateSequenceStoreRequest = {
    /** The ID of the sequence store. */
    id: string;
    body?: SequencestoreRequestUpdateSequenceStore;
  };

  export class UpdateSequenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSequenceStoreError> = [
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
}
