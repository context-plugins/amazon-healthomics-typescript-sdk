<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sequencestore — operations

Accessor: `client.sequencestore` · Source: `src/resources/sequencestore.ts` · 22 operations · Request and error types: namespace `Sequencestore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### abortMultipartReadSetUpload

- **Signature**: `abortMultipartReadSetUpload(request: Sequencestore.AbortMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sequencestore.AbortMultipartReadSetUploadError>`
- **Wire**: `DELETE /sequencestore/{sequenceStoreId}/upload/{uploadId}/abort`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.AbortMultipartReadSetUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.AbortMultipartReadSetUploadRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `uploadId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchDeleteReadSet

- **Signature**: `batchDeleteReadSet(request: Sequencestore.BatchDeleteReadSetRequest, options?: RequestOptions): ApiPromise<BatchDeleteReadSetResponse, Sequencestore.BatchDeleteReadSetError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/readset/batch/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteReadSetResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.BatchDeleteReadSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.BatchDeleteReadSetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreReadsetBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreReadsetBatchDeleteRequest` | `sequencestoreReadsetBatchDeleteRequestSchema` | `src/models/sequencestore-readset-batch-delete-request.ts` |
| `BatchDeleteReadSetResponse` | `batchDeleteReadSetResponseSchema` | `src/models/batch-delete-read-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### completeMultipartReadSetUpload

- **Signature**: `completeMultipartReadSetUpload(request: Sequencestore.CompleteMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise<CompleteMultipartReadSetUploadResponse, Sequencestore.CompleteMultipartReadSetUploadError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/upload/{uploadId}/complete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CompleteMultipartReadSetUploadResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.CompleteMultipartReadSetUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.CompleteMultipartReadSetUploadRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `uploadId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreUploadCompleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreUploadCompleteRequest` | `sequencestoreUploadCompleteRequestSchema` | `src/models/sequencestore-upload-complete-request.ts` |
| `CompleteMultipartReadSetUploadResponse` | `completeMultipartReadSetUploadResponseSchema` | `src/models/complete-multipart-read-set-upload-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createMultipartReadSetUpload

- **Signature**: `createMultipartReadSetUpload(request: Sequencestore.CreateMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise<CreateMultipartReadSetUploadResponse, Sequencestore.CreateMultipartReadSetUploadError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/upload`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMultipartReadSetUploadResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.CreateMultipartReadSetUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.CreateMultipartReadSetUploadRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreUploadRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreUploadRequest` | `sequencestoreUploadRequestSchema` | `src/models/sequencestore-upload-request.ts` |
| `CreateMultipartReadSetUploadResponse` | `createMultipartReadSetUploadResponseSchema` | `src/models/create-multipart-read-set-upload-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSequenceStore

- **Signature**: `createSequenceStore(request?: Sequencestore.CreateSequenceStoreRequest, options?: RequestOptions): ApiPromise<CreateSequenceStoreResponse, Sequencestore.CreateSequenceStoreError>`
- **Wire**: `POST /sequencestore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSequenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.CreateSequenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.CreateSequenceStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SequencestoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreRequest` | `sequencestoreRequestSchema` | `src/models/sequencestore-request.ts` |
| `CreateSequenceStoreResponse` | `createSequenceStoreResponseSchema` | `src/models/create-sequence-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSequenceStore

- **Signature**: `deleteSequenceStore(request: Sequencestore.DeleteSequenceStoreRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sequencestore.DeleteSequenceStoreError>`
- **Wire**: `DELETE /sequencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.DeleteSequenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.DeleteSequenceStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReadSet

- **Signature**: `getReadSet(request: Sequencestore.GetReadSetRequest, options?: RequestOptions): ApiPromise<GetReadSetResponse, Sequencestore.GetReadSetError>`
- **Wire**: `GET /sequencestore/{sequenceStoreId}/readset/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReadSetResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetReadSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"rangeNotSatisfiableException"` [416] `RangeNotSatisfiableException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetReadSetRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `sequenceStoreId` | `path` | `string` | yes |
| `partNumber` | `query` | `number` | yes |
| `file` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReadSetResponse` | `getReadSetResponseSchema` | `src/models/get-read-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RangeNotSatisfiableException` | `rangeNotSatisfiableExceptionSchema` | `src/models/range-not-satisfiable-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReadSetActivationJob

- **Signature**: `getReadSetActivationJob(request: Sequencestore.GetReadSetActivationJobRequest, options?: RequestOptions): ApiPromise<GetReadSetActivationJobResponse, Sequencestore.GetReadSetActivationJobError>`
- **Wire**: `GET /sequencestore/{sequenceStoreId}/activationjob/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReadSetActivationJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetReadSetActivationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetReadSetActivationJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `sequenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReadSetActivationJobResponse` | `getReadSetActivationJobResponseSchema` | `src/models/get-read-set-activation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReadSetExportJob

- **Signature**: `getReadSetExportJob(request: Sequencestore.GetReadSetExportJobRequest, options?: RequestOptions): ApiPromise<GetReadSetExportJobResponse, Sequencestore.GetReadSetExportJobError>`
- **Wire**: `GET /sequencestore/{sequenceStoreId}/exportjob/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReadSetExportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetReadSetExportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetReadSetExportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReadSetExportJobResponse` | `getReadSetExportJobResponseSchema` | `src/models/get-read-set-export-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReadSetImportJob

- **Signature**: `getReadSetImportJob(request: Sequencestore.GetReadSetImportJobRequest, options?: RequestOptions): ApiPromise<GetReadSetImportJobResponse, Sequencestore.GetReadSetImportJobError>`
- **Wire**: `GET /sequencestore/{sequenceStoreId}/importjob/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReadSetImportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetReadSetImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetReadSetImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `sequenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReadSetImportJobResponse` | `getReadSetImportJobResponseSchema` | `src/models/get-read-set-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReadSetMetadata

- **Signature**: `getReadSetMetadata(request: Sequencestore.GetReadSetMetadataRequest, options?: RequestOptions): ApiPromise<GetReadSetMetadataResponse, Sequencestore.GetReadSetMetadataError>`
- **Wire**: `GET /sequencestore/{sequenceStoreId}/readset/{id}/metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReadSetMetadataResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetReadSetMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetReadSetMetadataRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `sequenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReadSetMetadataResponse` | `getReadSetMetadataResponseSchema` | `src/models/get-read-set-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSequenceStore

- **Signature**: `getSequenceStore(request: Sequencestore.GetSequenceStoreRequest, options?: RequestOptions): ApiPromise<GetSequenceStoreResponse, Sequencestore.GetSequenceStoreError>`
- **Wire**: `GET /sequencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSequenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.GetSequenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.GetSequenceStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSequenceStoreResponse` | `getSequenceStoreResponseSchema` | `src/models/get-sequence-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMultipartReadSetUploads

- **Signature**: `listMultipartReadSetUploads(request: Sequencestore.ListMultipartReadSetUploadsRequest, options?: RequestOptions): ApiPromise<ListMultipartReadSetUploadsResponse, Sequencestore.ListMultipartReadSetUploadsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/uploads`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMultipartReadSetUploadsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListMultipartReadSetUploadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListMultipartReadSetUploadsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMultipartReadSetUploadsResponse` | `listMultipartReadSetUploadsResponseSchema` | `src/models/list-multipart-read-set-uploads-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReadSetActivationJobs

- **Signature**: `listReadSetActivationJobs(request: Sequencestore.ListReadSetActivationJobsRequest, options?: RequestOptions): ApiPromise<ListReadSetActivationJobsResponse, Sequencestore.ListReadSetActivationJobsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/activationjobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReadSetActivationJobsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListReadSetActivationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListReadSetActivationJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoreActivationjobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreActivationjobsRequest` | `sequencestoreActivationjobsRequestSchema` | `src/models/sequencestore-activationjobs-request.ts` |
| `ListReadSetActivationJobsResponse` | `listReadSetActivationJobsResponseSchema` | `src/models/list-read-set-activation-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReadSetExportJobs

- **Signature**: `listReadSetExportJobs(request: Sequencestore.ListReadSetExportJobsRequest, options?: RequestOptions): ApiPromise<ListReadSetExportJobsResponse, Sequencestore.ListReadSetExportJobsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/exportjobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReadSetExportJobsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListReadSetExportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListReadSetExportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoreExportjobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreExportjobsRequest` | `sequencestoreExportjobsRequestSchema` | `src/models/sequencestore-exportjobs-request.ts` |
| `ListReadSetExportJobsResponse` | `listReadSetExportJobsResponseSchema` | `src/models/list-read-set-export-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReadSetImportJobs

- **Signature**: `listReadSetImportJobs(request: Sequencestore.ListReadSetImportJobsRequest, options?: RequestOptions): ApiPromise<ListReadSetImportJobsResponse, Sequencestore.ListReadSetImportJobsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/importjobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReadSetImportJobsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListReadSetImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListReadSetImportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoreImportjobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreImportjobsRequest` | `sequencestoreImportjobsRequestSchema` | `src/models/sequencestore-importjobs-request.ts` |
| `ListReadSetImportJobsResponse` | `listReadSetImportJobsResponseSchema` | `src/models/list-read-set-import-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReadSetUploadParts

- **Signature**: `listReadSetUploadParts(request: Sequencestore.ListReadSetUploadPartsRequest, options?: RequestOptions): ApiPromise<ListReadSetUploadPartsResponse, Sequencestore.ListReadSetUploadPartsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/upload/{uploadId}/parts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReadSetUploadPartsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListReadSetUploadPartsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListReadSetUploadPartsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `uploadId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoreUploadPartsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreUploadPartsRequest` | `sequencestoreUploadPartsRequestSchema` | `src/models/sequencestore-upload-parts-request.ts` |
| `ListReadSetUploadPartsResponse` | `listReadSetUploadPartsResponseSchema` | `src/models/list-read-set-upload-parts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReadSets

- **Signature**: `listReadSets(request: Sequencestore.ListReadSetsRequest, options?: RequestOptions): ApiPromise<ListReadSetsResponse, Sequencestore.ListReadSetsError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/readsets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReadSetsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.ListReadSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.ListReadSetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoreReadsetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreReadsetsRequest` | `sequencestoreReadsetsRequestSchema` | `src/models/sequencestore-readsets-request.ts` |
| `ListReadSetsResponse` | `listReadSetsResponseSchema` | `src/models/list-read-sets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startReadSetActivationJob

- **Signature**: `startReadSetActivationJob(request: Sequencestore.StartReadSetActivationJobRequest, options?: RequestOptions): ApiPromise<StartReadSetActivationJobResponse, Sequencestore.StartReadSetActivationJobError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/activationjob`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartReadSetActivationJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.StartReadSetActivationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.StartReadSetActivationJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreActivationjobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreActivationjobRequest` | `sequencestoreActivationjobRequestSchema` | `src/models/sequencestore-activationjob-request.ts` |
| `StartReadSetActivationJobResponse` | `startReadSetActivationJobResponseSchema` | `src/models/start-read-set-activation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startReadSetExportJob

- **Signature**: `startReadSetExportJob(request: Sequencestore.StartReadSetExportJobRequest, options?: RequestOptions): ApiPromise<StartReadSetExportJobResponse, Sequencestore.StartReadSetExportJobError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/exportjob`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartReadSetExportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.StartReadSetExportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.StartReadSetExportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreExportjobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreExportjobRequest` | `sequencestoreExportjobRequestSchema` | `src/models/sequencestore-exportjob-request.ts` |
| `StartReadSetExportJobResponse` | `startReadSetExportJobResponseSchema` | `src/models/start-read-set-export-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startReadSetImportJob

- **Signature**: `startReadSetImportJob(request: Sequencestore.StartReadSetImportJobRequest, options?: RequestOptions): ApiPromise<StartReadSetImportJobResponse, Sequencestore.StartReadSetImportJobError>`
- **Wire**: `POST /sequencestore/{sequenceStoreId}/importjob`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartReadSetImportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.StartReadSetImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.StartReadSetImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreImportjobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreImportjobRequest` | `sequencestoreImportjobRequestSchema` | `src/models/sequencestore-importjob-request.ts` |
| `StartReadSetImportJobResponse` | `startReadSetImportJobResponseSchema` | `src/models/start-read-set-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### uploadReadSetPart

- **Signature**: `uploadReadSetPart(request: Sequencestore.UploadReadSetPartRequest, options?: RequestOptions): ApiPromise<UploadReadSetPartResponse, Sequencestore.UploadReadSetPartError>`
- **Wire**: `PUT /sequencestore/{sequenceStoreId}/upload/{uploadId}/part`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UploadReadSetPartResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestore.UploadReadSetPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestore.UploadReadSetPartRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sequenceStoreId` | `path` | `string` | yes |
| `uploadId` | `path` | `string` | yes |
| `partSource` | `query` | `string` | yes |
| `partNumber` | `query` | `number` | yes |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UploadReadSetPartResponse` | `uploadReadSetPartResponseSchema` | `src/models/upload-read-set-part-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

