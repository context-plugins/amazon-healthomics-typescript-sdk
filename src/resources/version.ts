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
  annotationStoreVersionRequestUpdateAnnotationStoreVersionSchema,
  type AnnotationStoreVersionRequestUpdateAnnotationStoreVersion,
} from "../models/annotation-store-version-request-update-annotation-store-version.js";
import {
  annotationStoreVersionRequestSchema,
  type AnnotationStoreVersionRequest,
} from "../models/annotation-store-version-request.js";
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
  createAnnotationStoreVersionResponseSchema,
  type CreateAnnotationStoreVersionResponse,
} from "../models/create-annotation-store-version-response.js";
import {
  createWorkflowVersionResponseSchema,
  type CreateWorkflowVersionResponse,
} from "../models/create-workflow-version-response.js";
import {
  deleteAnnotationStoreVersionsResponseSchema,
  type DeleteAnnotationStoreVersionsResponse,
} from "../models/delete-annotation-store-versions-response.js";
import {
  getAnnotationStoreVersionResponseSchema,
  type GetAnnotationStoreVersionResponse,
} from "../models/get-annotation-store-version-response.js";
import {
  getWorkflowVersionResponseSchema,
  type GetWorkflowVersionResponse,
} from "../models/get-workflow-version-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnnotationStoreVersionsResponseSchema,
  type ListAnnotationStoreVersionsResponse,
} from "../models/list-annotation-store-versions-response.js";
import {
  listWorkflowVersionsResponseSchema,
  type ListWorkflowVersionsResponse,
} from "../models/list-workflow-versions-response.js";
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
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAnnotationStoreVersionResponseSchema,
  type UpdateAnnotationStoreVersionResponse,
} from "../models/update-annotation-store-version-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workflowVersionRequestUpdateWorkflowVersionSchema,
  type WorkflowVersionRequestUpdateWorkflowVersion,
} from "../models/workflow-version-request-update-workflow-version.js";
import {
  workflowVersionRequestSchema,
  type WorkflowVersionRequest,
} from "../models/workflow-version-request.js";
import type { Servers } from "../servers.js";

