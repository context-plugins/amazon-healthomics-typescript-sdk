<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sequencestores — operations

Accessor: `client.sequencestores` · Source: `src/resources/sequencestores.ts` · 5 operations · Request and error types: namespace `Sequencestores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSequenceStore2

- **Signature**: `createSequenceStore2(request?: Sequencestores.CreateSequenceStore2Request, options?: RequestOptions): ApiPromise<CreateSequenceStoreResponse, Sequencestores.CreateSequenceStore2Error>`
- **Wire**: `POST /sequencestore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSequenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestores.CreateSequenceStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestores.CreateSequenceStore2Request` (1):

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

### deleteSequenceStore2

- **Signature**: `deleteSequenceStore2(request: Sequencestores.DeleteSequenceStore2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sequencestores.DeleteSequenceStore2Error>`
- **Wire**: `DELETE /sequencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestores.DeleteSequenceStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestores.DeleteSequenceStore2Request` (1):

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

### getSequenceStore2

- **Signature**: `getSequenceStore2(request: Sequencestores.GetSequenceStore2Request, options?: RequestOptions): ApiPromise<GetSequenceStoreResponse, Sequencestores.GetSequenceStore2Error>`
- **Wire**: `GET /sequencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSequenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestores.GetSequenceStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestores.GetSequenceStore2Request` (1):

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

### listSequenceStores

- **Signature**: `listSequenceStores(request?: Sequencestores.ListSequenceStoresRequest, options?: RequestOptions): ApiPromise<ListSequenceStoresResponse, Sequencestores.ListSequenceStoresError>`
- **Wire**: `POST /sequencestores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSequenceStoresResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestores.ListSequenceStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestores.ListSequenceStoresRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SequencestoresRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoresRequest` | `sequencestoresRequestSchema` | `src/models/sequencestores-request.ts` |
| `ListSequenceStoresResponse` | `listSequenceStoresResponseSchema` | `src/models/list-sequence-stores-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSequenceStore

- **Signature**: `updateSequenceStore(request: Sequencestores.UpdateSequenceStoreRequest, options?: RequestOptions): ApiPromise<UpdateSequenceStoreResponse, Sequencestores.UpdateSequenceStoreError>`
- **Wire**: `PATCH /sequencestore/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSequenceStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Sequencestores.UpdateSequenceStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sequencestores.UpdateSequenceStoreRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `SequencestoreRequestUpdateSequenceStore` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SequencestoreRequestUpdateSequenceStore` | `sequencestoreRequestUpdateSequenceStoreSchema` | `src/models/sequencestore-request-update-sequence-store.ts` |
| `UpdateSequenceStoreResponse` | `updateSequenceStoreResponseSchema` | `src/models/update-sequence-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

