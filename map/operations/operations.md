<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 3 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAnnotationStoreVersions

- **Signature**: `deleteAnnotationStoreVersions(request: Operations.DeleteAnnotationStoreVersionsRequest, options?: RequestOptions): ApiPromise<DeleteAnnotationStoreVersionsResponse, Operations.DeleteAnnotationStoreVersionsError>`
- **Wire**: `POST /annotationStore/{name}/versions/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAnnotationStoreVersionsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Operations.DeleteAnnotationStoreVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAnnotationStoreVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `force` | `query` | `string` | no |
| `body` | `body` | `AnnotationStoreVersionsDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreVersionsDeleteRequest` | `annotationStoreVersionsDeleteRequestSchema` | `src/models/annotation-store-versions-delete-request.ts` |
| `DeleteAnnotationStoreVersionsResponse` | `deleteAnnotationStoreVersionsResponseSchema` | `src/models/delete-annotation-store-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnnotationStoreVersions

- **Signature**: `listAnnotationStoreVersions(request: Operations.ListAnnotationStoreVersionsRequest, options?: RequestOptions): ApiPromise<ListAnnotationStoreVersionsResponse, Operations.ListAnnotationStoreVersionsError>`
- **Wire**: `POST /annotationStore/{name}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAnnotationStoreVersionsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Operations.ListAnnotationStoreVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAnnotationStoreVersionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `AnnotationStoreVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreVersionsRequest` | `annotationStoreVersionsRequestSchema` | `src/models/annotation-store-versions-request.ts` |
| `ListAnnotationStoreVersionsResponse` | `listAnnotationStoreVersionsResponseSchema` | `src/models/list-annotation-store-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listShares

- **Signature**: `listShares(request?: Operations.ListSharesRequest, options?: RequestOptions): ApiPromise<ListSharesResponse, Operations.ListSharesError>`
- **Wire**: `POST /shares`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSharesResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Operations.ListSharesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSharesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `SharesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SharesRequest` | `sharesRequestSchema` | `src/models/shares-request.ts` |
| `ListSharesResponse` | `listSharesResponseSchema` | `src/models/list-shares-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

