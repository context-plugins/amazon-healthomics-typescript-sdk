<!-- Generated file — do not edit; regenerated with the SDK. -->

# Runbatch — operations

Accessor: `client.runbatch` · Source: `src/resources/runbatch.ts` · 6 operations · Request and error types: namespace `Runbatch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelRunBatch

- **Signature**: `cancelRunBatch(request?: Runbatch.CancelRunBatchRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Runbatch.CancelRunBatchError>`
- **Wire**: `POST /runBatch/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.CancelRunBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.CancelRunBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RunBatchCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RunBatchCancelRequest` | `runBatchCancelRequestSchema` | `src/models/run-batch-cancel-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteBatch

- **Signature**: `deleteBatch(request: Runbatch.DeleteBatchRequest, options?: RequestOptions): ApiPromise<string, Runbatch.DeleteBatchError>`
- **Wire**: `DELETE /runBatch/{batchId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.DeleteBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.DeleteBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `batchId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRunBatch

- **Signature**: `deleteRunBatch(request?: Runbatch.DeleteRunBatchRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Runbatch.DeleteRunBatchError>`
- **Wire**: `POST /runBatch/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.DeleteRunBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.DeleteRunBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RunBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RunBatchDeleteRequest` | `runBatchDeleteRequestSchema` | `src/models/run-batch-delete-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBatch

- **Signature**: `getBatch(request: Runbatch.GetBatchRequest, options?: RequestOptions): ApiPromise<GetBatchResponse, Runbatch.GetBatchError>`
- **Wire**: `GET /runBatch/{batchId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBatchResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.GetBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.GetBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `batchId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBatchResponse` | `getBatchResponseSchema` | `src/models/get-batch-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBatch

- **Signature**: `listBatch(request?: Runbatch.ListBatchRequest, options?: RequestOptions): ApiPromise<ListBatchResponse, Runbatch.ListBatchError>`
- **Wire**: `GET /runBatch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBatchResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.ListBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.ListBatchRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxItems` | `query` | `number` | no |
| `startingToken` | `query` | `string` | no |
| `status` | `query` | `string` | no |
| `name` | `query` | `string` | no |
| `runGroupId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBatchResponse` | `listBatchResponseSchema` | `src/models/list-batch-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startRunBatch

- **Signature**: `startRunBatch(request?: Runbatch.StartRunBatchRequest, options?: RequestOptions): ApiPromise<StartRunBatchResponse, Runbatch.StartRunBatchError>`
- **Wire**: `POST /runBatch`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartRunBatchResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Runbatch.StartRunBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runbatch.StartRunBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RunBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RunBatchRequest` | `runBatchRequestSchema` | `src/models/run-batch-request.ts` |
| `StartRunBatchResponse` | `startRunBatchResponseSchema` | `src/models/start-run-batch-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

