<!-- Generated file — do not edit; regenerated with the SDK. -->

# Referencestore — operations

Accessor: `client.referencestore` · Source: `src/resources/referencestore.ts` · 11 operations · Request and error types: namespace `Referencestore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReferenceStore

- **Signature**: `createReferenceStore(request?: Referencestore.CreateReferenceStoreRequest, options?: RequestOptions): ApiPromise<CreateReferenceStoreResponse, Referencestore.CreateReferenceStoreError>`
- **Wire**: `POST /referencestore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateReferenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.CreateReferenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.CreateReferenceStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReferencestoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferencestoreRequest` | `referencestoreRequestSchema` | `src/models/referencestore-request.ts` |
| `CreateReferenceStoreResponse` | `createReferenceStoreResponseSchema` | `src/models/create-reference-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteReference

- **Signature**: `deleteReference(request: Referencestore.DeleteReferenceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Referencestore.DeleteReferenceError>`
- **Wire**: `DELETE /referencestore/{referenceStoreId}/reference/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.DeleteReferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.DeleteReferenceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `referenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteReferenceStore

- **Signature**: `deleteReferenceStore(request: Referencestore.DeleteReferenceStoreRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Referencestore.DeleteReferenceStoreError>`
- **Wire**: `DELETE /referencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.DeleteReferenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.DeleteReferenceStoreRequest` (1):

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

### getReference

- **Signature**: `getReference(request: Referencestore.GetReferenceRequest, options?: RequestOptions): ApiPromise<GetReferenceResponse, Referencestore.GetReferenceError>`
- **Wire**: `GET /referencestore/{referenceStoreId}/reference/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReferenceResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.GetReferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"rangeNotSatisfiableException"` [416] `RangeNotSatisfiableException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.GetReferenceRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `referenceStoreId` | `path` | — | `string` | yes |
| `partNumber` | `query` | — | `number` | yes |
| `file` | `query` | — | `string` | no |
| `range` | `header` | `Range` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReferenceResponse` | `getReferenceResponseSchema` | `src/models/get-reference-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RangeNotSatisfiableException` | `rangeNotSatisfiableExceptionSchema` | `src/models/range-not-satisfiable-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReferenceImportJob

- **Signature**: `getReferenceImportJob(request: Referencestore.GetReferenceImportJobRequest, options?: RequestOptions): ApiPromise<GetReferenceImportJobResponse, Referencestore.GetReferenceImportJobError>`
- **Wire**: `GET /referencestore/{referenceStoreId}/importjob/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReferenceImportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.GetReferenceImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.GetReferenceImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `referenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReferenceImportJobResponse` | `getReferenceImportJobResponseSchema` | `src/models/get-reference-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReferenceMetadata

- **Signature**: `getReferenceMetadata(request: Referencestore.GetReferenceMetadataRequest, options?: RequestOptions): ApiPromise<GetReferenceMetadataResponse, Referencestore.GetReferenceMetadataError>`
- **Wire**: `GET /referencestore/{referenceStoreId}/reference/{id}/metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReferenceMetadataResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.GetReferenceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.GetReferenceMetadataRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `referenceStoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReferenceMetadataResponse` | `getReferenceMetadataResponseSchema` | `src/models/get-reference-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getReferenceStore

- **Signature**: `getReferenceStore(request: Referencestore.GetReferenceStoreRequest, options?: RequestOptions): ApiPromise<GetReferenceStoreResponse, Referencestore.GetReferenceStoreError>`
- **Wire**: `GET /referencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReferenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.GetReferenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.GetReferenceStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReferenceStoreResponse` | `getReferenceStoreResponseSchema` | `src/models/get-reference-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReferenceImportJobs

- **Signature**: `listReferenceImportJobs(request: Referencestore.ListReferenceImportJobsRequest, options?: RequestOptions): ApiPromise<ListReferenceImportJobsResponse, Referencestore.ListReferenceImportJobsError>`
- **Wire**: `POST /referencestore/{referenceStoreId}/importjobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReferenceImportJobsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.ListReferenceImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.ListReferenceImportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `referenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `ReferencestoreImportjobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferencestoreImportjobsRequest` | `referencestoreImportjobsRequestSchema` | `src/models/referencestore-importjobs-request.ts` |
| `ListReferenceImportJobsResponse` | `listReferenceImportJobsResponseSchema` | `src/models/list-reference-import-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReferenceStores

- **Signature**: `listReferenceStores(request?: Referencestore.ListReferenceStoresRequest, options?: RequestOptions): ApiPromise<ListReferenceStoresResponse, Referencestore.ListReferenceStoresError>`
- **Wire**: `POST /referencestores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReferenceStoresResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.ListReferenceStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.ListReferenceStoresRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `ReferencestoresRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferencestoresRequest` | `referencestoresRequestSchema` | `src/models/referencestores-request.ts` |
| `ListReferenceStoresResponse` | `listReferenceStoresResponseSchema` | `src/models/list-reference-stores-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listReferences

- **Signature**: `listReferences(request: Referencestore.ListReferencesRequest, options?: RequestOptions): ApiPromise<ListReferencesResponse, Referencestore.ListReferencesError>`
- **Wire**: `POST /referencestore/{referenceStoreId}/references`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReferencesResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.ListReferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.ListReferencesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `referenceStoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `ReferencestoreReferencesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferencestoreReferencesRequest` | `referencestoreReferencesRequestSchema` | `src/models/referencestore-references-request.ts` |
| `ListReferencesResponse` | `listReferencesResponseSchema` | `src/models/list-references-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startReferenceImportJob

- **Signature**: `startReferenceImportJob(request: Referencestore.StartReferenceImportJobRequest, options?: RequestOptions): ApiPromise<StartReferenceImportJobResponse, Referencestore.StartReferenceImportJobError>`
- **Wire**: `POST /referencestore/{referenceStoreId}/importjob`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartReferenceImportJobResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestore.StartReferenceImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestore.StartReferenceImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `referenceStoreId` | `path` | `string` | yes |
| `body` | `body` | `ReferencestoreImportjobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferencestoreImportjobRequest` | `referencestoreImportjobRequestSchema` | `src/models/referencestore-importjob-request.ts` |
| `StartReferenceImportJobResponse` | `startReferenceImportJobResponseSchema` | `src/models/start-reference-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