export class Version {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Annotation Store Version
   *
   * @remarks
   * Creates a new version of an annotation store.
   *
   * @returns Success
   *
   * @throws {@link Version.CreateAnnotationStoreVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAnnotationStoreVersion(
    request: Version.CreateAnnotationStoreVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAnnotationStoreVersionResponse, Version.CreateAnnotationStoreVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore/{name}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAnnotationStoreVersionResponseSchema },
        errorFactory: Version.CreateAnnotationStoreVersionError,
      },
      options,
    );
  }

  /**
   * Create Workflow Version
   *
   * @remarks
   * Creates a new workflow version for the workflow that you specify with the workflowId parameter.
   * When you create a new version of a workflow, you need to specify the configuration for the new
   * version. It doesn't inherit any configuration values from the workflow. Provide a version name
   * that is unique for this workflow. You cannot change the name after HealthOmics creates the
   * version. Don't include any personally identifiable information (PII) in the version name.
   * Version names appear in the workflow version ARN. For more information, see Workflow versioning
   * in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Version.CreateWorkflowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkflowVersion(
    request: Version.CreateWorkflowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkflowVersionResponse, Version.CreateWorkflowVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workflow/{workflowId}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowId", value: request.workflowId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workflowVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkflowVersionResponseSchema },
        errorFactory: Version.CreateWorkflowVersionError,
      },
      options,
    );
  }

  /**
   * Delete Annotation Store Versions
   *
   * @remarks
   * Deletes one or multiple versions of an annotation store.
   *
   * @returns Success
   *
   * @throws {@link Version.DeleteAnnotationStoreVersions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnnotationStoreVersions2(
    request: Version.DeleteAnnotationStoreVersions2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteAnnotationStoreVersionsResponse, Version.DeleteAnnotationStoreVersions2Error> {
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
        errorFactory: Version.DeleteAnnotationStoreVersions2Error,
      },
      options,
    );
  }

  /**
   * Delete Workflow Version
   *
   * @remarks
   * Deletes a workflow version. Deleting a workflow version doesn't affect any ongoing runs that
   * are using the workflow version. For more information, see Workflow versioning in Amazon Web
   * Services HealthOmics in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Version.DeleteWorkflowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkflowVersion(
    request: Version.DeleteWorkflowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Version.DeleteWorkflowVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workflow/{workflowId}/version/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workflowId", value: request.workflowId, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Version.DeleteWorkflowVersionError,
      },
      options,
    );
  }

  /**
   * Get Annotation Store Version
   *
   * @remarks
   * Retrieves the metadata for an annotation store version.
   *
   * @returns Success
   *
   * @throws {@link Version.GetAnnotationStoreVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnnotationStoreVersion(
    request: Version.GetAnnotationStoreVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnnotationStoreVersionResponse, Version.GetAnnotationStoreVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/annotationStore/{name}/version/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "name", value: request.name, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnnotationStoreVersionResponseSchema },
        errorFactory: Version.GetAnnotationStoreVersionError,
      },
      options,
    );
  }

  /**
   * Get Workflow Version
   *
   * @remarks
   * Gets information about a workflow version. For more information, see Workflow versioning in
   * Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Version.GetWorkflowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflowVersion(
    request: Version.GetWorkflowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowVersionResponse, Version.GetWorkflowVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workflow/{workflowId}/version/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workflowId", value: request.workflowId, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "export", value: request.export, schema: s.optional(s.array(s.string())) },
          { name: "workflowOwnerId", value: request.workflowOwnerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowVersionResponseSchema },
        errorFactory: Version.GetWorkflowVersionError,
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
   * @throws {@link Version.ListAnnotationStoreVersions2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnnotationStoreVersions2(
    request: Version.ListAnnotationStoreVersions2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAnnotationStoreVersionsResponse, Version.ListAnnotationStoreVersions2Error> {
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
        errorFactory: Version.ListAnnotationStoreVersions2Error,
      },
      options,
    );
  }

  /**
   * List Workflow Versions
   *
   * @remarks
   * Lists the workflow versions for the specified workflow. For more information, see Workflow
   * versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Version.ListWorkflowVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflowVersions(
    request: Version.ListWorkflowVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowVersionsResponse, Version.ListWorkflowVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workflow/{workflowId}/version"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workflowId", value: request.workflowId, schema: s.string() }],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "workflowOwnerId", value: request.workflowOwnerId, schema: s.optional(s.string()) },
          { name: "startingToken", value: request.startingToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkflowVersionsResponseSchema },
        errorFactory: Version.ListWorkflowVersionsError,
      },
      options,
    );
  }

  /**
   * Update Annotation Store Version
   *
   * @remarks
   * Updates the description of an annotation store version.
   *
   * @returns Success
   *
   * @throws {@link Version.UpdateAnnotationStoreVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAnnotationStoreVersion(
    request: Version.UpdateAnnotationStoreVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAnnotationStoreVersionResponse, Version.UpdateAnnotationStoreVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/annotationStore/{name}/version/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "name", value: request.name, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => annotationStoreVersionRequestUpdateAnnotationStoreVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAnnotationStoreVersionResponseSchema },
        errorFactory: Version.UpdateAnnotationStoreVersionError,
      },
      options,
    );
  }

  /**
   * Update Workflow Version
   *
   * @remarks
   * Updates information about the workflow version. For more information, see Workflow versioning
   * in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Version.UpdateWorkflowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkflowVersion(
    request: Version.UpdateWorkflowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Version.UpdateWorkflowVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workflow/{workflowId}/version/{versionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workflowId", value: request.workflowId, schema: s.string() },
          { name: "versionName", value: request.versionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workflowVersionRequestUpdateWorkflowVersionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Version.UpdateWorkflowVersionError,
      },
      options,
    );
  }
}

export namespace Version {
  export type CreateAnnotationStoreVersionRequest = {
    /** The name of an annotation store version from which versions are being created. */
    name: string;
    body?: AnnotationStoreVersionRequest;
  };

  export class CreateAnnotationStoreVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnnotationStoreVersionError> = [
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

  export type CreateWorkflowVersionRequest = {
    /**
     * The ID of the workflow where you are creating the new version. The workflowId is not the
     * UUID.
     */
    workflowId: string;
    body?: WorkflowVersionRequest;
  };

  export class CreateWorkflowVersionError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateWorkflowVersionError> = [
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

  export type DeleteAnnotationStoreVersions2Request = {
    /** The name of the annotation store from which versions are being deleted. */
    name: string;
    /** Forces the deletion of an annotation store version when imports are in-progress.. */
    force?: string;
    body?: AnnotationStoreVersionsDeleteRequest;
  };

  export class DeleteAnnotationStoreVersions2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnnotationStoreVersions2Error> = [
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

  export type DeleteWorkflowVersionRequest = {
    /** The workflow's ID. */
    workflowId: string;
    /** The workflow version name. */
    versionName: string;
  };

  export class DeleteWorkflowVersionError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteWorkflowVersionError> = [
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

  export type GetAnnotationStoreVersionRequest = {
    /** The name given to an annotation store version to distinguish it from others. */
    name: string;
    /** The name given to an annotation store version to distinguish it from others. */
    versionName: string;
  };

  export class GetAnnotationStoreVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnnotationStoreVersionError> = [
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

  export type GetWorkflowVersionRequest = {
    /** The workflow's ID. The workflowId is not the UUID. */
    workflowId: string;
    /** The workflow version name. */
    versionName: string;
    /** The workflow's type. */
    type?: string;
    /** The export format for the workflow. */
    export?: string[];
    /**
     * The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using
     * the GetShare API operation. If you are the workflow owner, you do not need to include this
     * ID.
     */
    workflowOwnerId?: string;
  };

  export class GetWorkflowVersionError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetWorkflowVersionError> = [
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

  export type ListAnnotationStoreVersions2Request = {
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

  export class ListAnnotationStoreVersions2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnnotationStoreVersions2Error> = [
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

  export type ListWorkflowVersionsRequest = {
    /** The workflow's ID. The workflowId is not the UUID. */
    workflowId: string;
    /** The workflow type. */
    type?: string;
    /**
     * The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using
     * the GetShare API operation. If you are the workflow owner, you do not need to include this
     * ID.
     */
    workflowOwnerId?: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    startingToken?: string;
    /** The maximum number of workflows to return in one page of results. */
    maxResults?: number;
  };

  export class ListWorkflowVersionsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWorkflowVersionsError> = [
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

  export type UpdateAnnotationStoreVersionRequest = {
    /** The name of an annotation store. */
    name: string;
    /** The name of an annotation store version. */
    versionName: string;
    body?: AnnotationStoreVersionRequestUpdateAnnotationStoreVersion;
  };

  export class UpdateAnnotationStoreVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnnotationStoreVersionError> = [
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

  export type UpdateWorkflowVersionRequest = {
    /** The workflow's ID. The workflowId is not the UUID. */
    workflowId: string;
    /** The name of the workflow version. */
    versionName: string;
    body?: WorkflowVersionRequestUpdateWorkflowVersion;
  };

  export class UpdateWorkflowVersionError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateWorkflowVersionError> = [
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
