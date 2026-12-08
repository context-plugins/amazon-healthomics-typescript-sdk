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
  annotationStoreVersionsDeleteRequestSchema,
  type AnnotationStoreVersionsDeleteRequest,
} from "../models/annotation-store-versions-delete-request.js";
import {
  annotationStoreVersionsRequestSchema,
  type AnnotationStoreVersionsRequest,
} from "../models/annotation-store-versions-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deleteAnnotationStoreVersionsResponseSchema,
  type DeleteAnnotationStoreVersionsResponse,
} from "../models/delete-annotation-store-versions-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnnotationStoreVersionsResponseSchema,
  type ListAnnotationStoreVersionsResponse,
} from "../models/list-annotation-store-versions-response.js";
import { listSharesResponseSchema, type ListSharesResponse } from "../models/list-shares-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sharesRequestSchema, type SharesRequest } from "../models/shares-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Annotation Store Versions
   *
   * @remarks
   * Deletes one or multiple versions of an annotation store.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAnnotationStoreVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnnotationStoreVersions(
    request: Operations.DeleteAnnotationStoreVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAnnotationStoreVersionsResponse, Operations.DeleteAnnotationStoreVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore/{name}/versions/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreVersionsDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteAnnotationStoreVersionsResponseSchema },
        errorFactory: Operations.DeleteAnnotationStoreVersionsError,
      },
      options,
    );
  }

  /**
   * List Annotation Store Versions
   *
   * @remarks
   * Lists the versions of an annotation store.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAnnotationStoreVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnnotationStoreVersions(
    request: Operations.ListAnnotationStoreVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAnnotationStoreVersionsResponse, Operations.ListAnnotationStoreVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore/{name}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAnnotationStoreVersionsResponseSchema },
        errorFactory: Operations.ListAnnotationStoreVersionsError,
      },
      options,
    );
  }

  /**
   * List Shares
   *
   * @remarks
   * Retrieves the resource shares associated with an account. Use the filter parameter to retrieve
   * a specific subset of the shares.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSharesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listShares(
    request: Operations.ListSharesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSharesResponse, Operations.ListSharesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/shares"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => sharesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listSharesResponseSchema },
        errorFactory: Operations.ListSharesError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DeleteAnnotationStoreVersionsRequest = {
    /** The name of the annotation store from which versions are being deleted. */
    name: string;
    /** Forces the deletion of an annotation store version when imports are in-progress.. */
    force?: string;
    body?: AnnotationStoreVersionsDeleteRequest;
  };

  export class DeleteAnnotationStoreVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnnotationStoreVersionsError> = [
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

  export type ListAnnotationStoreVersionsRequest = {
    /** The name of an annotation store. */
    name: string;
    /** The maximum number of annotation store versions to return in one page of results. */
    maxResults?: number;
    /**
     * Specifies the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: AnnotationStoreVersionsRequest;
  };

  export class ListAnnotationStoreVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnnotationStoreVersionsError> = [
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

  export type ListSharesRequest = {
    /**
     * Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to
     * get the next page of results.
     */
    nextToken?: string;
    /** The maximum number of shares to return in one page of results. */
    maxResults?: number;
    body?: SharesRequest;
  };

  export class ListSharesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSharesError> = [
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
}
