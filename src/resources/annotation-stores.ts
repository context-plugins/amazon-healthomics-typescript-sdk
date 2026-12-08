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
  annotationStoreRequestUpdateAnnotationStoreSchema,
  type AnnotationStoreRequestUpdateAnnotationStore,
} from "../models/annotation-store-request-update-annotation-store.js";
import {
  annotationStoreRequestSchema,
  type AnnotationStoreRequest,
} from "../models/annotation-store-request.js";
import {
  annotationStoresRequestSchema,
  type AnnotationStoresRequest,
} from "../models/annotation-stores-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAnnotationStoreResponseSchema,
  type CreateAnnotationStoreResponse,
} from "../models/create-annotation-store-response.js";
import {
  deleteAnnotationStoreResponseSchema,
  type DeleteAnnotationStoreResponse,
} from "../models/delete-annotation-store-response.js";
import {
  getAnnotationStoreResponseSchema,
  type GetAnnotationStoreResponse,
} from "../models/get-annotation-store-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnnotationStoresResponseSchema,
  type ListAnnotationStoresResponse,
} from "../models/list-annotation-stores-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAnnotationStoreResponseSchema,
  type UpdateAnnotationStoreResponse,
} from "../models/update-annotation-store-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AnnotationStores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Annotation Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Creates an annotation store.
   *
   * @returns Success
   *
   * @throws {@link AnnotationStores.CreateAnnotationStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAnnotationStore2(
    request: AnnotationStores.CreateAnnotationStore2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAnnotationStoreResponse, AnnotationStores.CreateAnnotationStore2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAnnotationStoreResponseSchema },
        errorFactory: AnnotationStores.CreateAnnotationStore2Error,
      },
      options,
    );
  }

  /**
   * Delete Annotation Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Deletes an annotation store.
   *
   * @returns Success
   *
   * @throws {@link AnnotationStores.DeleteAnnotationStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnnotationStore2(
    request: AnnotationStores.DeleteAnnotationStore2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteAnnotationStoreResponse, AnnotationStores.DeleteAnnotationStore2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/annotationStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAnnotationStoreResponseSchema },
        errorFactory: AnnotationStores.DeleteAnnotationStore2Error,
      },
      options,
    );
  }

  /**
   * Get Annotation Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Gets information about an annotation store.
   *
   * @returns Success
   *
   * @throws {@link AnnotationStores.GetAnnotationStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnnotationStore2(
    request: AnnotationStores.GetAnnotationStore2Request,
    options?: RequestOptions,
  ): ApiPromise<GetAnnotationStoreResponse, AnnotationStores.GetAnnotationStore2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/annotationStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnnotationStoreResponseSchema },
        errorFactory: AnnotationStores.GetAnnotationStore2Error,
      },
      options,
    );
  }

  /**
   * List Annotation Stores
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Retrieves a list of annotation stores.
   *
   * @returns Success
   *
   * @throws {@link AnnotationStores.ListAnnotationStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnnotationStores(
    request: AnnotationStores.ListAnnotationStoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAnnotationStoresResponse, AnnotationStores.ListAnnotationStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStores"),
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
          schema: s.optional(s.lazy(() => annotationStoresRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAnnotationStoresResponseSchema },
        errorFactory: AnnotationStores.ListAnnotationStoresError,
      },
      options,
    );
  }

  /**
   * Update Annotation Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Updates an annotation store.
   *
   * @returns Success
   *
   * @throws {@link AnnotationStores.UpdateAnnotationStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAnnotationStore2(
    request: AnnotationStores.UpdateAnnotationStore2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateAnnotationStoreResponse, AnnotationStores.UpdateAnnotationStore2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreRequestUpdateAnnotationStoreSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAnnotationStoreResponseSchema },
        errorFactory: AnnotationStores.UpdateAnnotationStore2Error,
      },
      options,
    );
  }
}

export namespace AnnotationStores {
  export type CreateAnnotationStore2Request = {
    body?: AnnotationStoreRequest;
  };

  export class CreateAnnotationStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnnotationStore2Error> = [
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

  export type DeleteAnnotationStore2Request = {
    /** The store's name. */
    name: string;
    /** Whether to force deletion. */
    force?: string;
  };

  export class DeleteAnnotationStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnnotationStore2Error> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAnnotationStore2Request = {
    /** The store's name. */
    name: string;
  };

  export class GetAnnotationStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnnotationStore2Error> = [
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

  export type ListAnnotationStoresRequest = {
    /** The maximum number of stores to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: AnnotationStoresRequest;
  };

  export class ListAnnotationStoresError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnnotationStoresError> = [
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

  export type UpdateAnnotationStore2Request = {
    /** A name for the store. */
    name: string;
    body?: AnnotationStoreRequestUpdateAnnotationStore;
  };

  export class UpdateAnnotationStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnnotationStore2Error> = [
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
}
