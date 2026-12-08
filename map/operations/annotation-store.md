<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnnotationStore — operations

Accessor: `client.annotationStore` · Source: `src/resources/annotation-store.ts` · 4 operations · Request and error types: namespace `AnnotationStore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnnotationStore

- **Signature**: `createAnnotationStore(request?: AnnotationStore.CreateAnnotationStoreRequest, options?: RequestOptions): ApiPromise<CreateAnnotationStoreResponse, AnnotationStore.CreateAnnotationStoreError>`
- **Wire**: `POST /annotationStore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStore.CreateAnnotationStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStore.CreateAnnotationStoreRequest` (1):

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

### deleteAnnotationStore

- **Signature**: `deleteAnnotationStore(request: AnnotationStore.DeleteAnnotationStoreRequest, options?: RequestOptions): ApiPromise<DeleteAnnotationStoreResponse, AnnotationStore.DeleteAnnotationStoreError>`
- **Wire**: `DELETE /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStore.DeleteAnnotationStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStore.DeleteAnnotationStoreRequest` (2):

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

### getAnnotationStore

- **Signature**: `getAnnotationStore(request: AnnotationStore.GetAnnotationStoreRequest, options?: RequestOptions): ApiPromise<GetAnnotationStoreResponse, AnnotationStore.GetAnnotationStoreError>`
- **Wire**: `GET /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStore.GetAnnotationStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStore.GetAnnotationStoreRequest` (1):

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

### updateAnnotationStore

- **Signature**: `updateAnnotationStore(request: AnnotationStore.UpdateAnnotationStoreRequest, options?: RequestOptions): ApiPromise<UpdateAnnotationStoreResponse, AnnotationStore.UpdateAnnotationStoreError>`
- **Wire**: `POST /annotationStore/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAnnotationStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `AnnotationStore.UpdateAnnotationStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnnotationStore.UpdateAnnotationStoreRequest` (2):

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

