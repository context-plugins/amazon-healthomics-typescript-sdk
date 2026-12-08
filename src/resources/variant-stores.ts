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
  createVariantStoreResponseSchema,
  type CreateVariantStoreResponse,
} from "../models/create-variant-store-response.js";
import {
  deleteVariantStoreResponseSchema,
  type DeleteVariantStoreResponse,
} from "../models/delete-variant-store-response.js";
import {
  getVariantStoreResponseSchema,
  type GetVariantStoreResponse,
} from "../models/get-variant-store-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listVariantStoresResponseSchema,
  type ListVariantStoresResponse,
} from "../models/list-variant-stores-response.js";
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
  updateVariantStoreResponseSchema,
  type UpdateVariantStoreResponse,
} from "../models/update-variant-store-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  variantStoreRequestUpdateVariantStoreSchema,
  type VariantStoreRequestUpdateVariantStore,
} from "../models/variant-store-request-update-variant-store.js";
import { variantStoreRequestSchema, type VariantStoreRequest } from "../models/variant-store-request.js";
import { variantStoresRequestSchema, type VariantStoresRequest } from "../models/variant-stores-request.js";
import type { Servers } from "../servers.js";

export class VariantStores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Variant Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Creates a variant store.
   *
   * @returns Success
   *
   * @throws {@link VariantStores.CreateVariantStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVariantStore2(
    request: VariantStores.CreateVariantStore2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVariantStoreResponse, VariantStores.CreateVariantStore2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/variantStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => variantStoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVariantStoreResponseSchema },
        errorFactory: VariantStores.CreateVariantStore2Error,
      },
      options,
    );
  }

  /**
   * Delete Variant Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Deletes a variant store.
   *
   * @returns Success
   *
   * @throws {@link VariantStores.DeleteVariantStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVariantStore2(
    request: VariantStores.DeleteVariantStore2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteVariantStoreResponse, VariantStores.DeleteVariantStore2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/variantStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVariantStoreResponseSchema },
        errorFactory: VariantStores.DeleteVariantStore2Error,
      },
      options,
    );
  }

  /**
   * Get Variant Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Gets information about a variant store.
   *
   * @returns Success
   *
   * @throws {@link VariantStores.GetVariantStore2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVariantStore2(
    request: VariantStores.GetVariantStore2Request,
    options?: RequestOptions,
  ): ApiPromise<GetVariantStoreResponse, VariantStores.GetVariantStore2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/variantStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getVariantStoreResponseSchema },
        errorFactory: VariantStores.GetVariantStore2Error,
      },
      options,
    );
  }

  /**
   * List Variant Stores
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Retrieves a list of variant stores.
   *
   * @returns Success
   *
   * @throws {@link VariantStores.ListVariantStoresError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVariantStores(
    request: VariantStores.ListVariantStoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListVariantStoresResponse, VariantStores.ListVariantStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/variantStores"),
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
          schema: s.optional(s.lazy(() => variantStoresRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listVariantStoresResponseSchema },
        errorFactory: VariantStores.ListVariantStoresError,
      },
      options,
    );
  }

  /**
   * Update Variant Store
   *
   * @remarks
   * Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new
   * customers. Existing customers can continue to use the service as normal. For more information,
   * see Amazon Web Services HealthOmics variant store and annotation store availability change.
   * Updates a variant store.
   *
   * @returns Success
   *
   * @throws {@link VariantStores.UpdateVariantStore2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVariantStore2(
    request: VariantStores.UpdateVariantStore2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateVariantStoreResponse, VariantStores.UpdateVariantStore2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/variantStore/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => variantStoreRequestUpdateVariantStoreSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVariantStoreResponseSchema },
        errorFactory: VariantStores.UpdateVariantStore2Error,
      },
      options,
    );
  }
}

export namespace VariantStores {
  export type CreateVariantStore2Request = {
    body?: VariantStoreRequest;
  };

  export class CreateVariantStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVariantStore2Error> = [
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

  export type DeleteVariantStore2Request = {
    /** The store's name. */
    name: string;
    /** Whether to force deletion. */
    force?: string;
  };

  export class DeleteVariantStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVariantStore2Error> = [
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

  export type GetVariantStore2Request = {
    /** The store's name. */
    name: string;
  };

  export class GetVariantStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVariantStore2Error> = [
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

  export type ListVariantStoresRequest = {
    /** The maximum number of stores to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: VariantStoresRequest;
  };

  export class ListVariantStoresError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVariantStoresError> = [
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

  export type UpdateVariantStore2Request = {
    /** A name for the store. */
    name: string;
    body?: VariantStoreRequestUpdateVariantStore;
  };

  export class UpdateVariantStore2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVariantStore2Error> = [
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
