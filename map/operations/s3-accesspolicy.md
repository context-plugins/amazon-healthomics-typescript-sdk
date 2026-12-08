<!-- Generated file — do not edit; regenerated with the SDK. -->

# S3Accesspolicy — operations

Accessor: `client.s3Accesspolicy` · Source: `src/resources/s3-accesspolicy.ts` · 3 operations · Request and error types: namespace `S3Accesspolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteS3AccessPolicy

- **Signature**: `deleteS3AccessPolicy(request: S3Accesspolicy.DeleteS3AccessPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, S3Accesspolicy.DeleteS3AccessPolicyError>`
- **Wire**: `DELETE /s3accesspolicy/{s3AccessPointArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `S3Accesspolicy.DeleteS3AccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Accesspolicy.DeleteS3AccessPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `s3AccessPointArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getS3AccessPolicy

- **Signature**: `getS3AccessPolicy(request: S3Accesspolicy.GetS3AccessPolicyRequest, options?: RequestOptions): ApiPromise<GetS3AccessPolicyResponse, S3Accesspolicy.GetS3AccessPolicyError>`
- **Wire**: `GET /s3accesspolicy/{s3AccessPointArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetS3AccessPolicyResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `S3Accesspolicy.GetS3AccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Accesspolicy.GetS3AccessPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `s3AccessPointArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetS3AccessPolicyResponse` | `getS3AccessPolicyResponseSchema` | `src/models/get-s3-access-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putS3AccessPolicy

- **Signature**: `putS3AccessPolicy(request: S3Accesspolicy.PutS3AccessPolicyRequest, options?: RequestOptions): ApiPromise<PutS3AccessPolicyResponse, S3Accesspolicy.PutS3AccessPolicyError>`
- **Wire**: `PUT /s3accesspolicy/{s3AccessPointArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutS3AccessPolicyResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `S3Accesspolicy.PutS3AccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notSupportedOperationException"` [405] `NotSupportedOperationException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Accesspolicy.PutS3AccessPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `s3AccessPointArn` | `path` | `string` | yes |
| `body` | `body` | `S3AccesspolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `S3AccesspolicyRequest` | `s3AccesspolicyRequestSchema` | `src/models/s3-accesspolicy-request.ts` |
| `PutS3AccessPolicyResponse` | `putS3AccessPolicyResponseSchema` | `src/models/put-s3-access-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotSupportedOperationException` | `notSupportedOperationExceptionSchema` | `src/models/not-supported-operation-exception.ts` |
| `RequestTimeoutException` | `requestTimeoutExceptionSchema` | `src/models/request-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

