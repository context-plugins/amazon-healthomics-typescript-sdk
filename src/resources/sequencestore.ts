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
  batchDeleteReadSetResponseSchema,
  type BatchDeleteReadSetResponse,
} from "../models/batch-delete-read-set-response.js";
import {
  completeMultipartReadSetUploadResponseSchema,
  type CompleteMultipartReadSetUploadResponse,
} from "../models/complete-multipart-read-set-upload-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createMultipartReadSetUploadResponseSchema,
  type CreateMultipartReadSetUploadResponse,
} from "../models/create-multipart-read-set-upload-response.js";
import {
  createSequenceStoreResponseSchema,
  type CreateSequenceStoreResponse,
} from "../models/create-sequence-store-response.js";
import {
  getReadSetActivationJobResponseSchema,
  type GetReadSetActivationJobResponse,
} from "../models/get-read-set-activation-job-response.js";
import {
  getReadSetExportJobResponseSchema,
  type GetReadSetExportJobResponse,
} from "../models/get-read-set-export-job-response.js";
import {
  getReadSetImportJobResponseSchema,
  type GetReadSetImportJobResponse,
} from "../models/get-read-set-import-job-response.js";
import {
  getReadSetMetadataResponseSchema,
  type GetReadSetMetadataResponse,
} from "../models/get-read-set-metadata-response.js";
import { getReadSetResponseSchema, type GetReadSetResponse } from "../models/get-read-set-response.js";
import {
  getSequenceStoreResponseSchema,
  type GetSequenceStoreResponse,
} from "../models/get-sequence-store-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listMultipartReadSetUploadsResponseSchema,
  type ListMultipartReadSetUploadsResponse,
} from "../models/list-multipart-read-set-uploads-response.js";
import {
  listReadSetActivationJobsResponseSchema,
  type ListReadSetActivationJobsResponse,
} from "../models/list-read-set-activation-jobs-response.js";
import {
  listReadSetExportJobsResponseSchema,
  type ListReadSetExportJobsResponse,
} from "../models/list-read-set-export-jobs-response.js";
import {
  listReadSetImportJobsResponseSchema,
  type ListReadSetImportJobsResponse,
} from "../models/list-read-set-import-jobs-response.js";
import {
  listReadSetUploadPartsResponseSchema,
  type ListReadSetUploadPartsResponse,
} from "../models/list-read-set-upload-parts-response.js";
import { listReadSetsResponseSchema, type ListReadSetsResponse } from "../models/list-read-sets-response.js";
import {
  notSupportedOperationExceptionSchema,
  type NotSupportedOperationException,
} from "../models/not-supported-operation-exception.js";
import {
  rangeNotSatisfiableExceptionSchema,
  type RangeNotSatisfiableException,
} from "../models/range-not-satisfiable-exception.js";
import {
  requestTimeoutExceptionSchema,
  type RequestTimeoutException,
} from "../models/request-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sequencestoreActivationjobRequestSchema,
  type SequencestoreActivationjobRequest,
} from "../models/sequencestore-activationjob-request.js";
import {
  sequencestoreActivationjobsRequestSchema,
  type SequencestoreActivationjobsRequest,
} from "../models/sequencestore-activationjobs-request.js";
import {
  sequencestoreExportjobRequestSchema,
  type SequencestoreExportjobRequest,
} from "../models/sequencestore-exportjob-request.js";
import {
  sequencestoreExportjobsRequestSchema,
  type SequencestoreExportjobsRequest,
} from "../models/sequencestore-exportjobs-request.js";
import {
  sequencestoreImportjobRequestSchema,
  type SequencestoreImportjobRequest,
} from "../models/sequencestore-importjob-request.js";
import {
  sequencestoreImportjobsRequestSchema,
  type SequencestoreImportjobsRequest,
} from "../models/sequencestore-importjobs-request.js";
import {
  sequencestoreReadsetBatchDeleteRequestSchema,
  type SequencestoreReadsetBatchDeleteRequest,
} from "../models/sequencestore-readset-batch-delete-request.js";
import {
  sequencestoreReadsetsRequestSchema,
  type SequencestoreReadsetsRequest,
} from "../models/sequencestore-readsets-request.js";
import { sequencestoreRequestSchema, type SequencestoreRequest } from "../models/sequencestore-request.js";
import {
  sequencestoreUploadCompleteRequestSchema,
  type SequencestoreUploadCompleteRequest,
} from "../models/sequencestore-upload-complete-request.js";
import {
  sequencestoreUploadPartsRequestSchema,
  type SequencestoreUploadPartsRequest,
} from "../models/sequencestore-upload-parts-request.js";
import {
  sequencestoreUploadRequestSchema,
  type SequencestoreUploadRequest,
} from "../models/sequencestore-upload-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startReadSetActivationJobResponseSchema,
  type StartReadSetActivationJobResponse,
} from "../models/start-read-set-activation-job-response.js";
import {
  startReadSetExportJobResponseSchema,
  type StartReadSetExportJobResponse,
} from "../models/start-read-set-export-job-response.js";
import {
  startReadSetImportJobResponseSchema,
  type StartReadSetImportJobResponse,
} from "../models/start-read-set-import-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  uploadReadSetPartResponseSchema,
  type UploadReadSetPartResponse,
} from "../models/upload-read-set-part-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sequencestore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Abort Multipart Read Set Upload
   *
   * @remarks
   * Stops a multipart read set upload into a sequence store and returns a response with no body if
   * the operation is successful. To confirm that a multipart read set upload has been stopped, use
   * the ListMultipartReadSetUploads API operation to view all active multipart read set uploads.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.AbortMultipartReadSetUploadError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  abortMultipartReadSetUpload(
    request: Sequencestore.AbortMultipartReadSetUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sequencestore.AbortMultipartReadSetUploadError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/upload/{uploadId}/abort"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
          { name: "uploadId", value: request.uploadId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Sequencestore.AbortMultipartReadSetUploadError,
      },
      options,
    );
  }

  /**
   * Batch Delete Read Set
   *
   * @remarks
   * Deletes one or more read sets. If the operation is successful, it returns a response with no
   * body. If there is an error with deleting one of the read sets, the operation returns an error
   * list. If the operation successfully deletes only a subset of files, it will return an error
   * list for the remaining files that fail to be deleted. There is a limit of 100 read sets that
   * can be deleted in each BatchDeleteReadSet API call.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.BatchDeleteReadSetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteReadSet(
    request: Sequencestore.BatchDeleteReadSetRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteReadSetResponse, Sequencestore.BatchDeleteReadSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/readset/batch/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreReadsetBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteReadSetResponseSchema },
        errorFactory: Sequencestore.BatchDeleteReadSetError,
      },
      options,
    );
  }

  /**
   * Complete Multipart Read Set Upload
   *
   * @remarks
   * Completes a multipart read set upload into a sequence store after you have initiated the upload
   * process with CreateMultipartReadSetUpload and uploaded all read set parts using
   * UploadReadSetPart. You must specify the parts you uploaded using the parts parameter. If the
   * operation is successful, it returns the read set ID(s) of the uploaded read set(s). For more
   * information, see Direct upload to a sequence store in the Amazon Web Services HealthOmics User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.CompleteMultipartReadSetUploadError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  completeMultipartReadSetUpload(
    request: Sequencestore.CompleteMultipartReadSetUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<CompleteMultipartReadSetUploadResponse, Sequencestore.CompleteMultipartReadSetUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/upload/{uploadId}/complete"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
          { name: "uploadId", value: request.uploadId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreUploadCompleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: completeMultipartReadSetUploadResponseSchema },
        errorFactory: Sequencestore.CompleteMultipartReadSetUploadError,
      },
      options,
    );
  }

  /**
   * Create Multipart Read Set Upload
   *
   * @remarks
   * Initiates a multipart read set upload for uploading partitioned source files into a sequence
   * store. You can directly import source files from an EC2 instance and other local compute, or
   * from an S3 bucket. To separate these source files into parts, use the split operation. Each
   * part cannot be larger than 100 MB. If the operation is successful, it provides an uploadId
   * which is required by the UploadReadSetPart API operation to upload parts into a sequence store.
   * To continue uploading a multipart read set into your sequence store, you must use the
   * UploadReadSetPart API operation to upload each part individually following the steps below:
   * Specify the uploadId obtained from the previous call to CreateMultipartReadSetUpload. Upload
   * parts for that uploadId. When you have finished uploading parts, use the
   * CompleteMultipartReadSetUpload API to complete the multipart read set upload and to retrieve
   * the final read set IDs in the response. To learn more about creating parts and the split
   * operation, see Direct upload to a sequence store in the Amazon Web Services HealthOmics User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.CreateMultipartReadSetUploadError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMultipartReadSetUpload(
    request: Sequencestore.CreateMultipartReadSetUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMultipartReadSetUploadResponse, Sequencestore.CreateMultipartReadSetUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/upload"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreUploadRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMultipartReadSetUploadResponseSchema },
        errorFactory: Sequencestore.CreateMultipartReadSetUploadError,
      },
      options,
    );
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
   * @throws {@link Sequencestore.CreateSequenceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSequenceStore(
    request: Sequencestore.CreateSequenceStoreRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSequenceStoreResponse, Sequencestore.CreateSequenceStoreError> {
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
        errorFactory: Sequencestore.CreateSequenceStoreError,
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
   * @throws {@link Sequencestore.DeleteSequenceStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSequenceStore(
    request: Sequencestore.DeleteSequenceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sequencestore.DeleteSequenceStoreError> {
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
        errorFactory: Sequencestore.DeleteSequenceStoreError,
      },
      options,
    );
  }

  /**
   * Get Read Set
   *
   * @remarks
   * Retrieves detailed information from parts of a read set and returns the read set in the same
   * format that it was uploaded. You must have read sets uploaded to your sequence store in order
   * to run this operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.GetReadSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReadSet(
    request: Sequencestore.GetReadSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReadSetResponse, Sequencestore.GetReadSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/readset/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
        ],
        query: [
          { name: "partNumber", value: request.partNumber, schema: s.int() },
          { name: "file", value: request.file, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReadSetResponseSchema },
        errorFactory: Sequencestore.GetReadSetError,
      },
      options,
    );
  }

  /**
   * Get Read Set Activation Job
   *
   * @remarks
   * Returns detailed information about the status of a read set activation job in JSON format.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.GetReadSetActivationJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReadSetActivationJob(
    request: Sequencestore.GetReadSetActivationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReadSetActivationJobResponse, Sequencestore.GetReadSetActivationJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/activationjob/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReadSetActivationJobResponseSchema },
        errorFactory: Sequencestore.GetReadSetActivationJobError,
      },
      options,
    );
  }

  /**
   * Get Read Set Export Job
   *
   * @remarks
   * Retrieves status information about a read set export job and returns the data in JSON format.
   * Use this operation to actively monitor the progress of an export job.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.GetReadSetExportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReadSetExportJob(
    request: Sequencestore.GetReadSetExportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReadSetExportJobResponse, Sequencestore.GetReadSetExportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/exportjob/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReadSetExportJobResponseSchema },
        errorFactory: Sequencestore.GetReadSetExportJobError,
      },
      options,
    );
  }

  /**
   * Get Read Set Import Job
   *
   * @remarks
   * Gets detailed and status information about a read set import job and returns the data in JSON
   * format.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.GetReadSetImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReadSetImportJob(
    request: Sequencestore.GetReadSetImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReadSetImportJobResponse, Sequencestore.GetReadSetImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/importjob/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReadSetImportJobResponseSchema },
        errorFactory: Sequencestore.GetReadSetImportJobError,
      },
      options,
    );
  }

  /**
   * Get Read Set Metadata
   *
   * @remarks
   * Retrieves the metadata for a read set from a sequence store in JSON format. This operation does
   * not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API
   * operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.GetReadSetMetadataError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReadSetMetadata(
    request: Sequencestore.GetReadSetMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetReadSetMetadataResponse, Sequencestore.GetReadSetMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/readset/{id}/metadata"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getReadSetMetadataResponseSchema },
        errorFactory: Sequencestore.GetReadSetMetadataError,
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
   * @throws {@link Sequencestore.GetSequenceStoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSequenceStore(
    request: Sequencestore.GetSequenceStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSequenceStoreResponse, Sequencestore.GetSequenceStoreError> {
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
        errorFactory: Sequencestore.GetSequenceStoreError,
      },
      options,
    );
  }

  /**
   * List Multipart Read Set Uploads
   *
   * @remarks
   * Lists in-progress multipart read set uploads for a sequence store and returns it in a JSON
   * formatted output. Multipart read set uploads are initiated by the CreateMultipartReadSetUploads
   * API operation. This operation returns a response with no body when the upload is complete.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListMultipartReadSetUploadsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMultipartReadSetUploads(
    request: Sequencestore.ListMultipartReadSetUploadsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMultipartReadSetUploadsResponse, Sequencestore.ListMultipartReadSetUploadsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/uploads"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMultipartReadSetUploadsResponseSchema },
        errorFactory: Sequencestore.ListMultipartReadSetUploadsError,
      },
      options,
    );
  }

  /**
   * List Read Set Activation Jobs
   *
   * @remarks
   * Retrieves a list of read set activation jobs and returns the metadata in a JSON formatted
   * output. To extract metadata from a read set activation job, use the GetReadSetActivationJob API
   * operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListReadSetActivationJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReadSetActivationJobs(
    request: Sequencestore.ListReadSetActivationJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReadSetActivationJobsResponse, Sequencestore.ListReadSetActivationJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/activationjobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreActivationjobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReadSetActivationJobsResponseSchema },
        errorFactory: Sequencestore.ListReadSetActivationJobsError,
      },
      options,
    );
  }

  /**
   * List Read Set Export Jobs
   *
   * @remarks
   * Retrieves a list of read set export jobs in a JSON formatted response. This API operation is
   * used to check the status of a read set export job initiated by the StartReadSetExportJob API
   * operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListReadSetExportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReadSetExportJobs(
    request: Sequencestore.ListReadSetExportJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReadSetExportJobsResponse, Sequencestore.ListReadSetExportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/exportjobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreExportjobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReadSetExportJobsResponseSchema },
        errorFactory: Sequencestore.ListReadSetExportJobsError,
      },
      options,
    );
  }

  /**
   * List Read Set Import Jobs
   *
   * @remarks
   * Retrieves a list of read set import jobs and returns the data in JSON format.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListReadSetImportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReadSetImportJobs(
    request: Sequencestore.ListReadSetImportJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReadSetImportJobsResponse, Sequencestore.ListReadSetImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/importjobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreImportjobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReadSetImportJobsResponseSchema },
        errorFactory: Sequencestore.ListReadSetImportJobsError,
      },
      options,
    );
  }

  /**
   * List Read Set Upload Parts
   *
   * @remarks
   * Lists all parts in a multipart read set upload for a sequence store and returns the metadata in
   * a JSON formatted output.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListReadSetUploadPartsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReadSetUploadParts(
    request: Sequencestore.ListReadSetUploadPartsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReadSetUploadPartsResponse, Sequencestore.ListReadSetUploadPartsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/upload/{uploadId}/parts"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
          { name: "uploadId", value: request.uploadId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreUploadPartsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReadSetUploadPartsResponseSchema },
        errorFactory: Sequencestore.ListReadSetUploadPartsError,
      },
      options,
    );
  }

  /**
   * List Read Sets
   *
   * @remarks
   * Retrieves a list of read sets from a sequence store ID and returns the metadata in JSON format.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.ListReadSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReadSets(
    request: Sequencestore.ListReadSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReadSetsResponse, Sequencestore.ListReadSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/readsets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreReadsetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listReadSetsResponseSchema },
        errorFactory: Sequencestore.ListReadSetsError,
      },
      options,
    );
  }

  /**
   * Start Read Set Activation Job
   *
   * @remarks
   * Activates an archived read set and returns its metadata in a JSON formatted output. Amazon Web
   * Services HealthOmics automatically archives unused read sets after 30 days. To monitor the
   * status of your read set activation job, use the GetReadSetActivationJob operation. To learn
   * more, see Activating read sets in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.StartReadSetActivationJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startReadSetActivationJob(
    request: Sequencestore.StartReadSetActivationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartReadSetActivationJobResponse, Sequencestore.StartReadSetActivationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/activationjob"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreActivationjobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startReadSetActivationJobResponseSchema },
        errorFactory: Sequencestore.StartReadSetActivationJobError,
      },
      options,
    );
  }

  /**
   * Start Read Set Export Job
   *
   * @remarks
   * Starts a read set export job. When the export job is finished, the read set is exported to an
   * Amazon S3 bucket which can be retrieved using the GetReadSetExportJob API operation. To monitor
   * the status of the export job, use the ListReadSetExportJobs API operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.StartReadSetExportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startReadSetExportJob(
    request: Sequencestore.StartReadSetExportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartReadSetExportJobResponse, Sequencestore.StartReadSetExportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/exportjob"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreExportjobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startReadSetExportJobResponseSchema },
        errorFactory: Sequencestore.StartReadSetExportJobError,
      },
      options,
    );
  }

  /**
   * Start Read Set Import Job
   *
   * @remarks
   * Imports a read set from the sequence store. Read set import jobs support a maximum of 100 read
   * sets of different types. Monitor the progress of your read set import job by calling the
   * GetReadSetImportJob API operation.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.StartReadSetImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startReadSetImportJob(
    request: Sequencestore.StartReadSetImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartReadSetImportJobResponse, Sequencestore.StartReadSetImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/importjob"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sequencestoreImportjobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startReadSetImportJobResponseSchema },
        errorFactory: Sequencestore.StartReadSetImportJobError,
      },
      options,
    );
  }

  /**
   * Upload Read Set Part
   *
   * @remarks
   * Uploads a specific part of a read set into a sequence store. When you a upload a read set part
   * with a part number that already exists, the new part replaces the existing one. This operation
   * returns a JSON formatted response containing a string identifier that is used to confirm that
   * parts are being added to the intended upload. For more information, see Direct upload to a
   * sequence store in the Amazon Web Services HealthOmics User Guide.
   *
   * @returns Success
   *
   * @throws {@link Sequencestore.UploadReadSetPartError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthomicsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  uploadReadSetPart(
    request: Sequencestore.UploadReadSetPartRequest,
    options?: RequestOptions,
  ): ApiPromise<UploadReadSetPartResponse, Sequencestore.UploadReadSetPartError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sequencestore/{sequenceStoreId}/upload/{uploadId}/part"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "sequenceStoreId", value: request.sequenceStoreId, schema: s.string() },
          { name: "uploadId", value: request.uploadId, schema: s.string() },
        ],
        query: [
          { name: "partSource", value: request.partSource, schema: s.string() },
          { name: "partNumber", value: request.partNumber, schema: s.int() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: uploadReadSetPartResponseSchema },
        errorFactory: Sequencestore.UploadReadSetPartError,
      },
      options,
    );
  }
}

export namespace Sequencestore {
  export type AbortMultipartReadSetUploadRequest = {
    /** The sequence store ID for the store involved in the multipart upload. */
    sequenceStoreId: string;
    /** The ID for the multipart upload. */
    uploadId: string;
  };

  export class AbortMultipartReadSetUploadError extends ApiError {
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

    static readonly errors: ErrorDecoders<AbortMultipartReadSetUploadError> = [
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

  export type BatchDeleteReadSetRequest = {
    /** The read sets' sequence store ID. */
    sequenceStoreId: string;
    body?: SequencestoreReadsetBatchDeleteRequest;
  };

  export class BatchDeleteReadSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteReadSetError> = [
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

  export type CompleteMultipartReadSetUploadRequest = {
    /** The sequence store ID for the store involved in the multipart upload. */
    sequenceStoreId: string;
    /** The ID for the multipart upload. */
    uploadId: string;
    body?: SequencestoreUploadCompleteRequest;
  };

  export class CompleteMultipartReadSetUploadError extends ApiError {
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

    static readonly errors: ErrorDecoders<CompleteMultipartReadSetUploadError> = [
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

  export type CreateMultipartReadSetUploadRequest = {
    /** The sequence store ID for the store that is the destination of the multipart uploads. */
    sequenceStoreId: string;
    body?: SequencestoreUploadRequest;
  };

  export class CreateMultipartReadSetUploadError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateMultipartReadSetUploadError> = [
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

  export type CreateSequenceStoreRequest = {
    body?: SequencestoreRequest;
  };

  export class CreateSequenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSequenceStoreError> = [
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

  export type DeleteSequenceStoreRequest = {
    /** The sequence store's ID. */
    id: string;
  };

  export class DeleteSequenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSequenceStoreError> = [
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

  export type GetReadSetRequest = {
    /** The read set's ID. */
    id: string;
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
    /** The part number to retrieve. */
    partNumber: number;
    /** The file to retrieve. */
    file?: string;
  };

  export class GetReadSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"rangeNotSatisfiableException", RangeNotSatisfiableException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReadSetError> = [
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

  export type GetReadSetActivationJobRequest = {
    /** The job's ID. */
    id: string;
    /** The job's sequence store ID. */
    sequenceStoreId: string;
  };

  export class GetReadSetActivationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReadSetActivationJobError> = [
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

  export type GetReadSetExportJobRequest = {
    /** The job's sequence store ID. */
    sequenceStoreId: string;
    /** The job's ID. */
    id: string;
  };

  export class GetReadSetExportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReadSetExportJobError> = [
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

  export type GetReadSetImportJobRequest = {
    /** The job's ID. */
    id: string;
    /** The job's sequence store ID. */
    sequenceStoreId: string;
  };

  export class GetReadSetImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReadSetImportJobError> = [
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

  export type GetReadSetMetadataRequest = {
    /** The read set's ID. */
    id: string;
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
  };

  export class GetReadSetMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReadSetMetadataError> = [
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

  export type GetSequenceStoreRequest = {
    /** The store's ID. */
    id: string;
  };

  export class GetSequenceStoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSequenceStoreError> = [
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

  export type ListMultipartReadSetUploadsRequest = {
    /** The Sequence Store ID used for the multipart uploads. */
    sequenceStoreId: string;
    /** The maximum number of multipart uploads returned in a page. */
    maxResults?: number;
    /**
     * Next token returned in the response of a previous ListMultipartReadSetUploads call. Used to
     * get the next page of results.
     */
    nextToken?: string;
  };

  export class ListMultipartReadSetUploadsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListMultipartReadSetUploadsError> = [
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

  export type ListReadSetActivationJobsRequest = {
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
    /** The maximum number of read set activation jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: SequencestoreActivationjobsRequest;
  };

  export class ListReadSetActivationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReadSetActivationJobsError> = [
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

  export type ListReadSetExportJobsRequest = {
    /** The jobs' sequence store ID. */
    sequenceStoreId: string;
    /** The maximum number of jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: SequencestoreExportjobsRequest;
  };

  export class ListReadSetExportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReadSetExportJobsError> = [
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

  export type ListReadSetImportJobsRequest = {
    /** The jobs' sequence store ID. */
    sequenceStoreId: string;
    /** The maximum number of jobs to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: SequencestoreImportjobsRequest;
  };

  export class ListReadSetImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReadSetImportJobsError> = [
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

  export type ListReadSetUploadPartsRequest = {
    /** The Sequence Store ID used for the multipart uploads. */
    sequenceStoreId: string;
    /** The ID for the initiated multipart upload. */
    uploadId: string;
    /** The maximum number of read set upload parts returned in a page. */
    maxResults?: number;
    /**
     * Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to
     * get the next page of results.
     */
    nextToken?: string;
    body?: SequencestoreUploadPartsRequest;
  };

  export class ListReadSetUploadPartsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListReadSetUploadPartsError> = [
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

  export type ListReadSetsRequest = {
    /** The jobs' sequence store ID. */
    sequenceStoreId: string;
    /** The maximum number of read sets to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    body?: SequencestoreReadsetsRequest;
  };

  export class ListReadSetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReadSetsError> = [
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

  export type StartReadSetActivationJobRequest = {
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
    body?: SequencestoreActivationjobRequest;
  };

  export class StartReadSetActivationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartReadSetActivationJobError> = [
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

  export type StartReadSetExportJobRequest = {
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
    body?: SequencestoreExportjobRequest;
  };

  export class StartReadSetExportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartReadSetExportJobError> = [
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

  export type StartReadSetImportJobRequest = {
    /** The read set's sequence store ID. */
    sequenceStoreId: string;
    body?: SequencestoreImportjobRequest;
  };

  export class StartReadSetImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"requestTimeoutException", RequestTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartReadSetImportJobError> = [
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

  export type UploadReadSetPartRequest = {
    /** The Sequence Store ID used for the multipart upload. */
    sequenceStoreId: string;
    /** The ID for the initiated multipart upload. */
    uploadId: string;
    /** The source file for an upload part. */
    partSource: string;
    /** The number of the part being uploaded. */
    partNumber: number;
    body?: string;
  };

  export class UploadReadSetPartError extends ApiError {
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

    static readonly errors: ErrorDecoders<UploadReadSetPartError> = [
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
}
