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
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listReferenceStoresResponseSchema,
  type ListReferenceStoresResponse,
} from "../models/list-reference-stores-response.js";
import {
  referencestoresRequestSchema,
  type ReferencestoresRequest,
} from "../models/referencestores-request.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Referencestores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Referencestores.ListReferenceStores2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReferenceStores2(
    request: Referencestores.ListReferenceStores2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListReferenceStoresResponse, Referencestores.ListReferenceStores2Error> {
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
        errorFactory: Referencestores.ListReferenceStores2Error,
      },
      options,
    );
  }
}

export namespace Referencestores {
  export type ListReferenceStores2Request = {
    /** The maximum number of stores to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: ReferencestoresRequest;
  };

  export class ListReferenceStores2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReferenceStores2Error> = [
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
}
