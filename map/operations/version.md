<!-- Generated file — do not edit; regenerated with the SDK. -->

# Version — operations

Accessor: `client.version` · Source: `src/resources/version.ts` · 10 operations · Request and error types: namespace `Version`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnnotationStoreVersion

- **Signature**: `createAnnotationStoreVersion(request: Version.CreateAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise<CreateAnnotationStoreVersionResponse, Version.CreateAnnotationStoreVersionError>`
- **Wire**: `POST /annotationStore/{name}/version`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAnnotationStoreVersionResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.CreateAnnotationStoreVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.CreateAnnotationStoreVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `body` | `body` | `AnnotationStoreVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreVersionRequest` | `annotationStoreVersionRequestSchema` | `src/models/annotation-store-version-request.ts` |
| `CreateAnnotationStoreVersionResponse` | `createAnnotationStoreVersionResponseSchema` | `src/models/create-annotation-store-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createWorkflowVersion

- **Signature**: `createWorkflowVersion(request: Version.CreateWorkflowVersionRequest, options?: RequestOptions): ApiPromise<CreateWorkflowVersionResponse, Version.CreateWorkflowVersionError>`
- **Wire**: `POST /workflow/{workflowId}/version`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkflowVersionResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.CreateWorkflowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.CreateWorkflowVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `body` | `body` | `WorkflowVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowVersionRequest` | `workflowVersionRequestSchema` | `src/models/workflow-version-request.ts` |
| `CreateWorkflowVersionResponse` | `createWorkflowVersionResponseSchema` | `src/models/create-workflow-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAnnotationStoreVersions2

- **Signature**: `deleteAnnotationStoreVersions2(request: Version.DeleteAnnotationStoreVersions2Request, options?: RequestOptions): ApiPromise<DeleteAnnotationStoreVersionsResponse, Version.DeleteAnnotationStoreVersions2Error>`
- **Wire**: `POST /annotationStore/{name}/versions/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAnnotationStoreVersionsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.DeleteAnnotationStoreVersions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.DeleteAnnotationStoreVersions2Request` (3):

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

### deleteWorkflowVersion

- **Signature**: `deleteWorkflowVersion(request: Version.DeleteWorkflowVersionRequest, options?: RequestOptions): ApiPromise<string, Version.DeleteWorkflowVersionError>`
- **Wire**: `DELETE /workflow/{workflowId}/version/{versionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.DeleteWorkflowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.DeleteWorkflowVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |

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

### getAnnotationStoreVersion

- **Signature**: `getAnnotationStoreVersion(request: Version.GetAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise<GetAnnotationStoreVersionResponse, Version.GetAnnotationStoreVersionError>`
- **Wire**: `GET /annotationStore/{name}/version/{versionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnnotationStoreVersionResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.GetAnnotationStoreVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.GetAnnotationStoreVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnnotationStoreVersionResponse` | `getAnnotationStoreVersionResponseSchema` | `src/models/get-annotation-store-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getWorkflowVersion

- **Signature**: `getWorkflowVersion(request: Version.GetWorkflowVersionRequest, options?: RequestOptions): ApiPromise<GetWorkflowVersionResponse, Version.GetWorkflowVersionError>`
- **Wire**: `GET /workflow/{workflowId}/version/{versionName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkflowVersionResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.GetWorkflowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.GetWorkflowVersionRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `type` | `query` | `string` | no |
| `export` | `query` | `string[]` | no |
| `workflowOwnerId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkflowVersionResponse` | `getWorkflowVersionResponseSchema` | `src/models/get-workflow-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnnotationStoreVersions2

- **Signature**: `listAnnotationStoreVersions2(request: Version.ListAnnotationStoreVersions2Request, options?: RequestOptions): ApiPromise<ListAnnotationStoreVersionsResponse, Version.ListAnnotationStoreVersions2Error>`
- **Wire**: `POST /annotationStore/{name}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAnnotationStoreVersionsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.ListAnnotationStoreVersions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.ListAnnotationStoreVersions2Request` (4):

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

### listWorkflowVersions

- **Signature**: `listWorkflowVersions(request: Version.ListWorkflowVersionsRequest, options?: RequestOptions): ApiPromise<ListWorkflowVersionsResponse, Version.ListWorkflowVersionsError>`
- **Wire**: `GET /workflow/{workflowId}/version`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkflowVersionsResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.ListWorkflowVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.ListWorkflowVersionsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `type` | `query` | `string` | no |
| `workflowOwnerId` | `query` | `string` | no |
| `startingToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkflowVersionsResponse` | `listWorkflowVersionsResponseSchema` | `src/models/list-workflow-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAnnotationStoreVersion

- **Signature**: `updateAnnotationStoreVersion(request: Version.UpdateAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise<UpdateAnnotationStoreVersionResponse, Version.UpdateAnnotationStoreVersionError>`
- **Wire**: `POST /annotationStore/{name}/version/{versionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAnnotationStoreVersionResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.UpdateAnnotationStoreVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.UpdateAnnotationStoreVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `body` | `body` | `AnnotationStoreVersionRequestUpdateAnnotationStoreVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnotationStoreVersionRequestUpdateAnnotationStoreVersion` | `annotationStoreVersionRequestUpdateAnnotationStoreVersionSchema` | `src/models/annotation-store-version-request-update-annotation-store-version.ts` |
| `UpdateAnnotationStoreVersionResponse` | `updateAnnotationStoreVersionResponseSchema` | `src/models/update-annotation-store-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkflowVersion

- **Signature**: `updateWorkflowVersion(request: Version.UpdateWorkflowVersionRequest, options?: RequestOptions): ApiPromise<string, Version.UpdateWorkflowVersionError>`
- **Wire**: `POST /workflow/{workflowId}/version/{versionName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Version.UpdateWorkflowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Version.UpdateWorkflowVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `versionName` | `path` | `string` | yes |
| `body` | `body` | `WorkflowVersionRequestUpdateWorkflowVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowVersionRequestUpdateWorkflowVersion` | `workflowVersionRequestUpdateWorkflowVersionSchema` | `src/models/workflow-version-request-update-workflow-version.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

