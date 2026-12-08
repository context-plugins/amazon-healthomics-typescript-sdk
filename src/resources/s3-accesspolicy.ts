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
  getS3AccessPolicyResponseSchema,
  type GetS3AccessPolicyResponse,
} from "../models/get-s3-access-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  notSupportedOperationExceptionSchema,
  type NotSupportedOperationException,
} from "../models/not-supported-operation-exception.js";
import {
  putS3AccessPolicyResponseSchema,
  type PutS3AccessPolicyResponse,
} from "../models/put-s3-access-policy-response.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  s3AccesspolicyRequestSchema,
  type S3AccesspolicyRequest,
} from "../models/s3-accesspolicy-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class S3Accesspolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete S3Access Policy
   *
   * @remarks
   * Deletes an access policy for the specified store.
   *
   * @returns Success
   *
   * @throws {@link S3Accesspolicy.DeleteS3AccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteS3AccessPolicy(
    request: S3Accesspolicy.DeleteS3AccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, S3Accesspolicy.DeleteS3AccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/s3accesspolicy/{s3AccessPointArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "s3AccessPointArn", value: request.s3AccessPointArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: S3Accesspolicy.DeleteS3AccessPolicyError,
      },
      options,
    );
  }

  /**
   * Get S3Access Policy
   *
   * @remarks
   * Retrieves details about an access policy on a given store.
   *
   * @returns Success
   *
   * @throws {@link S3Accesspolicy.GetS3AccessPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getS3AccessPolicy(
    request: S3Accesspolicy.GetS3AccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetS3AccessPolicyResponse, S3Accesspolicy.GetS3AccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/s3accesspolicy/{s3AccessPointArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "s3AccessPointArn", value: request.s3AccessPointArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getS3AccessPolicyResponseSchema },
        errorFactory: S3Accesspolicy.GetS3AccessPolicyError,
      },
      options,
    );
  }

  /**
   * Put S3Access Policy
   *
   * @remarks
   * Adds an access policy to the specified store.
   *
   * @returns Success
   *
   * @throws {@link S3Accesspolicy.PutS3AccessPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putS3AccessPolicy(
    request: S3Accesspolicy.PutS3AccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PutS3AccessPolicyResponse, S3Accesspolicy.PutS3AccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/s3accesspolicy/{s3AccessPointArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "s3AccessPointArn", value: request.s3AccessPointArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => s3AccesspolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putS3AccessPolicyResponseSchema },
        errorFactory: S3Accesspolicy.PutS3AccessPolicyError,
      },
      options,
    );
  }
}

export namespace S3Accesspolicy {
  export type DeleteS3AccessPolicyRequest = {
    /** The S3 access point ARN that has the access policy. */
    s3AccessPointArn: string;
  };

  export class DeleteS3AccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notSupportedOperationException", NotSupportedOperationException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteS3AccessPolicyError> = [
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
        on: 405,
        kind: "notSupportedOperationException",
        decode: { kind: "json", schema: notSupportedOperationExceptionSchema },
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

  export type GetS3AccessPolicyRequest = {
    /** The S3 access point ARN that has the access policy. */
    s3AccessPointArn: string;
  };

  export class GetS3AccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notSupportedOperationException", NotSupportedOperationException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetS3AccessPolicyError> = [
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
        on: 405,
        kind: "notSupportedOperationException",
        decode: { kind: "json", schema: notSupportedOperationExceptionSchema },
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

  export type PutS3AccessPolicyRequest = {
    /** The S3 access point ARN where you want to put the access policy. */
    s3AccessPointArn: string;
    body?: S3AccesspolicyRequest;
  };

  export class PutS3AccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notSupportedOperationException", NotSupportedOperationException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutS3AccessPolicyError> = [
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
        on: 405,
        kind: "notSupportedOperationException",
        decode: { kind: "json", schema: notSupportedOperationExceptionSchema },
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
