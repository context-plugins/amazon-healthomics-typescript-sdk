<!-- Generated file — do not edit; regenerated with the SDK. -->

# VariantStores — operations

Accessor: `client.variantStores` · Source: `src/resources/variant-stores.ts` · 5 operations · Request and error types: namespace `VariantStores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVariantStore2

- **Signature**: `createVariantStore2(request?: VariantStores.CreateVariantStore2Request, options?: RequestOptions): ApiPromise<CreateVariantStoreResponse, VariantStores.CreateVariantStore2Error>`
- **Wire**: `POST /variantStore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStores.CreateVariantStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStores.CreateVariantStore2Request` (1):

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

### deleteVariantStore2

- **Signature**: `deleteVariantStore2(request: VariantStores.DeleteVariantStore2Request, options?: RequestOptions): ApiPromise<DeleteVariantStoreResponse, VariantStores.DeleteVariantStore2Error>`
- **Wire**: `DELETE /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStores.DeleteVariantStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStores.DeleteVariantStore2Request` (2):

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

### getVariantStore2

- **Signature**: `getVariantStore2(request: VariantStores.GetVariantStore2Request, options?: RequestOptions): ApiPromise<GetVariantStoreResponse, VariantStores.GetVariantStore2Error>`
- **Wire**: `GET /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStores.GetVariantStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStores.GetVariantStore2Request` (1):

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

### listVariantStores

- **Signature**: `listVariantStores(request?: VariantStores.ListVariantStoresRequest, options?: RequestOptions): ApiPromise<ListVariantStoresResponse, VariantStores.ListVariantStoresError>`
- **Wire**: `POST /variantStores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListVariantStoresResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStores.ListVariantStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStores.ListVariantStoresRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `VariantStoresRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VariantStoresRequest` | `variantStoresRequestSchema` | `src/models/variant-stores-request.ts` |
| `ListVariantStoresResponse` | `listVariantStoresResponseSchema` | `src/models/list-variant-stores-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateVariantStore2

- **Signature**: `updateVariantStore2(request: VariantStores.UpdateVariantStore2Request, options?: RequestOptions): ApiPromise<UpdateVariantStoreResponse, VariantStores.UpdateVariantStore2Error>`
- **Wire**: `POST /variantStore/{name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVariantStoreResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `VariantStores.UpdateVariantStore2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VariantStores.UpdateVariantStore2Request` (2):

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

