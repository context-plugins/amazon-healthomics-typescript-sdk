<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnnotationStores — operations

Accessor: `client.annotationStores` · Source: `src/resources/annotation-stores.ts` · 5 operations · Request and error types: namespace `AnnotationStores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnnotationStore2

- **Signature**: `createAnnotationStore2(request?: AnnotationStores.CreateAnnotationStore2Request, options?: RequestOptions): ApiPromise<CreateAnnotationStoreResponse, AnnotationStores.CreateAnnotationStore2Error>`
- **Wire**: `POST /annotationStore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStores.CreateAnnotationStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStores.CreateAnnotationStore2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AnnotationStoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreRequest` | `annotationStoreRequestSchema` | `src/models/annotation-store-request.ts` |
| `CreateAnnotationStoreResponse` | `createAnnotationStoreResponseSchema` | `src/models/create-annotation-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAnnotationStore2

- **Signature**: `deleteAnnotationStore2(request: AnnotationStores.DeleteAnnotationStore2Request, options?: RequestOptions): ApiPromise<DeleteAnnotationStoreResponse, AnnotationStores.DeleteAnnotationStore2Error>`
- **Wire**: `DELETE /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStores.DeleteAnnotationStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStores.DeleteAnnotationStore2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `force` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAnnotationStoreResponse` | `deleteAnnotationStoreResponseSchema` | `src/models/delete-annotation-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAnnotationStore2

- **Signature**: `getAnnotationStore2(request: AnnotationStores.GetAnnotationStore2Request, options?: RequestOptions): ApiPromise<GetAnnotationStoreResponse, AnnotationStores.GetAnnotationStore2Error>`
- **Wire**: `GET /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStores.GetAnnotationStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStores.GetAnnotationStore2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnnotationStoreResponse` | `getAnnotationStoreResponseSchema` | `src/models/get-annotation-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnnotationStores

- **Signature**: `listAnnotationStores(request?: AnnotationStores.ListAnnotationStoresRequest, options?: RequestOptions): ApiPromise<ListAnnotationStoresResponse, AnnotationStores.ListAnnotationStoresError>`
- **Wire**: `POST /annotationStores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAnnotationStoresResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStores.ListAnnotationStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStores.ListAnnotationStoresRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `AnnotationStoresRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoresRequest` | `annotationStoresRequestSchema` | `src/models/annotation-stores-request.ts` |
| `ListAnnotationStoresResponse` | `listAnnotationStoresResponseSchema` | `src/models/list-annotation-stores-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAnnotationStore2

- **Signature**: `updateAnnotationStore2(request: AnnotationStores.UpdateAnnotationStore2Request, options?: RequestOptions): ApiPromise<UpdateAnnotationStoreResponse, AnnotationStores.UpdateAnnotationStore2Error>`
- **Wire**: `POST /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStores.UpdateAnnotationStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStores.UpdateAnnotationStore2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `AnnotationStoreRequestUpdateAnnotationStore` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreRequestUpdateAnnotationStore` | `annotationStoreRequestUpdateAnnotationStoreSchema` | `src/models/annotation-store-request-update-annotation-store.ts` |
| `UpdateAnnotationStoreResponse` | `updateAnnotationStoreResponseSchema` | `src/models/update-annotation-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

