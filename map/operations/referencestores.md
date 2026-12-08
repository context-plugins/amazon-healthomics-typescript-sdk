<!-- Generated file — do not edit; regenerated with the SDK. -->

# Referencestores — operations

Accessor: `client.referencestores` · Source: `src/resources/referencestores.ts` · 1 operation · Request and error types: namespace `Referencestores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthomics`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listReferenceStores2

- **Signature**: `listReferenceStores2(request?: Referencestores.ListReferenceStores2Request, options?: RequestOptions): ApiPromise<ListReferenceStoresResponse, Referencestores.ListReferenceStores2Error>`
- **Wire**: `POST /referencestores`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReferenceStoresResponse`
- **Error**: `AmazonHealthomicsError` with `kind: "api"`, an instance of `Referencestores.ListReferenceStores2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"requestTimeoutException"` [408] `RequestTimeoutException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Referencestores.ListReferenceStores2Request` (3):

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

