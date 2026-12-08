<!-- Generated file — do not edit; regenerated with the SDK. -->

# VariantStore — operations

Accessor: `client.variantStore` · Source: `src/resources/variant-store.ts` · 4 operations · Request and error types: namespace `VariantStore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVariantStore

- **Signature**: `createVariantStore(request?: VariantStore.CreateVariantStoreRequest, options?: RequestOptions): ApiPromise<CreateVariantStoreResponse, VariantStore.CreateVariantStoreError>`
- **Wire**: `POST /variantStore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStore.CreateVariantStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStore.CreateVariantStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VariantStoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VariantStoreRequest` | `variantStoreRequestSchema` | `src/models/variant-store-request.ts` |
| `CreateVariantStoreResponse` | `createVariantStoreResponseSchema` | `src/models/create-variant-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteVariantStore

- **Signature**: `deleteVariantStore(request: VariantStore.DeleteVariantStoreRequest, options?: RequestOptions): ApiPromise<DeleteVariantStoreResponse, VariantStore.DeleteVariantStoreError>`
- **Wire**: `DELETE /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStore.DeleteVariantStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStore.DeleteVariantStoreRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `force` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVariantStoreResponse` | `deleteVariantStoreResponseSchema` | `src/models/delete-variant-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getVariantStore

- **Signature**: `getVariantStore(request: VariantStore.GetVariantStoreRequest, options?: RequestOptions): ApiPromise<GetVariantStoreResponse, VariantStore.GetVariantStoreError>`
- **Wire**: `GET /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStore.GetVariantStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStore.GetVariantStoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVariantStoreResponse` | `getVariantStoreResponseSchema` | `src/models/get-variant-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateVariantStore

- **Signature**: `updateVariantStore(request: VariantStore.UpdateVariantStoreRequest, options?: RequestOptions): ApiPromise<UpdateVariantStoreResponse, VariantStore.UpdateVariantStoreError>`
- **Wire**: `POST /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStore.UpdateVariantStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStore.UpdateVariantStoreRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `VariantStoreRequestUpdateVariantStore` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VariantStoreRequestUpdateVariantStore` | `variantStoreRequestUpdateVariantStoreSchema` | `src/models/variant-store-request-update-variant-store.ts` |
| `UpdateVariantStoreResponse` | `updateVariantStoreResponseSchema` | `src/models/update-variant-store-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

