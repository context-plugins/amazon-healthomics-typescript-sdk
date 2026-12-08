# Reference

> Source: [AmazonHealthomicsClient](src/client.ts)

## AnnotationStore

> Source: [AnnotationStore](src/resources/annotation-store.ts)

<details>
<summary><code>createAnnotationStore(request?: AnnotationStore.CreateAnnotationStoreRequest, options?: RequestOptions): ApiPromise&lt;CreateAnnotationStoreResponse, AnnotationStore.CreateAnnotationStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Creates an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStore.createAnnotationStore();
  // TODO: Handle 'response' of type CreateAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStore.CreateAnnotationStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStore.createAnnotationStore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AnnotationStoreRequest](src/models/annotation-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStore.createAnnotationStore(request)`

- **OnSuccess**: <code>[CreateAnnotationStoreResponse](src/models/create-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStore.CreateAnnotationStoreError](src/resources/annotation-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStore.createAnnotationStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAnnotationStoreResponse, AnnotationStore.CreateAnnotationStoreError&gt;</code>, with `result.value` of type <code>[CreateAnnotationStoreResponse](src/models/create-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnnotationStore(request: AnnotationStore.DeleteAnnotationStoreRequest, options?: RequestOptions): ApiPromise&lt;DeleteAnnotationStoreResponse, AnnotationStore.DeleteAnnotationStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Deletes an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStore.deleteAnnotationStore({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStore.DeleteAnnotationStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStore
  .deleteAnnotationStore({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |
| <code>force?</code> | <code>string</code> | Whether to force deletion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStore.deleteAnnotationStore(request)`

- **OnSuccess**: <code>[DeleteAnnotationStoreResponse](src/models/delete-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStore.DeleteAnnotationStoreError](src/resources/annotation-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStore.deleteAnnotationStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAnnotationStoreResponse, AnnotationStore.DeleteAnnotationStoreError&gt;</code>, with `result.value` of type <code>[DeleteAnnotationStoreResponse](src/models/delete-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnnotationStore(request: AnnotationStore.GetAnnotationStoreRequest, options?: RequestOptions): ApiPromise&lt;GetAnnotationStoreResponse, AnnotationStore.GetAnnotationStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStore.getAnnotationStore({ name: "some example string" });
  // TODO: Handle 'response' of type GetAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStore.GetAnnotationStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStore.getAnnotationStore({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStore.getAnnotationStore(request)`

- **OnSuccess**: <code>[GetAnnotationStoreResponse](src/models/get-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStore.GetAnnotationStoreError](src/resources/annotation-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStore.getAnnotationStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnnotationStoreResponse, AnnotationStore.GetAnnotationStoreError&gt;</code>, with `result.value` of type <code>[GetAnnotationStoreResponse](src/models/get-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnnotationStore(request: AnnotationStore.UpdateAnnotationStoreRequest, options?: RequestOptions): ApiPromise&lt;UpdateAnnotationStoreResponse, AnnotationStore.UpdateAnnotationStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Updates an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStore.updateAnnotationStore({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStore.UpdateAnnotationStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStore
  .updateAnnotationStore({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A name for the store. |
| <code>body?</code> | <code>[AnnotationStoreRequestUpdateAnnotationStore](src/models/annotation-store-request-update-annotation-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStore.updateAnnotationStore(request)`

- **OnSuccess**: <code>[UpdateAnnotationStoreResponse](src/models/update-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStore.UpdateAnnotationStoreError](src/resources/annotation-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStore.updateAnnotationStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAnnotationStoreResponse, AnnotationStore.UpdateAnnotationStoreError&gt;</code>, with `result.value` of type <code>[UpdateAnnotationStoreResponse](src/models/update-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnnotationStores

> Source: [AnnotationStores](src/resources/annotation-stores.ts)

<details>
<summary><code>createAnnotationStore2(request?: AnnotationStores.CreateAnnotationStore2Request, options?: RequestOptions): ApiPromise&lt;CreateAnnotationStoreResponse, AnnotationStores.CreateAnnotationStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Creates an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStores.createAnnotationStore2();
  // TODO: Handle 'response' of type CreateAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStores.CreateAnnotationStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStores.createAnnotationStore2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AnnotationStoreRequest](src/models/annotation-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStores.createAnnotationStore2(request)`

- **OnSuccess**: <code>[CreateAnnotationStoreResponse](src/models/create-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStores.CreateAnnotationStore2Error](src/resources/annotation-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStores.createAnnotationStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAnnotationStoreResponse, AnnotationStores.CreateAnnotationStore2Error&gt;</code>, with `result.value` of type <code>[CreateAnnotationStoreResponse](src/models/create-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnnotationStore2(request: AnnotationStores.DeleteAnnotationStore2Request, options?: RequestOptions): ApiPromise&lt;DeleteAnnotationStoreResponse, AnnotationStores.DeleteAnnotationStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Deletes an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStores.deleteAnnotationStore2({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStores.DeleteAnnotationStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStores
  .deleteAnnotationStore2({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |
| <code>force?</code> | <code>string</code> | Whether to force deletion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStores.deleteAnnotationStore2(request)`

- **OnSuccess**: <code>[DeleteAnnotationStoreResponse](src/models/delete-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStores.DeleteAnnotationStore2Error](src/resources/annotation-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStores.deleteAnnotationStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAnnotationStoreResponse, AnnotationStores.DeleteAnnotationStore2Error&gt;</code>, with `result.value` of type <code>[DeleteAnnotationStoreResponse](src/models/delete-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnnotationStore2(request: AnnotationStores.GetAnnotationStore2Request, options?: RequestOptions): ApiPromise&lt;GetAnnotationStoreResponse, AnnotationStores.GetAnnotationStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStores.getAnnotationStore2({ name: "some example string" });
  // TODO: Handle 'response' of type GetAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStores.GetAnnotationStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStores
  .getAnnotationStore2({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStores.getAnnotationStore2(request)`

- **OnSuccess**: <code>[GetAnnotationStoreResponse](src/models/get-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStores.GetAnnotationStore2Error](src/resources/annotation-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStores.getAnnotationStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnnotationStoreResponse, AnnotationStores.GetAnnotationStore2Error&gt;</code>, with `result.value` of type <code>[GetAnnotationStoreResponse](src/models/get-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnnotationStores(request?: AnnotationStores.ListAnnotationStoresRequest, options?: RequestOptions): ApiPromise&lt;ListAnnotationStoresResponse, AnnotationStores.ListAnnotationStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Retrieves a list of annotation stores.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStores.listAnnotationStores();
  // TODO: Handle 'response' of type ListAnnotationStoresResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStores.ListAnnotationStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStores.listAnnotationStores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnnotationStoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of stores to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[AnnotationStoresRequest](src/models/annotation-stores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStores.listAnnotationStores(request)`

- **OnSuccess**: <code>[ListAnnotationStoresResponse](src/models/list-annotation-stores-response.ts)</code>
- **OnError**: throws <code>[AnnotationStores.ListAnnotationStoresError](src/resources/annotation-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStores.listAnnotationStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnnotationStoresResponse, AnnotationStores.ListAnnotationStoresError&gt;</code>, with `result.value` of type <code>[ListAnnotationStoresResponse](src/models/list-annotation-stores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnnotationStore2(request: AnnotationStores.UpdateAnnotationStore2Request, options?: RequestOptions): ApiPromise&lt;UpdateAnnotationStoreResponse, AnnotationStores.UpdateAnnotationStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Updates an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.annotationStores.updateAnnotationStore2({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateAnnotationStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type AnnotationStores.UpdateAnnotationStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.annotationStores
  .updateAnnotationStore2({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAnnotationStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A name for the store. |
| <code>body?</code> | <code>[AnnotationStoreRequestUpdateAnnotationStore](src/models/annotation-store-request-update-annotation-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.annotationStores.updateAnnotationStore2(request)`

- **OnSuccess**: <code>[UpdateAnnotationStoreResponse](src/models/update-annotation-store-response.ts)</code>
- **OnError**: throws <code>[AnnotationStores.UpdateAnnotationStore2Error](src/resources/annotation-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.annotationStores.updateAnnotationStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAnnotationStoreResponse, AnnotationStores.UpdateAnnotationStore2Error&gt;</code>, with `result.value` of type <code>[UpdateAnnotationStoreResponse](src/models/update-annotation-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Configuration

> Source: [Configuration](src/resources/configuration.ts)

<details>
<summary><code>createConfiguration(request?: Configuration.CreateConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CreateConfigurationResponse, Configuration.CreateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.createConfiguration();
  // TODO: Handle 'response' of type CreateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.CreateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.createConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigurationRequest](src/models/configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.createConfiguration(request)`

- **OnSuccess**: <code>[CreateConfigurationResponse](src/models/create-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.CreateConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.createConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfigurationResponse, Configuration.CreateConfigurationError&gt;</code>, with `result.value` of type <code>[CreateConfigurationResponse](src/models/create-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguration(request: Configuration.DeleteConfigurationRequest, options?: RequestOptions): ApiPromise&lt;string, Configuration.DeleteConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.deleteConfiguration({ name: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Configuration.DeleteConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.deleteConfiguration({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | Configuration name to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.deleteConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Configuration.DeleteConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.deleteConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Configuration.DeleteConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguration(request: Configuration.GetConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetConfigurationResponse, Configuration.GetConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve configuration details for specified name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.getConfiguration({ name: "some example string" });
  // TODO: Handle 'response' of type GetConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.GetConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.getConfiguration({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | Configuration name to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.getConfiguration(request)`

- **OnSuccess**: <code>[GetConfigurationResponse](src/models/get-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.GetConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.getConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfigurationResponse, Configuration.GetConfigurationError&gt;</code>, with `result.value` of type <code>[GetConfigurationResponse](src/models/get-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfigurations(request?: Configuration.ListConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListConfigurationsResponse, Configuration.ListConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all configurations for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.listConfigurations();
  // TODO: Handle 'response' of type ListConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.ListConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.listConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of results to return. |
| <code>startingToken?</code> | <code>string</code> | Pagination token for retrieving next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.listConfigurations(request)`

- **OnSuccess**: <code>[ListConfigurationsResponse](src/models/list-configurations-response.ts)</code>
- **OnError**: throws <code>[Configuration.ListConfigurationsError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.listConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConfigurationsResponse, Configuration.ListConfigurationsError&gt;</code>, with `result.value` of type <code>[ListConfigurationsResponse](src/models/list-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Import

> Source: [Import](src/resources/import.ts)

<details>
<summary><code>cancelAnnotationImportJob(request: Import.CancelAnnotationImportJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Import.CancelAnnotationImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Cancels an annotation import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.cancelAnnotationImportJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Import.CancelAnnotationImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.cancelAnnotationImportJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The job's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.cancelAnnotationImportJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Import.CancelAnnotationImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.cancelAnnotationImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Import.CancelAnnotationImportJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelVariantImportJob(request: Import.CancelVariantImportJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Import.CancelVariantImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Cancels a variant import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.cancelVariantImportJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Import.CancelVariantImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.cancelVariantImportJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The job's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.cancelVariantImportJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Import.CancelVariantImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.cancelVariantImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Import.CancelVariantImportJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnnotationImportJob(request: Import.GetAnnotationImportJobRequest, options?: RequestOptions): ApiPromise&lt;GetAnnotationImportResponse, Import.GetAnnotationImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about an annotation import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.getAnnotationImportJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type GetAnnotationImportResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.GetAnnotationImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.getAnnotationImportJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnnotationImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The job's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.getAnnotationImportJob(request)`

- **OnSuccess**: <code>[GetAnnotationImportResponse](src/models/get-annotation-import-response.ts)</code>
- **OnError**: throws <code>[Import.GetAnnotationImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.getAnnotationImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnnotationImportResponse, Import.GetAnnotationImportJobError&gt;</code>, with `result.value` of type <code>[GetAnnotationImportResponse](src/models/get-annotation-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVariantImportJob(request: Import.GetVariantImportJobRequest, options?: RequestOptions): ApiPromise&lt;GetVariantImportResponse, Import.GetVariantImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about a variant import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.getVariantImportJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type GetVariantImportResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.GetVariantImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.getVariantImportJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVariantImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The job's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.getVariantImportJob(request)`

- **OnSuccess**: <code>[GetVariantImportResponse](src/models/get-variant-import-response.ts)</code>
- **OnError**: throws <code>[Import.GetVariantImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.getVariantImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVariantImportResponse, Import.GetVariantImportJobError&gt;</code>, with `result.value` of type <code>[GetVariantImportResponse](src/models/get-variant-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnnotationImportJobs(request?: Import.ListAnnotationImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListAnnotationImportJobsResponse, Import.ListAnnotationImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Retrieves a list of annotation import jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.listAnnotationImportJobs();
  // TODO: Handle 'response' of type ListAnnotationImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.ListAnnotationImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.listAnnotationImportJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnnotationImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specifies the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ImportAnnotationsRequest](src/models/import-annotations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.listAnnotationImportJobs(request)`

- **OnSuccess**: <code>[ListAnnotationImportJobsResponse](src/models/list-annotation-import-jobs-response.ts)</code>
- **OnError**: throws <code>[Import.ListAnnotationImportJobsError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.listAnnotationImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnnotationImportJobsResponse, Import.ListAnnotationImportJobsError&gt;</code>, with `result.value` of type <code>[ListAnnotationImportJobsResponse](src/models/list-annotation-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVariantImportJobs(request?: Import.ListVariantImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListVariantImportJobsResponse, Import.ListVariantImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Retrieves a list of variant import jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.listVariantImportJobs();
  // TODO: Handle 'response' of type ListVariantImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.ListVariantImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.listVariantImportJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVariantImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of import jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ImportVariantsRequest](src/models/import-variants-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.listVariantImportJobs(request)`

- **OnSuccess**: <code>[ListVariantImportJobsResponse](src/models/list-variant-import-jobs-response.ts)</code>
- **OnError**: throws <code>[Import.ListVariantImportJobsError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.listVariantImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVariantImportJobsResponse, Import.ListVariantImportJobsError&gt;</code>, with `result.value` of type <code>[ListVariantImportJobsResponse](src/models/list-variant-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAnnotationImportJob(request?: Import.StartAnnotationImportJobRequest, options?: RequestOptions): ApiPromise&lt;StartAnnotationImportResponse, Import.StartAnnotationImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Starts an annotation import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.startAnnotationImportJob();
  // TODO: Handle 'response' of type StartAnnotationImportResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.StartAnnotationImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.startAnnotationImportJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartAnnotationImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportAnnotationRequest](src/models/import-annotation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.startAnnotationImportJob(request)`

- **OnSuccess**: <code>[StartAnnotationImportResponse](src/models/start-annotation-import-response.ts)</code>
- **OnError**: throws <code>[Import.StartAnnotationImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.startAnnotationImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartAnnotationImportResponse, Import.StartAnnotationImportJobError&gt;</code>, with `result.value` of type <code>[StartAnnotationImportResponse](src/models/start-annotation-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startVariantImportJob(request?: Import.StartVariantImportJobRequest, options?: RequestOptions): ApiPromise&lt;StartVariantImportResponse, Import.StartVariantImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Starts a variant import job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.import.startVariantImportJob();
  // TODO: Handle 'response' of type StartVariantImportResponse
} catch (err) {
  // TODO: Handle 'err' of type Import.StartVariantImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import.startVariantImportJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartVariantImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportVariantRequest](src/models/import-variant-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.startVariantImportJob(request)`

- **OnSuccess**: <code>[StartVariantImportResponse](src/models/start-variant-import-response.ts)</code>
- **OnError**: throws <code>[Import.StartVariantImportJobError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.startVariantImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartVariantImportResponse, Import.StartVariantImportJobError&gt;</code>, with `result.value` of type <code>[StartVariantImportResponse](src/models/start-variant-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>deleteAnnotationStoreVersions(request: Operations.DeleteAnnotationStoreVersionsRequest, options?: RequestOptions): ApiPromise&lt;DeleteAnnotationStoreVersionsResponse, Operations.DeleteAnnotationStoreVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or multiple versions of an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteAnnotationStoreVersions({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteAnnotationStoreVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAnnotationStoreVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteAnnotationStoreVersions({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAnnotationStoreVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the annotation store from which versions are being deleted. |
| <code>force?</code> | <code>string</code> | Forces the deletion of an annotation store version when imports are in-progress.. |
| <code>body?</code> | <code>[AnnotationStoreVersionsDeleteRequest](src/models/annotation-store-versions-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAnnotationStoreVersions(request)`

- **OnSuccess**: <code>[DeleteAnnotationStoreVersionsResponse](src/models/delete-annotation-store-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteAnnotationStoreVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAnnotationStoreVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAnnotationStoreVersionsResponse, Operations.DeleteAnnotationStoreVersionsError&gt;</code>, with `result.value` of type <code>[DeleteAnnotationStoreVersionsResponse](src/models/delete-annotation-store-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnnotationStoreVersions(request: Operations.ListAnnotationStoreVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListAnnotationStoreVersionsResponse, Operations.ListAnnotationStoreVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAnnotationStoreVersions({ name: "some example string" });
  // TODO: Handle 'response' of type ListAnnotationStoreVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAnnotationStoreVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAnnotationStoreVersions({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnnotationStoreVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of an annotation store. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of annotation store versions to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specifies the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[AnnotationStoreVersionsRequest](src/models/annotation-store-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAnnotationStoreVersions(request)`

- **OnSuccess**: <code>[ListAnnotationStoreVersionsResponse](src/models/list-annotation-store-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAnnotationStoreVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAnnotationStoreVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnnotationStoreVersionsResponse, Operations.ListAnnotationStoreVersionsError&gt;</code>, with `result.value` of type <code>[ListAnnotationStoreVersionsResponse](src/models/list-annotation-store-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShares(request?: Operations.ListSharesRequest, options?: RequestOptions): ApiPromise&lt;ListSharesResponse, Operations.ListSharesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource shares associated with an account. Use the filter parameter to retrieve a specific subset of the shares.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listShares();
  // TODO: Handle 'response' of type ListSharesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSharesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listShares().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSharesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to get the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of shares to return in one page of results. |
| <code>body?</code> | <code>[SharesRequest](src/models/shares-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listShares(request)`

- **OnSuccess**: <code>[ListSharesResponse](src/models/list-shares-response.ts)</code>
- **OnError**: throws <code>[Operations.ListSharesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listShares(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSharesResponse, Operations.ListSharesError&gt;</code>, with `result.value` of type <code>[ListSharesResponse](src/models/list-shares-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Referencestore

> Source: [Referencestore](src/resources/referencestore.ts)

<details>
<summary><code>createReferenceStore(request?: Referencestore.CreateReferenceStoreRequest, options?: RequestOptions): ApiPromise&lt;CreateReferenceStoreResponse, Referencestore.CreateReferenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a reference store and returns metadata in JSON format. Reference stores are used to store reference genomes in FASTA format. A reference store is created when the first reference genome is imported. To import additional reference genomes from an Amazon S3 bucket, use the StartReferenceImportJob API operation. For more information, see Creating a HealthOmics reference store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.createReferenceStore();
  // TODO: Handle 'response' of type CreateReferenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.CreateReferenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore.createReferenceStore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateReferenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReferencestoreRequest](src/models/referencestore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.createReferenceStore(request)`

- **OnSuccess**: <code>[CreateReferenceStoreResponse](src/models/create-reference-store-response.ts)</code>
- **OnError**: throws <code>[Referencestore.CreateReferenceStoreError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.createReferenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateReferenceStoreResponse, Referencestore.CreateReferenceStoreError&gt;</code>, with `result.value` of type <code>[CreateReferenceStoreResponse](src/models/create-reference-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReference(request: Referencestore.DeleteReferenceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Referencestore.DeleteReferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a reference genome and returns a response with no body if the operation is successful. The read set associated with the reference genome must first be deleted before deleting the reference genome. After the reference genome is deleted, you can delete the reference store using the DeleteReferenceStore API operation. For more information, see Deleting HealthOmics reference and sequence stores in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.deleteReference({
    id: "some example string",
    referenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.DeleteReferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .deleteReference({ id: "some example string", referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The reference's ID. |
| <code>referenceStoreId</code> | <code>string</code> | The reference's store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.deleteReference(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Referencestore.DeleteReferenceError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.deleteReference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Referencestore.DeleteReferenceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReferenceStore(request: Referencestore.DeleteReferenceStoreRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Referencestore.DeleteReferenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a reference store and returns a response with no body if the operation is successful. You can only delete a reference store when it does not contain any reference genomes. To empty a reference store, use DeleteReference. For more information about your workflow status, see Deleting HealthOmics reference and sequence stores in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.deleteReferenceStore({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.DeleteReferenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore.deleteReferenceStore({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.deleteReferenceStore(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Referencestore.DeleteReferenceStoreError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.deleteReferenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Referencestore.DeleteReferenceStoreError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReference(request: Referencestore.GetReferenceRequest, options?: RequestOptions): ApiPromise&lt;GetReferenceResponse, Referencestore.GetReferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads parts of data from a reference genome and returns the reference file in the same format that it was uploaded. For more information, see Creating a HealthOmics reference store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.getReference({
    id: "some example string",
    referenceStoreId: "some example string",
    partNumber: 1,
  });
  // TODO: Handle 'response' of type GetReferenceResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.GetReferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .getReference({ id: "some example string", referenceStoreId: "some example string", partNumber: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReferenceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The reference's ID. |
| <code>referenceStoreId</code> | <code>string</code> | The reference's store ID. |
| <code>partNumber</code> | <code>number</code> | The part number to retrieve. |
| <code>file?</code> | <code>string</code> | The file to retrieve. |
| <code>range?</code> | <code>string</code> | The range to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.getReference(request)`

- **OnSuccess**: <code>[GetReferenceResponse](src/models/get-reference-response.ts)</code>
- **OnError**: throws <code>[Referencestore.GetReferenceError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.getReference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReferenceResponse, Referencestore.GetReferenceError&gt;</code>, with `result.value` of type <code>[GetReferenceResponse](src/models/get-reference-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReferenceImportJob(request: Referencestore.GetReferenceImportJobRequest, options?: RequestOptions): ApiPromise&lt;GetReferenceImportJobResponse, Referencestore.GetReferenceImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Monitors the status of a reference import job. This operation can be called after calling the StartReferenceImportJob operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.getReferenceImportJob({
    id: "some example string",
    referenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type GetReferenceImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.GetReferenceImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .getReferenceImportJob({ id: "some example string", referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReferenceImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The job's ID. |
| <code>referenceStoreId</code> | <code>string</code> | The job's reference store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.getReferenceImportJob(request)`

- **OnSuccess**: <code>[GetReferenceImportJobResponse](src/models/get-reference-import-job-response.ts)</code>
- **OnError**: throws <code>[Referencestore.GetReferenceImportJobError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.getReferenceImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReferenceImportJobResponse, Referencestore.GetReferenceImportJobError&gt;</code>, with `result.value` of type <code>[GetReferenceImportJobResponse](src/models/get-reference-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReferenceMetadata(request: Referencestore.GetReferenceMetadataRequest, options?: RequestOptions): ApiPromise&lt;GetReferenceMetadataResponse, Referencestore.GetReferenceMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a reference genome. This operation returns the number of parts, part size, and MD5 of an entire file. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.getReferenceMetadata({
    id: "some example string",
    referenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type GetReferenceMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.GetReferenceMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .getReferenceMetadata({ id: "some example string", referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReferenceMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The reference's ID. |
| <code>referenceStoreId</code> | <code>string</code> | The reference's reference store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.getReferenceMetadata(request)`

- **OnSuccess**: <code>[GetReferenceMetadataResponse](src/models/get-reference-metadata-response.ts)</code>
- **OnError**: throws <code>[Referencestore.GetReferenceMetadataError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.getReferenceMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReferenceMetadataResponse, Referencestore.GetReferenceMetadataError&gt;</code>, with `result.value` of type <code>[GetReferenceMetadataResponse](src/models/get-reference-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReferenceStore(request: Referencestore.GetReferenceStoreRequest, options?: RequestOptions): ApiPromise&lt;GetReferenceStoreResponse, Referencestore.GetReferenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a reference store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.getReferenceStore({ id: "some example string" });
  // TODO: Handle 'response' of type GetReferenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.GetReferenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore.getReferenceStore({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReferenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.getReferenceStore(request)`

- **OnSuccess**: <code>[GetReferenceStoreResponse](src/models/get-reference-store-response.ts)</code>
- **OnError**: throws <code>[Referencestore.GetReferenceStoreError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.getReferenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReferenceStoreResponse, Referencestore.GetReferenceStoreError&gt;</code>, with `result.value` of type <code>[GetReferenceStoreResponse](src/models/get-reference-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReferenceImportJobs(request: Referencestore.ListReferenceImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListReferenceImportJobsResponse, Referencestore.ListReferenceImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata of one or more reference import jobs for a reference store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.listReferenceImportJobs({
    referenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListReferenceImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.ListReferenceImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .listReferenceImportJobs({ referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReferenceImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>referenceStoreId</code> | <code>string</code> | The job's reference store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ReferencestoreImportjobsRequest](src/models/referencestore-importjobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.listReferenceImportJobs(request)`

- **OnSuccess**: <code>[ListReferenceImportJobsResponse](src/models/list-reference-import-jobs-response.ts)</code>
- **OnError**: throws <code>[Referencestore.ListReferenceImportJobsError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.listReferenceImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReferenceImportJobsResponse, Referencestore.ListReferenceImportJobsError&gt;</code>, with `result.value` of type <code>[ListReferenceImportJobsResponse](src/models/list-reference-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReferenceStores(request?: Referencestore.ListReferenceStoresRequest, options?: RequestOptions): ApiPromise&lt;ListReferenceStoresResponse, Referencestore.ListReferenceStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of reference stores linked to your account and returns their metadata in JSON format. For more information, see Creating a reference store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.listReferenceStores();
  // TODO: Handle 'response' of type ListReferenceStoresResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.ListReferenceStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore.listReferenceStores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReferenceStoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of stores to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ReferencestoresRequest](src/models/referencestores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.listReferenceStores(request)`

- **OnSuccess**: <code>[ListReferenceStoresResponse](src/models/list-reference-stores-response.ts)</code>
- **OnError**: throws <code>[Referencestore.ListReferenceStoresError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.listReferenceStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReferenceStoresResponse, Referencestore.ListReferenceStoresError&gt;</code>, with `result.value` of type <code>[ListReferenceStoresResponse](src/models/list-reference-stores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReferences(request: Referencestore.ListReferencesRequest, options?: RequestOptions): ApiPromise&lt;ListReferencesResponse, Referencestore.ListReferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata of one or more reference genomes in a reference store. For more information, see Creating a reference store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.listReferences({ referenceStoreId: "some example string" });
  // TODO: Handle 'response' of type ListReferencesResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.ListReferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .listReferences({ referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReferencesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>referenceStoreId</code> | <code>string</code> | The references' reference store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of references to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ReferencestoreReferencesRequest](src/models/referencestore-references-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.listReferences(request)`

- **OnSuccess**: <code>[ListReferencesResponse](src/models/list-references-response.ts)</code>
- **OnError**: throws <code>[Referencestore.ListReferencesError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.listReferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReferencesResponse, Referencestore.ListReferencesError&gt;</code>, with `result.value` of type <code>[ListReferencesResponse](src/models/list-references-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReferenceImportJob(request: Referencestore.StartReferenceImportJobRequest, options?: RequestOptions): ApiPromise&lt;StartReferenceImportJobResponse, Referencestore.StartReferenceImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a reference genome from Amazon S3 into a specified reference store. You can have multiple reference genomes in a reference store. You can only import reference genomes one at a time into each reference store. Monitor the status of your reference import job by using the GetReferenceImportJob API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestore.startReferenceImportJob({
    referenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type StartReferenceImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestore.StartReferenceImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestore
  .startReferenceImportJob({ referenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartReferenceImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>referenceStoreId</code> | <code>string</code> | The job's reference store ID. |
| <code>body?</code> | <code>[ReferencestoreImportjobRequest](src/models/referencestore-importjob-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestore.startReferenceImportJob(request)`

- **OnSuccess**: <code>[StartReferenceImportJobResponse](src/models/start-reference-import-job-response.ts)</code>
- **OnError**: throws <code>[Referencestore.StartReferenceImportJobError](src/resources/referencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestore.startReferenceImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartReferenceImportJobResponse, Referencestore.StartReferenceImportJobError&gt;</code>, with `result.value` of type <code>[StartReferenceImportJobResponse](src/models/start-reference-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Referencestores

> Source: [Referencestores](src/resources/referencestores.ts)

<details>
<summary><code>listReferenceStores2(request?: Referencestores.ListReferenceStores2Request, options?: RequestOptions): ApiPromise&lt;ListReferenceStoresResponse, Referencestores.ListReferenceStores2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of reference stores linked to your account and returns their metadata in JSON format. For more information, see Creating a reference store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.referencestores.listReferenceStores2();
  // TODO: Handle 'response' of type ListReferenceStoresResponse
} catch (err) {
  // TODO: Handle 'err' of type Referencestores.ListReferenceStores2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.referencestores.listReferenceStores2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReferenceStoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of stores to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[ReferencestoresRequest](src/models/referencestores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.referencestores.listReferenceStores2(request)`

- **OnSuccess**: <code>[ListReferenceStoresResponse](src/models/list-reference-stores-response.ts)</code>
- **OnError**: throws <code>[Referencestores.ListReferenceStores2Error](src/resources/referencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.referencestores.listReferenceStores2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReferenceStoresResponse, Referencestores.ListReferenceStores2Error&gt;</code>, with `result.value` of type <code>[ListReferenceStoresResponse](src/models/list-reference-stores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Run

> Source: [Run](src/resources/run.ts)

<details>
<summary><code>cancelRun(request: Run.CancelRunRequest, options?: RequestOptions): ApiPromise&lt;string, Run.CancelRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a run using its ID and returns a response with no body if the operation is successful. To confirm that the run has been cancelled, use the ListRuns API operation to check that it is no longer listed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.cancelRun({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Run.CancelRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.cancelRun({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The run's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.cancelRun(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Run.CancelRunError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.cancelRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Run.CancelRunError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRun(request: Run.DeleteRunRequest, options?: RequestOptions): ApiPromise&lt;string, Run.DeleteRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a run and returns a response with no body if the operation is successful. You can only delete a run that has reached a COMPLETED, FAILED, or CANCELLED stage. A completed run has delivered an output, or was cancelled and resulted in no output. When you delete a run, only the metadata associated with the run is deleted. The run outputs remain in Amazon S3 and logs remain in CloudWatch. To verify that the workflow is deleted: Use ListRuns to confirm the workflow no longer appears in the list. Use GetRun to verify the workflow cannot be found.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.deleteRun({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Run.DeleteRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.deleteRun({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The run's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.deleteRun(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Run.DeleteRunError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.deleteRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Run.DeleteRunError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRun(request: Run.GetRunRequest, options?: RequestOptions): ApiPromise&lt;GetRunResponse, Run.GetRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about a specific run using its ID. Amazon Web Services HealthOmics stores a configurable number of runs, as determined by service limits, that are available to the console and API. If GetRun does not return the requested run, you can find all run logs in the CloudWatch logs. For more information about viewing the run logs, see CloudWatch logs in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.getRun({ id: "some example string" });
  // TODO: Handle 'response' of type GetRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.GetRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.getRun({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The run's ID. |
| <code>export?</code> | <code>string[]</code> | The run's export format. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.getRun(request)`

- **OnSuccess**: <code>[GetRunResponse](src/models/get-run-response.ts)</code>
- **OnError**: throws <code>[Run.GetRunError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.getRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRunResponse, Run.GetRunError&gt;</code>, with `result.value` of type <code>[GetRunResponse](src/models/get-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRunTask(request: Run.GetRunTaskRequest, options?: RequestOptions): ApiPromise&lt;GetRunTaskResponse, Run.GetRunTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about a run task using its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.getRunTask({ id: "some example string", taskId: "some example string" });
  // TODO: Handle 'response' of type GetRunTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.GetRunTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run
  .getRunTask({ id: "some example string", taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRunTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The workflow run ID. |
| <code>taskId</code> | <code>string</code> | The task's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.getRunTask(request)`

- **OnSuccess**: <code>[GetRunTaskResponse](src/models/get-run-task-response.ts)</code>
- **OnError**: throws <code>[Run.GetRunTaskError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.getRunTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRunTaskResponse, Run.GetRunTaskError&gt;</code>, with `result.value` of type <code>[GetRunTaskResponse](src/models/get-run-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRunTasks(request: Run.ListRunTasksRequest, options?: RequestOptions): ApiPromise&lt;ListRunTasksResponse, Run.ListRunTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tasks and status information within their specified run. Use this operation to monitor runs and to identify which specific tasks have failed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.listRunTasks({ id: "some example string" });
  // TODO: Handle 'response' of type ListRunTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.ListRunTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.listRunTasks({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRunTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The run's ID. |
| <code>status?</code> | <code>string</code> | Filter the list by status. |
| <code>startingToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of run tasks to return in one page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.listRunTasks(request)`

- **OnSuccess**: <code>[ListRunTasksResponse](src/models/list-run-tasks-response.ts)</code>
- **OnError**: throws <code>[Run.ListRunTasksError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.listRunTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRunTasksResponse, Run.ListRunTasksError&gt;</code>, with `result.value` of type <code>[ListRunTasksResponse](src/models/list-run-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuns(request?: Run.ListRunsRequest, options?: RequestOptions): ApiPromise&lt;ListRunsResponse, Run.ListRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of runs and returns each run's metadata and status. Amazon Web Services HealthOmics stores a configurable number of runs, as determined by service limits, that are available to the console and API. If the ListRuns response doesn't include specific runs that you expected, you can find all run logs in the CloudWatch logs. For more information about viewing the run logs, see CloudWatch logs in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.listRuns();
  // TODO: Handle 'response' of type ListRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.ListRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.listRuns().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name?</code> | <code>string</code> | Filter the list by run name. |
| <code>runGroupId?</code> | <code>string</code> | Filter the list by run group ID. |
| <code>batchId?</code> | <code>string</code> | Filter by batch ID. |
| <code>startingToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of runs to return in one page of results. |
| <code>status?</code> | <code>string</code> | The status of a run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.listRuns(request)`

- **OnSuccess**: <code>[ListRunsResponse](src/models/list-runs-response.ts)</code>
- **OnError**: throws <code>[Run.ListRunsError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.listRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRunsResponse, Run.ListRunsError&gt;</code>, with `result.value` of type <code>[ListRunsResponse](src/models/list-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRunsInBatch(request: Run.ListRunsInBatchRequest, options?: RequestOptions): ApiPromise&lt;ListRunsInBatchResponse, Run.ListRunsInBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of individual workflow runs within a specific batch. Use this operation to map each runSettingId to its HealthOmics-generated runId, and to check the submission status of each run. Only one filter per call is supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.listRunsInBatch({ batchId: "some example string" });
  // TODO: Handle 'response' of type ListRunsInBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.ListRunsInBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.listRunsInBatch({ batchId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRunsInBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>batchId</code> | <code>string</code> | The identifier portion of the run batch ARN. |
| <code>maxItems?</code> | <code>number</code> | The maximum number of runs to return. |
| <code>startingToken?</code> | <code>string</code> | A pagination token returned from a prior ListRunsInBatch call. |
| <code>submissionStatus?</code> | <code>string</code> | Filter runs by submission status. |
| <code>runSettingId?</code> | <code>string</code> | Filter runs by the customer-provided run setting ID. |
| <code>runId?</code> | <code>string</code> | Filter runs by the HealthOmics-generated run ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.listRunsInBatch(request)`

- **OnSuccess**: <code>[ListRunsInBatchResponse](src/models/list-runs-in-batch-response.ts)</code>
- **OnError**: throws <code>[Run.ListRunsInBatchError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.listRunsInBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRunsInBatchResponse, Run.ListRunsInBatchError&gt;</code>, with `result.value` of type <code>[ListRunsInBatchResponse](src/models/list-runs-in-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRun(request?: Run.StartRunRequest, options?: RequestOptions): ApiPromise&lt;StartRunResponse, Run.StartRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a new run and returns details about the run, or duplicates an existing run. A run is a single invocation of a workflow. If you provide request IDs, Amazon Web Services HealthOmics identifies duplicate requests and starts the run only once. Monitor the progress of the run by calling the GetRun API operation. To start a new run, the following inputs are required: A service role ARN (roleArn). The run's workflow ID (workflowId, not the uuid or runId). An Amazon S3 location (outputUri) where the run outputs will be saved. All required workflow parameters (parameter), which can include optional parameters from the parameter template. The run cannot include any parameters that are not defined in the parameter template. To see all possible parameters, use the GetRun API operation. For runs with a STATIC (default) storage type, specify the required storage capacity (in gibibytes). A storage capacity value is not required for runs that use DYNAMIC storage. StartRun can also duplicate an existing run using the run's default values. You can modify these default values and/or add other optional inputs. To duplicate a run, the following inputs are required: A service role ARN (roleArn). 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.run.startRun();
  // TODO: Handle 'response' of type StartRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Run.StartRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.run.startRun().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunRequest](src/models/run-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.run.startRun(request)`

- **OnSuccess**: <code>[StartRunResponse](src/models/start-run-response.ts)</code>
- **OnError**: throws <code>[Run.StartRunError](src/resources/run.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.run.startRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartRunResponse, Run.StartRunError&gt;</code>, with `result.value` of type <code>[StartRunResponse](src/models/start-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RunGroup

> Source: [RunGroup](src/resources/run-group.ts)

<details>
<summary><code>createRunGroup(request?: RunGroup.CreateRunGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateRunGroupResponse, RunGroup.CreateRunGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a run group to limit the compute resources for the runs that are added to the group. Returns an ARN, ID, and tags for the run group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runGroup.createRunGroup();
  // TODO: Handle 'response' of type CreateRunGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type RunGroup.CreateRunGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runGroup.createRunGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRunGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunGroupRequest](src/models/run-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runGroup.createRunGroup(request)`

- **OnSuccess**: <code>[CreateRunGroupResponse](src/models/create-run-group-response.ts)</code>
- **OnError**: throws <code>[RunGroup.CreateRunGroupError](src/resources/run-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runGroup.createRunGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRunGroupResponse, RunGroup.CreateRunGroupError&gt;</code>, with `result.value` of type <code>[CreateRunGroupResponse](src/models/create-run-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRunGroup(request: RunGroup.DeleteRunGroupRequest, options?: RequestOptions): ApiPromise&lt;string, RunGroup.DeleteRunGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a run group and returns a response with no body if the operation is successful. To verify that the run group is deleted: Use ListRunGroups to confirm the workflow no longer appears in the list. Use GetRunGroup to verify the workflow cannot be found.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runGroup.deleteRunGroup({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RunGroup.DeleteRunGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runGroup.deleteRunGroup({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The run group's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runGroup.deleteRunGroup(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RunGroup.DeleteRunGroupError](src/resources/run-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runGroup.deleteRunGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RunGroup.DeleteRunGroupError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRunGroup(request: RunGroup.GetRunGroupRequest, options?: RequestOptions): ApiPromise&lt;GetRunGroupResponse, RunGroup.GetRunGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a run group and returns its metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runGroup.getRunGroup({ id: "some example string" });
  // TODO: Handle 'response' of type GetRunGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type RunGroup.GetRunGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runGroup.getRunGroup({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRunGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The group's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runGroup.getRunGroup(request)`

- **OnSuccess**: <code>[GetRunGroupResponse](src/models/get-run-group-response.ts)</code>
- **OnError**: throws <code>[RunGroup.GetRunGroupError](src/resources/run-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runGroup.getRunGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRunGroupResponse, RunGroup.GetRunGroupError&gt;</code>, with `result.value` of type <code>[GetRunGroupResponse](src/models/get-run-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRunGroups(request?: RunGroup.ListRunGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListRunGroupsResponse, RunGroup.ListRunGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all run groups and returns the metadata for each run group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runGroup.listRunGroups();
  // TODO: Handle 'response' of type ListRunGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type RunGroup.ListRunGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runGroup.listRunGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRunGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name?</code> | <code>string</code> | The run groups' name. |
| <code>startingToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of run groups to return in one page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runGroup.listRunGroups(request)`

- **OnSuccess**: <code>[ListRunGroupsResponse](src/models/list-run-groups-response.ts)</code>
- **OnError**: throws <code>[RunGroup.ListRunGroupsError](src/resources/run-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runGroup.listRunGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRunGroupsResponse, RunGroup.ListRunGroupsError&gt;</code>, with `result.value` of type <code>[ListRunGroupsResponse](src/models/list-run-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRunGroup(request: RunGroup.UpdateRunGroupRequest, options?: RequestOptions): ApiPromise&lt;string, RunGroup.UpdateRunGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the settings of a run group and returns a response with no body if the operation is successful. You can update the following settings with UpdateRunGroup: Maximum number of CPUs Run time (measured in minutes) Number of GPUs Number of concurrent runs Group name To confirm that the settings have been successfully updated, use the ListRunGroups or GetRunGroup API operations to verify that the desired changes have been made.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runGroup.updateRunGroup({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RunGroup.UpdateRunGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runGroup.updateRunGroup({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The group's ID. |
| <code>body?</code> | <code>[RunGroupRequestUpdateRunGroup](src/models/run-group-request-update-run-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runGroup.updateRunGroup(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RunGroup.UpdateRunGroupError](src/resources/run-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runGroup.updateRunGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RunGroup.UpdateRunGroupError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Runbatch

> Source: [Runbatch](src/resources/runbatch.ts)

<details>
<summary><code>cancelRunBatch(request?: Runbatch.CancelRunBatchRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Runbatch.CancelRunBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels all runs within a specified batch. This operation prevents not-yet-submitted runs from starting and submits CancelRun requests for runs that have already started. Cancel is only allowed on batches in PENDING, SUBMITTING, or INPROGRESS state. Cancel operations are non-atomic and may be partially successful. Use GetBatch to review successfulCancelSubmissionCount and failedCancelSubmissionCount in the submissionSummary. Only one cancel or delete operation per batch is allowed at a time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.cancelRunBatch();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.CancelRunBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.cancelRunBatch().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunBatchCancelRequest](src/models/run-batch-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.cancelRunBatch(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Runbatch.CancelRunBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.cancelRunBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Runbatch.CancelRunBatchError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBatch(request: Runbatch.DeleteBatchRequest, options?: RequestOptions): ApiPromise&lt;string, Runbatch.DeleteBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a run batch resource and its associated metadata. This operation does not delete the individual workflow runs. To delete the runs, call DeleteRunBatch before calling DeleteBatch. DeleteBatch requires the batch to be in a terminal state: PROCESSED, FAILED, CANCELLED, RUNS_DELETE_FAILED, or RUNS_DELETED. After DeleteBatch completes, the batch metadata is no longer accessible. You cannot call GetBatch, ListRunsInBatch, DeleteRunBatch, or CancelRunBatch on a deleted batch.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.deleteBatch({ batchId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.DeleteBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.deleteBatch({ batchId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>batchId</code> | <code>string</code> | The identifier portion of the run batch ARN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.deleteBatch(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Runbatch.DeleteBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.deleteBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Runbatch.DeleteBatchError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRunBatch(request?: Runbatch.DeleteRunBatchRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Runbatch.DeleteRunBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the individual workflow runs within a batch. This operation is separate from DeleteBatch, which removes the batch metadata. Delete is only allowed on batches in PROCESSED or CANCELLED state. Delete operations are non-atomic and may be partially successful. Use GetBatch to review successfulDeleteSubmissionCount and failedDeleteSubmissionCount in the submissionSummary. Only one cancel or delete operation per batch is allowed at a time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.deleteRunBatch();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.DeleteRunBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.deleteRunBatch().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunBatchDeleteRequest](src/models/run-batch-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.deleteRunBatch(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Runbatch.DeleteRunBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.deleteRunBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Runbatch.DeleteRunBatchError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatch(request: Runbatch.GetBatchRequest, options?: RequestOptions): ApiPromise&lt;GetBatchResponse, Runbatch.GetBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details and current status for a specific run batch, including submission progress and run execution counts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.getBatch({ batchId: "some example string" });
  // TODO: Handle 'response' of type GetBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.GetBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.getBatch({ batchId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>batchId</code> | <code>string</code> | The identifier portion of the run batch ARN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.getBatch(request)`

- **OnSuccess**: <code>[GetBatchResponse](src/models/get-batch-response.ts)</code>
- **OnError**: throws <code>[Runbatch.GetBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.getBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBatchResponse, Runbatch.GetBatchError&gt;</code>, with `result.value` of type <code>[GetBatchResponse](src/models/get-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBatch(request?: Runbatch.ListBatchRequest, options?: RequestOptions): ApiPromise&lt;ListBatchResponse, Runbatch.ListBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of run batches in your account, with optional filtering by status, name, or run group. Results are paginated. Only one filter per call is supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.listBatch();
  // TODO: Handle 'response' of type ListBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.ListBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.listBatch().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxItems?</code> | <code>number</code> | The maximum number of batches to return. If not specified, defaults to 100. |
| <code>startingToken?</code> | <code>string</code> | A pagination token returned from a prior ListBatch call. |
| <code>status?</code> | <code>string</code> | Filter batches by status. |
| <code>name?</code> | <code>string</code> | Filter batches by name. |
| <code>runGroupId?</code> | <code>string</code> | Filter batches by run group ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.listBatch(request)`

- **OnSuccess**: <code>[ListBatchResponse](src/models/list-batch-response.ts)</code>
- **OnError**: throws <code>[Runbatch.ListBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.listBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBatchResponse, Runbatch.ListBatchError&gt;</code>, with `result.value` of type <code>[ListBatchResponse](src/models/list-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRunBatch(request?: Runbatch.StartRunBatchRequest, options?: RequestOptions): ApiPromise&lt;StartRunBatchResponse, Runbatch.StartRunBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a batch of workflow runs. You can group up to 100,000 runs into a single batch that share a common configuration defined in defaultRunSetting. Per-run overrides can be provided either inline via inlineSettings (up to 100 runs) or via a JSON file stored in Amazon S3 via s3UriSettings (up to 100,000 runs). StartRunBatch validates common fields synchronously and returns immediately with a batch ID and status CREATING. The batch transitions to PENDING once initial setup completes. Runs are then submitted gradually and asynchronously at a rate governed by your StartRun throughput quota.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runbatch.startRunBatch();
  // TODO: Handle 'response' of type StartRunBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Runbatch.StartRunBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runbatch.startRunBatch().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartRunBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunBatchRequest](src/models/run-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runbatch.startRunBatch(request)`

- **OnSuccess**: <code>[StartRunBatchResponse](src/models/start-run-batch-response.ts)</code>
- **OnError**: throws <code>[Runbatch.StartRunBatchError](src/resources/runbatch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runbatch.startRunBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartRunBatchResponse, Runbatch.StartRunBatchError&gt;</code>, with `result.value` of type <code>[StartRunBatchResponse](src/models/start-run-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Runcache

> Source: [Runcache](src/resources/runcache.ts)

<details>
<summary><code>createRunCache(request?: Runcache.CreateRunCacheRequest, options?: RequestOptions): ApiPromise&lt;CreateRunCacheResponse, Runcache.CreateRunCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a run cache to store and reference task outputs from completed private runs. Specify an Amazon S3 location where Amazon Web Services HealthOmics saves the cached data. This data must be immediately accessible and not in an archived state. You can save intermediate task files to a run cache if they are declared as task outputs in the workflow definition file. For more information, see Call caching and Creating a run cache in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runcache.createRunCache();
  // TODO: Handle 'response' of type CreateRunCacheResponse
} catch (err) {
  // TODO: Handle 'err' of type Runcache.CreateRunCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runcache.createRunCache().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRunCacheResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RunCacheRequest](src/models/run-cache-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runcache.createRunCache(request)`

- **OnSuccess**: <code>[CreateRunCacheResponse](src/models/create-run-cache-response.ts)</code>
- **OnError**: throws <code>[Runcache.CreateRunCacheError](src/resources/runcache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runcache.createRunCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRunCacheResponse, Runcache.CreateRunCacheError&gt;</code>, with `result.value` of type <code>[CreateRunCacheResponse](src/models/create-run-cache-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRunCache(request: Runcache.DeleteRunCacheRequest, options?: RequestOptions): ApiPromise&lt;string, Runcache.DeleteRunCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a run cache and returns a response with no body if the operation is successful. This action removes the cache metadata stored in the service account, but does not delete the data in Amazon S3. You can access the cache data in Amazon S3, for inspection or to troubleshoot issues. You can remove old cache data using standard S3 Delete operations. For more information, see Deleting a run cache in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runcache.deleteRunCache({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Runcache.DeleteRunCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runcache.deleteRunCache({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Run cache identifier for the cache you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runcache.deleteRunCache(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Runcache.DeleteRunCacheError](src/resources/runcache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runcache.deleteRunCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Runcache.DeleteRunCacheError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRunCache(request: Runcache.GetRunCacheRequest, options?: RequestOptions): ApiPromise&lt;GetRunCacheResponse, Runcache.GetRunCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about the specified run cache using its ID. For more information, see Call caching for Amazon Web Services HealthOmics runs in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runcache.getRunCache({ id: "some example string" });
  // TODO: Handle 'response' of type GetRunCacheResponse
} catch (err) {
  // TODO: Handle 'err' of type Runcache.GetRunCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runcache.getRunCache({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRunCacheResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The identifier of the run cache to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runcache.getRunCache(request)`

- **OnSuccess**: <code>[GetRunCacheResponse](src/models/get-run-cache-response.ts)</code>
- **OnError**: throws <code>[Runcache.GetRunCacheError](src/resources/runcache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runcache.getRunCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRunCacheResponse, Runcache.GetRunCacheError&gt;</code>, with `result.value` of type <code>[GetRunCacheResponse](src/models/get-run-cache-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRunCaches(request?: Runcache.ListRunCachesRequest, options?: RequestOptions): ApiPromise&lt;ListRunCachesResponse, Runcache.ListRunCachesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of your run caches and the metadata for each cache.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runcache.listRunCaches();
  // TODO: Handle 'response' of type ListRunCachesResponse
} catch (err) {
  // TODO: Handle 'err' of type Runcache.ListRunCachesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runcache.listRunCaches().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRunCachesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>startingToken?</code> | <code>string</code> | Optional pagination token returned from a prior call to the ListRunCaches API operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runcache.listRunCaches(request)`

- **OnSuccess**: <code>[ListRunCachesResponse](src/models/list-run-caches-response.ts)</code>
- **OnError**: throws <code>[Runcache.ListRunCachesError](src/resources/runcache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runcache.listRunCaches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRunCachesResponse, Runcache.ListRunCachesError&gt;</code>, with `result.value` of type <code>[ListRunCachesResponse](src/models/list-run-caches-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRunCache(request: Runcache.UpdateRunCacheRequest, options?: RequestOptions): ApiPromise&lt;string, Runcache.UpdateRunCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a run cache using its ID and returns a response with no body if the operation is successful. You can update the run cache description, name, or the default run cache behavior with CACHE_ON_FAILURE or CACHE_ALWAYS. To confirm that your run cache settings have been properly updated, use the GetRunCache API operation. For more information, see How call caching works in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.runcache.updateRunCache({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Runcache.UpdateRunCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.runcache.updateRunCache({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The identifier of the run cache you want to update. |
| <code>body?</code> | <code>[RunCacheRequestUpdateRunCache](src/models/run-cache-request-update-run-cache.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.runcache.updateRunCache(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Runcache.UpdateRunCacheError](src/resources/runcache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.runcache.updateRunCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Runcache.UpdateRunCacheError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## S3Accesspolicy

> Source: [S3Accesspolicy](src/resources/s3-accesspolicy.ts)

<details>
<summary><code>deleteS3AccessPolicy(request: S3Accesspolicy.DeleteS3AccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, S3Accesspolicy.DeleteS3AccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an access policy for the specified store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Accesspolicy.deleteS3AccessPolicy({
    s3AccessPointArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type S3Accesspolicy.DeleteS3AccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Accesspolicy
  .deleteS3AccessPolicy({ s3AccessPointArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>s3AccessPointArn</code> | <code>string</code> | The S3 access point ARN that has the access policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Accesspolicy.deleteS3AccessPolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[S3Accesspolicy.DeleteS3AccessPolicyError](src/resources/s3-accesspolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Accesspolicy.deleteS3AccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, S3Accesspolicy.DeleteS3AccessPolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getS3AccessPolicy(request: S3Accesspolicy.GetS3AccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetS3AccessPolicyResponse, S3Accesspolicy.GetS3AccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an access policy on a given store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Accesspolicy.getS3AccessPolicy({ s3AccessPointArn: "some example string" });
  // TODO: Handle 'response' of type GetS3AccessPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type S3Accesspolicy.GetS3AccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Accesspolicy
  .getS3AccessPolicy({ s3AccessPointArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetS3AccessPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>s3AccessPointArn</code> | <code>string</code> | The S3 access point ARN that has the access policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Accesspolicy.getS3AccessPolicy(request)`

- **OnSuccess**: <code>[GetS3AccessPolicyResponse](src/models/get-s3-access-policy-response.ts)</code>
- **OnError**: throws <code>[S3Accesspolicy.GetS3AccessPolicyError](src/resources/s3-accesspolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Accesspolicy.getS3AccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetS3AccessPolicyResponse, S3Accesspolicy.GetS3AccessPolicyError&gt;</code>, with `result.value` of type <code>[GetS3AccessPolicyResponse](src/models/get-s3-access-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putS3AccessPolicy(request: S3Accesspolicy.PutS3AccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;PutS3AccessPolicyResponse, S3Accesspolicy.PutS3AccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an access policy to the specified store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Accesspolicy.putS3AccessPolicy({ s3AccessPointArn: "some example string" });
  // TODO: Handle 'response' of type PutS3AccessPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type S3Accesspolicy.PutS3AccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Accesspolicy
  .putS3AccessPolicy({ s3AccessPointArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutS3AccessPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>s3AccessPointArn</code> | <code>string</code> | The S3 access point ARN where you want to put the access policy. |
| <code>body?</code> | <code>[S3AccesspolicyRequest](src/models/s3-accesspolicy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Accesspolicy.putS3AccessPolicy(request)`

- **OnSuccess**: <code>[PutS3AccessPolicyResponse](src/models/put-s3-access-policy-response.ts)</code>
- **OnError**: throws <code>[S3Accesspolicy.PutS3AccessPolicyError](src/resources/s3-accesspolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Accesspolicy.putS3AccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutS3AccessPolicyResponse, S3Accesspolicy.PutS3AccessPolicyError&gt;</code>, with `result.value` of type <code>[PutS3AccessPolicyResponse](src/models/put-s3-access-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sequencestore

> Source: [Sequencestore](src/resources/sequencestore.ts)

<details>
<summary><code>abortMultipartReadSetUpload(request: Sequencestore.AbortMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sequencestore.AbortMultipartReadSetUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a multipart read set upload into a sequence store and returns a response with no body if the operation is successful. To confirm that a multipart read set upload has been stopped, use the ListMultipartReadSetUploads API operation to view all active multipart read set uploads.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.abortMultipartReadSetUpload({
    sequenceStoreId: "some example string",
    uploadId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.AbortMultipartReadSetUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .abortMultipartReadSetUpload({ sequenceStoreId: "some example string", uploadId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The sequence store ID for the store involved in the multipart upload. |
| <code>uploadId</code> | <code>string</code> | The ID for the multipart upload. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.abortMultipartReadSetUpload(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sequencestore.AbortMultipartReadSetUploadError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.abortMultipartReadSetUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sequencestore.AbortMultipartReadSetUploadError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteReadSet(request: Sequencestore.BatchDeleteReadSetRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteReadSetResponse, Sequencestore.BatchDeleteReadSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more read sets. If the operation is successful, it returns a response with no body. If there is an error with deleting one of the read sets, the operation returns an error list. If the operation successfully deletes only a subset of files, it will return an error list for the remaining files that fail to be deleted. There is a limit of 100 read sets that can be deleted in each BatchDeleteReadSet API call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.batchDeleteReadSet({ sequenceStoreId: "some example string" });
  // TODO: Handle 'response' of type BatchDeleteReadSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.BatchDeleteReadSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .batchDeleteReadSet({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteReadSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The read sets' sequence store ID. |
| <code>body?</code> | <code>[SequencestoreReadsetBatchDeleteRequest](src/models/sequencestore-readset-batch-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.batchDeleteReadSet(request)`

- **OnSuccess**: <code>[BatchDeleteReadSetResponse](src/models/batch-delete-read-set-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.BatchDeleteReadSetError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.batchDeleteReadSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteReadSetResponse, Sequencestore.BatchDeleteReadSetError&gt;</code>, with `result.value` of type <code>[BatchDeleteReadSetResponse](src/models/batch-delete-read-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>completeMultipartReadSetUpload(request: Sequencestore.CompleteMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise&lt;CompleteMultipartReadSetUploadResponse, Sequencestore.CompleteMultipartReadSetUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Completes a multipart read set upload into a sequence store after you have initiated the upload process with CreateMultipartReadSetUpload and uploaded all read set parts using UploadReadSetPart. You must specify the parts you uploaded using the parts parameter. If the operation is successful, it returns the read set ID(s) of the uploaded read set(s). For more information, see Direct upload to a sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.completeMultipartReadSetUpload({
    sequenceStoreId: "some example string",
    uploadId: "some example string",
  });
  // TODO: Handle 'response' of type CompleteMultipartReadSetUploadResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.CompleteMultipartReadSetUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .completeMultipartReadSetUpload({ sequenceStoreId: "some example string", uploadId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CompleteMultipartReadSetUploadResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The sequence store ID for the store involved in the multipart upload. |
| <code>uploadId</code> | <code>string</code> | The ID for the multipart upload. |
| <code>body?</code> | <code>[SequencestoreUploadCompleteRequest](src/models/sequencestore-upload-complete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.completeMultipartReadSetUpload(request)`

- **OnSuccess**: <code>[CompleteMultipartReadSetUploadResponse](src/models/complete-multipart-read-set-upload-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.CompleteMultipartReadSetUploadError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.completeMultipartReadSetUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CompleteMultipartReadSetUploadResponse, Sequencestore.CompleteMultipartReadSetUploadError&gt;</code>, with `result.value` of type <code>[CompleteMultipartReadSetUploadResponse](src/models/complete-multipart-read-set-upload-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMultipartReadSetUpload(request: Sequencestore.CreateMultipartReadSetUploadRequest, options?: RequestOptions): ApiPromise&lt;CreateMultipartReadSetUploadResponse, Sequencestore.CreateMultipartReadSetUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a multipart read set upload for uploading partitioned source files into a sequence store. You can directly import source files from an EC2 instance and other local compute, or from an S3 bucket. To separate these source files into parts, use the split operation. Each part cannot be larger than 100 MB. If the operation is successful, it provides an uploadId which is required by the UploadReadSetPart API operation to upload parts into a sequence store. To continue uploading a multipart read set into your sequence store, you must use the UploadReadSetPart API operation to upload each part individually following the steps below: Specify the uploadId obtained from the previous call to CreateMultipartReadSetUpload. Upload parts for that uploadId. When you have finished uploading parts, use the CompleteMultipartReadSetUpload API to complete the multipart read set upload and to retrieve the final read set IDs in the response. To learn more about creating parts and the split operation, see Direct upload to a sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.createMultipartReadSetUpload({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type CreateMultipartReadSetUploadResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.CreateMultipartReadSetUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .createMultipartReadSetUpload({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMultipartReadSetUploadResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The sequence store ID for the store that is the destination of the multipart uploads. |
| <code>body?</code> | <code>[SequencestoreUploadRequest](src/models/sequencestore-upload-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.createMultipartReadSetUpload(request)`

- **OnSuccess**: <code>[CreateMultipartReadSetUploadResponse](src/models/create-multipart-read-set-upload-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.CreateMultipartReadSetUploadError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.createMultipartReadSetUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMultipartReadSetUploadResponse, Sequencestore.CreateMultipartReadSetUploadError&gt;</code>, with `result.value` of type <code>[CreateMultipartReadSetUploadResponse](src/models/create-multipart-read-set-upload-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSequenceStore(request?: Sequencestore.CreateSequenceStoreRequest, options?: RequestOptions): ApiPromise&lt;CreateSequenceStoreResponse, Sequencestore.CreateSequenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a sequence store and returns its metadata. Sequence stores are used to store sequence data files called read sets that are saved in FASTQ, BAM, uBAM, or CRAM formats. For aligned formats (BAM and CRAM), a sequence store can only use one reference genome. For unaligned formats (FASTQ and uBAM), a reference genome is not required. You can create multiple sequence stores per region per account. The following are optional parameters you can specify for your sequence store: Use s3AccessConfig to configure your sequence store with S3 access logs (recommended). Use sseConfig to define your own KMS key for encryption. Use eTagAlgorithmFamily to define which algorithm to use for the HealthOmics eTag on objects. Use fallbackLocation to define a backup location for storing files that have failed a direct upload. Use propagatedSetLevelTags to configure tags that propagate to all objects in your store. For more information, see Creating a HealthOmics sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.createSequenceStore();
  // TODO: Handle 'response' of type CreateSequenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.CreateSequenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore.createSequenceStore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSequenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SequencestoreRequest](src/models/sequencestore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.createSequenceStore(request)`

- **OnSuccess**: <code>[CreateSequenceStoreResponse](src/models/create-sequence-store-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.CreateSequenceStoreError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.createSequenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSequenceStoreResponse, Sequencestore.CreateSequenceStoreError&gt;</code>, with `result.value` of type <code>[CreateSequenceStoreResponse](src/models/create-sequence-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSequenceStore(request: Sequencestore.DeleteSequenceStoreRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sequencestore.DeleteSequenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a sequence store and returns a response with no body if the operation is successful. You can only delete a sequence store when it does not contain any read sets. Use the BatchDeleteReadSet API operation to ensure that all read sets in the sequence store are deleted. When a sequence store is deleted, all tags associated with the store are also deleted. For more information, see Deleting HealthOmics reference and sequence stores in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.deleteSequenceStore({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.DeleteSequenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore.deleteSequenceStore({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The sequence store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.deleteSequenceStore(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sequencestore.DeleteSequenceStoreError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.deleteSequenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sequencestore.DeleteSequenceStoreError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReadSet(request: Sequencestore.GetReadSetRequest, options?: RequestOptions): ApiPromise&lt;GetReadSetResponse, Sequencestore.GetReadSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information from parts of a read set and returns the read set in the same format that it was uploaded. You must have read sets uploaded to your sequence store in order to run this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getReadSet({
    id: "some example string",
    sequenceStoreId: "some example string",
    partNumber: 1,
  });
  // TODO: Handle 'response' of type GetReadSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetReadSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .getReadSet({ id: "some example string", sequenceStoreId: "some example string", partNumber: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReadSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The read set's ID. |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |
| <code>partNumber</code> | <code>number</code> | The part number to retrieve. |
| <code>file?</code> | <code>string</code> | The file to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getReadSet(request)`

- **OnSuccess**: <code>[GetReadSetResponse](src/models/get-read-set-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetReadSetError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getReadSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReadSetResponse, Sequencestore.GetReadSetError&gt;</code>, with `result.value` of type <code>[GetReadSetResponse](src/models/get-read-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReadSetActivationJob(request: Sequencestore.GetReadSetActivationJobRequest, options?: RequestOptions): ApiPromise&lt;GetReadSetActivationJobResponse, Sequencestore.GetReadSetActivationJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about the status of a read set activation job in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getReadSetActivationJob({
    id: "some example string",
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type GetReadSetActivationJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetReadSetActivationJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .getReadSetActivationJob({ id: "some example string", sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReadSetActivationJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The job's ID. |
| <code>sequenceStoreId</code> | <code>string</code> | The job's sequence store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getReadSetActivationJob(request)`

- **OnSuccess**: <code>[GetReadSetActivationJobResponse](src/models/get-read-set-activation-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetReadSetActivationJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getReadSetActivationJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReadSetActivationJobResponse, Sequencestore.GetReadSetActivationJobError&gt;</code>, with `result.value` of type <code>[GetReadSetActivationJobResponse](src/models/get-read-set-activation-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReadSetExportJob(request: Sequencestore.GetReadSetExportJobRequest, options?: RequestOptions): ApiPromise&lt;GetReadSetExportJobResponse, Sequencestore.GetReadSetExportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves status information about a read set export job and returns the data in JSON format. Use this operation to actively monitor the progress of an export job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getReadSetExportJob({
    sequenceStoreId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type GetReadSetExportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetReadSetExportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .getReadSetExportJob({ sequenceStoreId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReadSetExportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The job's sequence store ID. |
| <code>id</code> | <code>string</code> | The job's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getReadSetExportJob(request)`

- **OnSuccess**: <code>[GetReadSetExportJobResponse](src/models/get-read-set-export-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetReadSetExportJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getReadSetExportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReadSetExportJobResponse, Sequencestore.GetReadSetExportJobError&gt;</code>, with `result.value` of type <code>[GetReadSetExportJobResponse](src/models/get-read-set-export-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReadSetImportJob(request: Sequencestore.GetReadSetImportJobRequest, options?: RequestOptions): ApiPromise&lt;GetReadSetImportJobResponse, Sequencestore.GetReadSetImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed and status information about a read set import job and returns the data in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getReadSetImportJob({
    id: "some example string",
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type GetReadSetImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetReadSetImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .getReadSetImportJob({ id: "some example string", sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReadSetImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The job's ID. |
| <code>sequenceStoreId</code> | <code>string</code> | The job's sequence store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getReadSetImportJob(request)`

- **OnSuccess**: <code>[GetReadSetImportJobResponse](src/models/get-read-set-import-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetReadSetImportJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getReadSetImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReadSetImportJobResponse, Sequencestore.GetReadSetImportJobError&gt;</code>, with `result.value` of type <code>[GetReadSetImportJobResponse](src/models/get-read-set-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReadSetMetadata(request: Sequencestore.GetReadSetMetadataRequest, options?: RequestOptions): ApiPromise&lt;GetReadSetMetadataResponse, Sequencestore.GetReadSetMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for a read set from a sequence store in JSON format. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getReadSetMetadata({
    id: "some example string",
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type GetReadSetMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetReadSetMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .getReadSetMetadata({ id: "some example string", sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReadSetMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The read set's ID. |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getReadSetMetadata(request)`

- **OnSuccess**: <code>[GetReadSetMetadataResponse](src/models/get-read-set-metadata-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetReadSetMetadataError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getReadSetMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReadSetMetadataResponse, Sequencestore.GetReadSetMetadataError&gt;</code>, with `result.value` of type <code>[GetReadSetMetadataResponse](src/models/get-read-set-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSequenceStore(request: Sequencestore.GetSequenceStoreRequest, options?: RequestOptions): ApiPromise&lt;GetSequenceStoreResponse, Sequencestore.GetSequenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a sequence store using its ID and returns it in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.getSequenceStore({ id: "some example string" });
  // TODO: Handle 'response' of type GetSequenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.GetSequenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore.getSequenceStore({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSequenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.getSequenceStore(request)`

- **OnSuccess**: <code>[GetSequenceStoreResponse](src/models/get-sequence-store-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.GetSequenceStoreError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.getSequenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSequenceStoreResponse, Sequencestore.GetSequenceStoreError&gt;</code>, with `result.value` of type <code>[GetSequenceStoreResponse](src/models/get-sequence-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMultipartReadSetUploads(request: Sequencestore.ListMultipartReadSetUploadsRequest, options?: RequestOptions): ApiPromise&lt;ListMultipartReadSetUploadsResponse, Sequencestore.ListMultipartReadSetUploadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists in-progress multipart read set uploads for a sequence store and returns it in a JSON formatted output. Multipart read set uploads are initiated by the CreateMultipartReadSetUploads API operation. This operation returns a response with no body when the upload is complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listMultipartReadSetUploads({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListMultipartReadSetUploadsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListMultipartReadSetUploadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listMultipartReadSetUploads({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMultipartReadSetUploadsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The Sequence Store ID used for the multipart uploads. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of multipart uploads returned in a page. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the response of a previous ListMultipartReadSetUploads call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listMultipartReadSetUploads(request)`

- **OnSuccess**: <code>[ListMultipartReadSetUploadsResponse](src/models/list-multipart-read-set-uploads-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListMultipartReadSetUploadsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listMultipartReadSetUploads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMultipartReadSetUploadsResponse, Sequencestore.ListMultipartReadSetUploadsError&gt;</code>, with `result.value` of type <code>[ListMultipartReadSetUploadsResponse](src/models/list-multipart-read-set-uploads-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReadSetActivationJobs(request: Sequencestore.ListReadSetActivationJobsRequest, options?: RequestOptions): ApiPromise&lt;ListReadSetActivationJobsResponse, Sequencestore.ListReadSetActivationJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of read set activation jobs and returns the metadata in a JSON formatted output. To extract metadata from a read set activation job, use the GetReadSetActivationJob API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listReadSetActivationJobs({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListReadSetActivationJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListReadSetActivationJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listReadSetActivationJobs({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReadSetActivationJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of read set activation jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[SequencestoreActivationjobsRequest](src/models/sequencestore-activationjobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listReadSetActivationJobs(request)`

- **OnSuccess**: <code>[ListReadSetActivationJobsResponse](src/models/list-read-set-activation-jobs-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListReadSetActivationJobsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listReadSetActivationJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReadSetActivationJobsResponse, Sequencestore.ListReadSetActivationJobsError&gt;</code>, with `result.value` of type <code>[ListReadSetActivationJobsResponse](src/models/list-read-set-activation-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReadSetExportJobs(request: Sequencestore.ListReadSetExportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListReadSetExportJobsResponse, Sequencestore.ListReadSetExportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of read set export jobs in a JSON formatted response. This API operation is used to check the status of a read set export job initiated by the StartReadSetExportJob API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listReadSetExportJobs({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListReadSetExportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListReadSetExportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listReadSetExportJobs({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReadSetExportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The jobs' sequence store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[SequencestoreExportjobsRequest](src/models/sequencestore-exportjobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listReadSetExportJobs(request)`

- **OnSuccess**: <code>[ListReadSetExportJobsResponse](src/models/list-read-set-export-jobs-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListReadSetExportJobsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listReadSetExportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReadSetExportJobsResponse, Sequencestore.ListReadSetExportJobsError&gt;</code>, with `result.value` of type <code>[ListReadSetExportJobsResponse](src/models/list-read-set-export-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReadSetImportJobs(request: Sequencestore.ListReadSetImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListReadSetImportJobsResponse, Sequencestore.ListReadSetImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of read set import jobs and returns the data in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listReadSetImportJobs({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListReadSetImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListReadSetImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listReadSetImportJobs({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReadSetImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The jobs' sequence store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of jobs to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[SequencestoreImportjobsRequest](src/models/sequencestore-importjobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listReadSetImportJobs(request)`

- **OnSuccess**: <code>[ListReadSetImportJobsResponse](src/models/list-read-set-import-jobs-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListReadSetImportJobsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listReadSetImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReadSetImportJobsResponse, Sequencestore.ListReadSetImportJobsError&gt;</code>, with `result.value` of type <code>[ListReadSetImportJobsResponse](src/models/list-read-set-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReadSetUploadParts(request: Sequencestore.ListReadSetUploadPartsRequest, options?: RequestOptions): ApiPromise&lt;ListReadSetUploadPartsResponse, Sequencestore.ListReadSetUploadPartsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all parts in a multipart read set upload for a sequence store and returns the metadata in a JSON formatted output.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listReadSetUploadParts({
    sequenceStoreId: "some example string",
    uploadId: "some example string",
  });
  // TODO: Handle 'response' of type ListReadSetUploadPartsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListReadSetUploadPartsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listReadSetUploadParts({ sequenceStoreId: "some example string", uploadId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReadSetUploadPartsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The Sequence Store ID used for the multipart uploads. |
| <code>uploadId</code> | <code>string</code> | The ID for the initiated multipart upload. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of read set upload parts returned in a page. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to get the next page of results. |
| <code>body?</code> | <code>[SequencestoreUploadPartsRequest](src/models/sequencestore-upload-parts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listReadSetUploadParts(request)`

- **OnSuccess**: <code>[ListReadSetUploadPartsResponse](src/models/list-read-set-upload-parts-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListReadSetUploadPartsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listReadSetUploadParts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReadSetUploadPartsResponse, Sequencestore.ListReadSetUploadPartsError&gt;</code>, with `result.value` of type <code>[ListReadSetUploadPartsResponse](src/models/list-read-set-upload-parts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReadSets(request: Sequencestore.ListReadSetsRequest, options?: RequestOptions): ApiPromise&lt;ListReadSetsResponse, Sequencestore.ListReadSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of read sets from a sequence store ID and returns the metadata in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.listReadSets({ sequenceStoreId: "some example string" });
  // TODO: Handle 'response' of type ListReadSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.ListReadSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .listReadSets({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReadSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The jobs' sequence store ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of read sets to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[SequencestoreReadsetsRequest](src/models/sequencestore-readsets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.listReadSets(request)`

- **OnSuccess**: <code>[ListReadSetsResponse](src/models/list-read-sets-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.ListReadSetsError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.listReadSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReadSetsResponse, Sequencestore.ListReadSetsError&gt;</code>, with `result.value` of type <code>[ListReadSetsResponse](src/models/list-read-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReadSetActivationJob(request: Sequencestore.StartReadSetActivationJobRequest, options?: RequestOptions): ApiPromise&lt;StartReadSetActivationJobResponse, Sequencestore.StartReadSetActivationJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates an archived read set and returns its metadata in a JSON formatted output. Amazon Web Services HealthOmics automatically archives unused read sets after 30 days. To monitor the status of your read set activation job, use the GetReadSetActivationJob operation. To learn more, see Activating read sets in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.startReadSetActivationJob({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type StartReadSetActivationJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.StartReadSetActivationJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .startReadSetActivationJob({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartReadSetActivationJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |
| <code>body?</code> | <code>[SequencestoreActivationjobRequest](src/models/sequencestore-activationjob-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.startReadSetActivationJob(request)`

- **OnSuccess**: <code>[StartReadSetActivationJobResponse](src/models/start-read-set-activation-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.StartReadSetActivationJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.startReadSetActivationJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartReadSetActivationJobResponse, Sequencestore.StartReadSetActivationJobError&gt;</code>, with `result.value` of type <code>[StartReadSetActivationJobResponse](src/models/start-read-set-activation-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReadSetExportJob(request: Sequencestore.StartReadSetExportJobRequest, options?: RequestOptions): ApiPromise&lt;StartReadSetExportJobResponse, Sequencestore.StartReadSetExportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a read set export job. When the export job is finished, the read set is exported to an Amazon S3 bucket which can be retrieved using the GetReadSetExportJob API operation. To monitor the status of the export job, use the ListReadSetExportJobs API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.startReadSetExportJob({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type StartReadSetExportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.StartReadSetExportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .startReadSetExportJob({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartReadSetExportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |
| <code>body?</code> | <code>[SequencestoreExportjobRequest](src/models/sequencestore-exportjob-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.startReadSetExportJob(request)`

- **OnSuccess**: <code>[StartReadSetExportJobResponse](src/models/start-read-set-export-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.StartReadSetExportJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.startReadSetExportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartReadSetExportJobResponse, Sequencestore.StartReadSetExportJobError&gt;</code>, with `result.value` of type <code>[StartReadSetExportJobResponse](src/models/start-read-set-export-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReadSetImportJob(request: Sequencestore.StartReadSetImportJobRequest, options?: RequestOptions): ApiPromise&lt;StartReadSetImportJobResponse, Sequencestore.StartReadSetImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a read set from the sequence store. Read set import jobs support a maximum of 100 read sets of different types. Monitor the progress of your read set import job by calling the GetReadSetImportJob API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.startReadSetImportJob({
    sequenceStoreId: "some example string",
  });
  // TODO: Handle 'response' of type StartReadSetImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.StartReadSetImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .startReadSetImportJob({ sequenceStoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartReadSetImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The read set's sequence store ID. |
| <code>body?</code> | <code>[SequencestoreImportjobRequest](src/models/sequencestore-importjob-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.startReadSetImportJob(request)`

- **OnSuccess**: <code>[StartReadSetImportJobResponse](src/models/start-read-set-import-job-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.StartReadSetImportJobError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.startReadSetImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartReadSetImportJobResponse, Sequencestore.StartReadSetImportJobError&gt;</code>, with `result.value` of type <code>[StartReadSetImportJobResponse](src/models/start-read-set-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadReadSetPart(request: Sequencestore.UploadReadSetPartRequest, options?: RequestOptions): ApiPromise&lt;UploadReadSetPartResponse, Sequencestore.UploadReadSetPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads a specific part of a read set into a sequence store. When you a upload a read set part with a part number that already exists, the new part replaces the existing one. This operation returns a JSON formatted response containing a string identifier that is used to confirm that parts are being added to the intended upload. For more information, see Direct upload to a sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestore.uploadReadSetPart({
    sequenceStoreId: "some example string",
    uploadId: "some example string",
    partSource: "some example string",
    partNumber: 1,
  });
  // TODO: Handle 'response' of type UploadReadSetPartResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestore.UploadReadSetPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestore
  .uploadReadSetPart({
    sequenceStoreId: "some example string",
    uploadId: "some example string",
    partSource: "some example string",
    partNumber: 1,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UploadReadSetPartResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sequenceStoreId</code> | <code>string</code> | The Sequence Store ID used for the multipart upload. |
| <code>uploadId</code> | <code>string</code> | The ID for the initiated multipart upload. |
| <code>partSource</code> | <code>string</code> | The source file for an upload part. |
| <code>partNumber</code> | <code>number</code> | The number of the part being uploaded. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestore.uploadReadSetPart(request)`

- **OnSuccess**: <code>[UploadReadSetPartResponse](src/models/upload-read-set-part-response.ts)</code>
- **OnError**: throws <code>[Sequencestore.UploadReadSetPartError](src/resources/sequencestore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestore.uploadReadSetPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UploadReadSetPartResponse, Sequencestore.UploadReadSetPartError&gt;</code>, with `result.value` of type <code>[UploadReadSetPartResponse](src/models/upload-read-set-part-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sequencestores

> Source: [Sequencestores](src/resources/sequencestores.ts)

<details>
<summary><code>createSequenceStore2(request?: Sequencestores.CreateSequenceStore2Request, options?: RequestOptions): ApiPromise&lt;CreateSequenceStoreResponse, Sequencestores.CreateSequenceStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a sequence store and returns its metadata. Sequence stores are used to store sequence data files called read sets that are saved in FASTQ, BAM, uBAM, or CRAM formats. For aligned formats (BAM and CRAM), a sequence store can only use one reference genome. For unaligned formats (FASTQ and uBAM), a reference genome is not required. You can create multiple sequence stores per region per account. The following are optional parameters you can specify for your sequence store: Use s3AccessConfig to configure your sequence store with S3 access logs (recommended). Use sseConfig to define your own KMS key for encryption. Use eTagAlgorithmFamily to define which algorithm to use for the HealthOmics eTag on objects. Use fallbackLocation to define a backup location for storing files that have failed a direct upload. Use propagatedSetLevelTags to configure tags that propagate to all objects in your store. For more information, see Creating a HealthOmics sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestores.createSequenceStore2();
  // TODO: Handle 'response' of type CreateSequenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestores.CreateSequenceStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestores.createSequenceStore2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSequenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SequencestoreRequest](src/models/sequencestore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestores.createSequenceStore2(request)`

- **OnSuccess**: <code>[CreateSequenceStoreResponse](src/models/create-sequence-store-response.ts)</code>
- **OnError**: throws <code>[Sequencestores.CreateSequenceStore2Error](src/resources/sequencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestores.createSequenceStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSequenceStoreResponse, Sequencestores.CreateSequenceStore2Error&gt;</code>, with `result.value` of type <code>[CreateSequenceStoreResponse](src/models/create-sequence-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSequenceStore2(request: Sequencestores.DeleteSequenceStore2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sequencestores.DeleteSequenceStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a sequence store and returns a response with no body if the operation is successful. You can only delete a sequence store when it does not contain any read sets. Use the BatchDeleteReadSet API operation to ensure that all read sets in the sequence store are deleted. When a sequence store is deleted, all tags associated with the store are also deleted. For more information, see Deleting HealthOmics reference and sequence stores in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestores.deleteSequenceStore2({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sequencestores.DeleteSequenceStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestores.deleteSequenceStore2({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The sequence store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestores.deleteSequenceStore2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sequencestores.DeleteSequenceStore2Error](src/resources/sequencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestores.deleteSequenceStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sequencestores.DeleteSequenceStore2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSequenceStore2(request: Sequencestores.GetSequenceStore2Request, options?: RequestOptions): ApiPromise&lt;GetSequenceStoreResponse, Sequencestores.GetSequenceStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a sequence store using its ID and returns it in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestores.getSequenceStore2({ id: "some example string" });
  // TODO: Handle 'response' of type GetSequenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestores.GetSequenceStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestores.getSequenceStore2({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSequenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The store's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestores.getSequenceStore2(request)`

- **OnSuccess**: <code>[GetSequenceStoreResponse](src/models/get-sequence-store-response.ts)</code>
- **OnError**: throws <code>[Sequencestores.GetSequenceStore2Error](src/resources/sequencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestores.getSequenceStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSequenceStoreResponse, Sequencestores.GetSequenceStore2Error&gt;</code>, with `result.value` of type <code>[GetSequenceStoreResponse](src/models/get-sequence-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSequenceStores(request?: Sequencestores.ListSequenceStoresRequest, options?: RequestOptions): ApiPromise&lt;ListSequenceStoresResponse, Sequencestores.ListSequenceStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of sequence stores and returns each sequence store's metadata. For more information, see Creating a HealthOmics sequence store in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestores.listSequenceStores();
  // TODO: Handle 'response' of type ListSequenceStoresResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestores.ListSequenceStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestores.listSequenceStores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSequenceStoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of stores to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[SequencestoresRequest](src/models/sequencestores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestores.listSequenceStores(request)`

- **OnSuccess**: <code>[ListSequenceStoresResponse](src/models/list-sequence-stores-response.ts)</code>
- **OnError**: throws <code>[Sequencestores.ListSequenceStoresError](src/resources/sequencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestores.listSequenceStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSequenceStoresResponse, Sequencestores.ListSequenceStoresError&gt;</code>, with `result.value` of type <code>[ListSequenceStoresResponse](src/models/list-sequence-stores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSequenceStore(request: Sequencestores.UpdateSequenceStoreRequest, options?: RequestOptions): ApiPromise&lt;UpdateSequenceStoreResponse, Sequencestores.UpdateSequenceStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update one or more parameters for the sequence store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sequencestores.updateSequenceStore({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateSequenceStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Sequencestores.UpdateSequenceStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sequencestores.updateSequenceStore({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSequenceStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the sequence store. |
| <code>body?</code> | <code>[SequencestoreRequestUpdateSequenceStore](src/models/sequencestore-request-update-sequence-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sequencestores.updateSequenceStore(request)`

- **OnSuccess**: <code>[UpdateSequenceStoreResponse](src/models/update-sequence-store-response.ts)</code>
- **OnError**: throws <code>[Sequencestores.UpdateSequenceStoreError](src/resources/sequencestores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sequencestores.updateSequenceStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSequenceStoreResponse, Sequencestores.UpdateSequenceStoreError&gt;</code>, with `result.value` of type <code>[UpdateSequenceStoreResponse](src/models/update-sequence-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Share

> Source: [Share](src/resources/share.ts)

<details>
<summary><code>acceptShare(request: Share.AcceptShareRequest, options?: RequestOptions): ApiPromise&lt;AcceptShareResponse, Share.AcceptShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accept a resource share request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.share.acceptShare({ shareId: "some example string" });
  // TODO: Handle 'response' of type AcceptShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Share.AcceptShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.share.acceptShare({ shareId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shareId</code> | <code>string</code> | The ID of the resource share. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.share.acceptShare(request)`

- **OnSuccess**: <code>[AcceptShareResponse](src/models/accept-share-response.ts)</code>
- **OnError**: throws <code>[Share.AcceptShareError](src/resources/share.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.share.acceptShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptShareResponse, Share.AcceptShareError&gt;</code>, with `result.value` of type <code>[AcceptShareResponse](src/models/accept-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createShare(request?: Share.CreateShareRequest, options?: RequestOptions): ApiPromise&lt;CreateShareResponse, Share.CreateShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a cross-account shared resource. The resource owner makes an offer to share the resource with the principal subscriber (an Amazon Web Services user with a different account than the resource owner). The following resources support cross-account sharing: HealthOmics variant stores HealthOmics annotation stores Private workflows

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.share.createShare();
  // TODO: Handle 'response' of type CreateShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Share.CreateShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.share.createShare().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ShareRequest](src/models/share-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.share.createShare(request)`

- **OnSuccess**: <code>[CreateShareResponse](src/models/create-share-response.ts)</code>
- **OnError**: throws <code>[Share.CreateShareError](src/resources/share.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.share.createShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateShareResponse, Share.CreateShareError&gt;</code>, with `result.value` of type <code>[CreateShareResponse](src/models/create-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteShare(request: Share.DeleteShareRequest, options?: RequestOptions): ApiPromise&lt;DeleteShareResponse, Share.DeleteShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource share. If you are the resource owner, the subscriber will no longer have access to the shared resource. If you are the subscriber, this operation deletes your access to the share.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.share.deleteShare({ shareId: "some example string" });
  // TODO: Handle 'response' of type DeleteShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Share.DeleteShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.share.deleteShare({ shareId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shareId</code> | <code>string</code> | The ID for the resource share to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.share.deleteShare(request)`

- **OnSuccess**: <code>[DeleteShareResponse](src/models/delete-share-response.ts)</code>
- **OnError**: throws <code>[Share.DeleteShareError](src/resources/share.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.share.deleteShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteShareResponse, Share.DeleteShareError&gt;</code>, with `result.value` of type <code>[DeleteShareResponse](src/models/delete-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShare(request: Share.GetShareRequest, options?: RequestOptions): ApiPromise&lt;GetShareResponse, Share.GetShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the specified resource share.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.share.getShare({ shareId: "some example string" });
  // TODO: Handle 'response' of type GetShareResponse
} catch (err) {
  // TODO: Handle 'err' of type Share.GetShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.share.getShare({ shareId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shareId</code> | <code>string</code> | The ID of the share. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.share.getShare(request)`

- **OnSuccess**: <code>[GetShareResponse](src/models/get-share-response.ts)</code>
- **OnError**: throws <code>[Share.GetShareError](src/resources/share.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.share.getShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShareResponse, Share.GetShareError&gt;</code>, with `result.value` of type <code>[GetShareResponse](src/models/get-share-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShares2(request?: Share.ListShares2Request, options?: RequestOptions): ApiPromise&lt;ListSharesResponse, Share.ListShares2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource shares associated with an account. Use the filter parameter to retrieve a specific subset of the shares.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.share.listShares2();
  // TODO: Handle 'response' of type ListSharesResponse
} catch (err) {
  // TODO: Handle 'err' of type Share.ListShares2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.share.listShares2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSharesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to get the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of shares to return in one page of results. |
| <code>body?</code> | <code>[SharesRequest](src/models/shares-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.share.listShares2(request)`

- **OnSuccess**: <code>[ListSharesResponse](src/models/list-shares-response.ts)</code>
- **OnError**: throws <code>[Share.ListShares2Error](src/resources/share.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.share.listShares2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSharesResponse, Share.ListShares2Error&gt;</code>, with `result.value` of type <code>[ListSharesResponse](src/models/list-shares-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of tags for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource's ARN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource's ARN. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource's ARN. |
| <code>tagKeys</code> | <code>string[]</code> | Keys of tags to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VariantStore

> Source: [VariantStore](src/resources/variant-store.ts)

<details>
<summary><code>createVariantStore(request?: VariantStore.CreateVariantStoreRequest, options?: RequestOptions): ApiPromise&lt;CreateVariantStoreResponse, VariantStore.CreateVariantStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Creates a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStore.createVariantStore();
  // TODO: Handle 'response' of type CreateVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStore.CreateVariantStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStore.createVariantStore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VariantStoreRequest](src/models/variant-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStore.createVariantStore(request)`

- **OnSuccess**: <code>[CreateVariantStoreResponse](src/models/create-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStore.CreateVariantStoreError](src/resources/variant-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStore.createVariantStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVariantStoreResponse, VariantStore.CreateVariantStoreError&gt;</code>, with `result.value` of type <code>[CreateVariantStoreResponse](src/models/create-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVariantStore(request: VariantStore.DeleteVariantStoreRequest, options?: RequestOptions): ApiPromise&lt;DeleteVariantStoreResponse, VariantStore.DeleteVariantStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Deletes a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStore.deleteVariantStore({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStore.DeleteVariantStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStore.deleteVariantStore({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |
| <code>force?</code> | <code>string</code> | Whether to force deletion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStore.deleteVariantStore(request)`

- **OnSuccess**: <code>[DeleteVariantStoreResponse](src/models/delete-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStore.DeleteVariantStoreError](src/resources/variant-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStore.deleteVariantStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteVariantStoreResponse, VariantStore.DeleteVariantStoreError&gt;</code>, with `result.value` of type <code>[DeleteVariantStoreResponse](src/models/delete-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVariantStore(request: VariantStore.GetVariantStoreRequest, options?: RequestOptions): ApiPromise&lt;GetVariantStoreResponse, VariantStore.GetVariantStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStore.getVariantStore({ name: "some example string" });
  // TODO: Handle 'response' of type GetVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStore.GetVariantStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStore.getVariantStore({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStore.getVariantStore(request)`

- **OnSuccess**: <code>[GetVariantStoreResponse](src/models/get-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStore.GetVariantStoreError](src/resources/variant-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStore.getVariantStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVariantStoreResponse, VariantStore.GetVariantStoreError&gt;</code>, with `result.value` of type <code>[GetVariantStoreResponse](src/models/get-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVariantStore(request: VariantStore.UpdateVariantStoreRequest, options?: RequestOptions): ApiPromise&lt;UpdateVariantStoreResponse, VariantStore.UpdateVariantStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Updates a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStore.updateVariantStore({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStore.UpdateVariantStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStore.updateVariantStore({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A name for the store. |
| <code>body?</code> | <code>[VariantStoreRequestUpdateVariantStore](src/models/variant-store-request-update-variant-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStore.updateVariantStore(request)`

- **OnSuccess**: <code>[UpdateVariantStoreResponse](src/models/update-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStore.UpdateVariantStoreError](src/resources/variant-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStore.updateVariantStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVariantStoreResponse, VariantStore.UpdateVariantStoreError&gt;</code>, with `result.value` of type <code>[UpdateVariantStoreResponse](src/models/update-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VariantStores

> Source: [VariantStores](src/resources/variant-stores.ts)

<details>
<summary><code>createVariantStore2(request?: VariantStores.CreateVariantStore2Request, options?: RequestOptions): ApiPromise&lt;CreateVariantStoreResponse, VariantStores.CreateVariantStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Creates a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStores.createVariantStore2();
  // TODO: Handle 'response' of type CreateVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStores.CreateVariantStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStores.createVariantStore2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VariantStoreRequest](src/models/variant-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStores.createVariantStore2(request)`

- **OnSuccess**: <code>[CreateVariantStoreResponse](src/models/create-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStores.CreateVariantStore2Error](src/resources/variant-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStores.createVariantStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVariantStoreResponse, VariantStores.CreateVariantStore2Error&gt;</code>, with `result.value` of type <code>[CreateVariantStoreResponse](src/models/create-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVariantStore2(request: VariantStores.DeleteVariantStore2Request, options?: RequestOptions): ApiPromise&lt;DeleteVariantStoreResponse, VariantStores.DeleteVariantStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Deletes a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStores.deleteVariantStore2({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStores.DeleteVariantStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStores.deleteVariantStore2({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |
| <code>force?</code> | <code>string</code> | Whether to force deletion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStores.deleteVariantStore2(request)`

- **OnSuccess**: <code>[DeleteVariantStoreResponse](src/models/delete-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStores.DeleteVariantStore2Error](src/resources/variant-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStores.deleteVariantStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteVariantStoreResponse, VariantStores.DeleteVariantStore2Error&gt;</code>, with `result.value` of type <code>[DeleteVariantStoreResponse](src/models/delete-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVariantStore2(request: VariantStores.GetVariantStore2Request, options?: RequestOptions): ApiPromise&lt;GetVariantStoreResponse, VariantStores.GetVariantStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Gets information about a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStores.getVariantStore2({ name: "some example string" });
  // TODO: Handle 'response' of type GetVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStores.GetVariantStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStores.getVariantStore2({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The store's name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStores.getVariantStore2(request)`

- **OnSuccess**: <code>[GetVariantStoreResponse](src/models/get-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStores.GetVariantStore2Error](src/resources/variant-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStores.getVariantStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVariantStoreResponse, VariantStores.GetVariantStore2Error&gt;</code>, with `result.value` of type <code>[GetVariantStoreResponse](src/models/get-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVariantStores(request?: VariantStores.ListVariantStoresRequest, options?: RequestOptions): ApiPromise&lt;ListVariantStoresResponse, VariantStores.ListVariantStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Retrieves a list of variant stores.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStores.listVariantStores();
  // TODO: Handle 'response' of type ListVariantStoresResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStores.ListVariantStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStores.listVariantStores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVariantStoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of stores to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[VariantStoresRequest](src/models/variant-stores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStores.listVariantStores(request)`

- **OnSuccess**: <code>[ListVariantStoresResponse](src/models/list-variant-stores-response.ts)</code>
- **OnError**: throws <code>[VariantStores.ListVariantStoresError](src/resources/variant-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStores.listVariantStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVariantStoresResponse, VariantStores.ListVariantStoresError&gt;</code>, with `result.value` of type <code>[ListVariantStoresResponse](src/models/list-variant-stores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVariantStore2(request: VariantStores.UpdateVariantStore2Request, options?: RequestOptions): ApiPromise&lt;UpdateVariantStoreResponse, VariantStores.UpdateVariantStore2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Updates a variant store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.variantStores.updateVariantStore2({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateVariantStoreResponse
} catch (err) {
  // TODO: Handle 'err' of type VariantStores.UpdateVariantStore2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.variantStores.updateVariantStore2({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVariantStoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A name for the store. |
| <code>body?</code> | <code>[VariantStoreRequestUpdateVariantStore](src/models/variant-store-request-update-variant-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.variantStores.updateVariantStore2(request)`

- **OnSuccess**: <code>[UpdateVariantStoreResponse](src/models/update-variant-store-response.ts)</code>
- **OnError**: throws <code>[VariantStores.UpdateVariantStore2Error](src/resources/variant-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.variantStores.updateVariantStore2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVariantStoreResponse, VariantStores.UpdateVariantStore2Error&gt;</code>, with `result.value` of type <code>[UpdateVariantStoreResponse](src/models/update-variant-store-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Version

> Source: [Version](src/resources/version.ts)

<details>
<summary><code>createAnnotationStoreVersion(request: Version.CreateAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateAnnotationStoreVersionResponse, Version.CreateAnnotationStoreVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.createAnnotationStoreVersion({ name: "some example string" });
  // TODO: Handle 'response' of type CreateAnnotationStoreVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.CreateAnnotationStoreVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .createAnnotationStoreVersion({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAnnotationStoreVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of an annotation store version from which versions are being created. |
| <code>body?</code> | <code>[AnnotationStoreVersionRequest](src/models/annotation-store-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.createAnnotationStoreVersion(request)`

- **OnSuccess**: <code>[CreateAnnotationStoreVersionResponse](src/models/create-annotation-store-version-response.ts)</code>
- **OnError**: throws <code>[Version.CreateAnnotationStoreVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.createAnnotationStoreVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAnnotationStoreVersionResponse, Version.CreateAnnotationStoreVersionError&gt;</code>, with `result.value` of type <code>[CreateAnnotationStoreVersionResponse](src/models/create-annotation-store-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWorkflowVersion(request: Version.CreateWorkflowVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkflowVersionResponse, Version.CreateWorkflowVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new workflow version for the workflow that you specify with the workflowId parameter. When you create a new version of a workflow, you need to specify the configuration for the new version. It doesn't inherit any configuration values from the workflow. Provide a version name that is unique for this workflow. You cannot change the name after HealthOmics creates the version. Don't include any personally identifiable information (PII) in the version name. Version names appear in the workflow version ARN. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.createWorkflowVersion({ workflowId: "some example string" });
  // TODO: Handle 'response' of type CreateWorkflowVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.CreateWorkflowVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .createWorkflowVersion({ workflowId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkflowVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The ID of the workflow where you are creating the new version. The workflowId is not the UUID. |
| <code>body?</code> | <code>[WorkflowVersionRequest](src/models/workflow-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.createWorkflowVersion(request)`

- **OnSuccess**: <code>[CreateWorkflowVersionResponse](src/models/create-workflow-version-response.ts)</code>
- **OnError**: throws <code>[Version.CreateWorkflowVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.createWorkflowVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkflowVersionResponse, Version.CreateWorkflowVersionError&gt;</code>, with `result.value` of type <code>[CreateWorkflowVersionResponse](src/models/create-workflow-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnnotationStoreVersions2(request: Version.DeleteAnnotationStoreVersions2Request, options?: RequestOptions): ApiPromise&lt;DeleteAnnotationStoreVersionsResponse, Version.DeleteAnnotationStoreVersions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or multiple versions of an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.deleteAnnotationStoreVersions2({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteAnnotationStoreVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.DeleteAnnotationStoreVersions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .deleteAnnotationStoreVersions2({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAnnotationStoreVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the annotation store from which versions are being deleted. |
| <code>force?</code> | <code>string</code> | Forces the deletion of an annotation store version when imports are in-progress.. |
| <code>body?</code> | <code>[AnnotationStoreVersionsDeleteRequest](src/models/annotation-store-versions-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.deleteAnnotationStoreVersions2(request)`

- **OnSuccess**: <code>[DeleteAnnotationStoreVersionsResponse](src/models/delete-annotation-store-versions-response.ts)</code>
- **OnError**: throws <code>[Version.DeleteAnnotationStoreVersions2Error](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.deleteAnnotationStoreVersions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAnnotationStoreVersionsResponse, Version.DeleteAnnotationStoreVersions2Error&gt;</code>, with `result.value` of type <code>[DeleteAnnotationStoreVersionsResponse](src/models/delete-annotation-store-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkflowVersion(request: Version.DeleteWorkflowVersionRequest, options?: RequestOptions): ApiPromise&lt;string, Version.DeleteWorkflowVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a workflow version. Deleting a workflow version doesn't affect any ongoing runs that are using the workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.deleteWorkflowVersion({
    workflowId: "some example string",
    versionName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Version.DeleteWorkflowVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .deleteWorkflowVersion({ workflowId: "some example string", versionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The workflow's ID. |
| <code>versionName</code> | <code>string</code> | The workflow version name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.deleteWorkflowVersion(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Version.DeleteWorkflowVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.deleteWorkflowVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Version.DeleteWorkflowVersionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnnotationStoreVersion(request: Version.GetAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise&lt;GetAnnotationStoreVersionResponse, Version.GetAnnotationStoreVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for an annotation store version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.getAnnotationStoreVersion({
    name: "some example string",
    versionName: "some example string",
  });
  // TODO: Handle 'response' of type GetAnnotationStoreVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.GetAnnotationStoreVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .getAnnotationStoreVersion({ name: "some example string", versionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnnotationStoreVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name given to an annotation store version to distinguish it from others. |
| <code>versionName</code> | <code>string</code> | The name given to an annotation store version to distinguish it from others. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.getAnnotationStoreVersion(request)`

- **OnSuccess**: <code>[GetAnnotationStoreVersionResponse](src/models/get-annotation-store-version-response.ts)</code>
- **OnError**: throws <code>[Version.GetAnnotationStoreVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.getAnnotationStoreVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnnotationStoreVersionResponse, Version.GetAnnotationStoreVersionError&gt;</code>, with `result.value` of type <code>[GetAnnotationStoreVersionResponse](src/models/get-annotation-store-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkflowVersion(request: Version.GetWorkflowVersionRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowVersionResponse, Version.GetWorkflowVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.getWorkflowVersion({
    workflowId: "some example string",
    versionName: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkflowVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.GetWorkflowVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .getWorkflowVersion({ workflowId: "some example string", versionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The workflow's ID. The workflowId is not the UUID. |
| <code>versionName</code> | <code>string</code> | The workflow version name. |
| <code>type?</code> | <code>string</code> | The workflow's type. |
| <code>export?</code> | <code>string[]</code> | The export format for the workflow. |
| <code>workflowOwnerId?</code> | <code>string</code> | The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using the GetShare API operation. If you are the workflow owner, you do not need to include this ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.getWorkflowVersion(request)`

- **OnSuccess**: <code>[GetWorkflowVersionResponse](src/models/get-workflow-version-response.ts)</code>
- **OnError**: throws <code>[Version.GetWorkflowVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.getWorkflowVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowVersionResponse, Version.GetWorkflowVersionError&gt;</code>, with `result.value` of type <code>[GetWorkflowVersionResponse](src/models/get-workflow-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnnotationStoreVersions2(request: Version.ListAnnotationStoreVersions2Request, options?: RequestOptions): ApiPromise&lt;ListAnnotationStoreVersionsResponse, Version.ListAnnotationStoreVersions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of an annotation store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.listAnnotationStoreVersions2({ name: "some example string" });
  // TODO: Handle 'response' of type ListAnnotationStoreVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.ListAnnotationStoreVersions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .listAnnotationStoreVersions2({ name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnnotationStoreVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of an annotation store. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of annotation store versions to return in one page of results. |
| <code>nextToken?</code> | <code>string</code> | Specifies the pagination token from a previous request to retrieve the next page of results. |
| <code>body?</code> | <code>[AnnotationStoreVersionsRequest](src/models/annotation-store-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.listAnnotationStoreVersions2(request)`

- **OnSuccess**: <code>[ListAnnotationStoreVersionsResponse](src/models/list-annotation-store-versions-response.ts)</code>
- **OnError**: throws <code>[Version.ListAnnotationStoreVersions2Error](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.listAnnotationStoreVersions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnnotationStoreVersionsResponse, Version.ListAnnotationStoreVersions2Error&gt;</code>, with `result.value` of type <code>[ListAnnotationStoreVersionsResponse](src/models/list-annotation-store-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflowVersions(request: Version.ListWorkflowVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListWorkflowVersionsResponse, Version.ListWorkflowVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the workflow versions for the specified workflow. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.listWorkflowVersions({ workflowId: "some example string" });
  // TODO: Handle 'response' of type ListWorkflowVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.ListWorkflowVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version.listWorkflowVersions({ workflowId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The workflow's ID. The workflowId is not the UUID. |
| <code>type?</code> | <code>string</code> | The workflow type. |
| <code>workflowOwnerId?</code> | <code>string</code> | The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using the GetShare API operation. If you are the workflow owner, you do not need to include this ID. |
| <code>startingToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of workflows to return in one page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.listWorkflowVersions(request)`

- **OnSuccess**: <code>[ListWorkflowVersionsResponse](src/models/list-workflow-versions-response.ts)</code>
- **OnError**: throws <code>[Version.ListWorkflowVersionsError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.listWorkflowVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowVersionsResponse, Version.ListWorkflowVersionsError&gt;</code>, with `result.value` of type <code>[ListWorkflowVersionsResponse](src/models/list-workflow-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnnotationStoreVersion(request: Version.UpdateAnnotationStoreVersionRequest, options?: RequestOptions): ApiPromise&lt;UpdateAnnotationStoreVersionResponse, Version.UpdateAnnotationStoreVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description of an annotation store version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.updateAnnotationStoreVersion({
    name: "some example string",
    versionName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAnnotationStoreVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Version.UpdateAnnotationStoreVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .updateAnnotationStoreVersion({ name: "some example string", versionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAnnotationStoreVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of an annotation store. |
| <code>versionName</code> | <code>string</code> | The name of an annotation store version. |
| <code>body?</code> | <code>[AnnotationStoreVersionRequestUpdateAnnotationStoreVersion](src/models/annotation-store-version-request-update-annotation-store-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.updateAnnotationStoreVersion(request)`

- **OnSuccess**: <code>[UpdateAnnotationStoreVersionResponse](src/models/update-annotation-store-version-response.ts)</code>
- **OnError**: throws <code>[Version.UpdateAnnotationStoreVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.updateAnnotationStoreVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAnnotationStoreVersionResponse, Version.UpdateAnnotationStoreVersionError&gt;</code>, with `result.value` of type <code>[UpdateAnnotationStoreVersionResponse](src/models/update-annotation-store-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkflowVersion(request: Version.UpdateWorkflowVersionRequest, options?: RequestOptions): ApiPromise&lt;string, Version.UpdateWorkflowVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about the workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.version.updateWorkflowVersion({
    workflowId: "some example string",
    versionName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Version.UpdateWorkflowVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.version
  .updateWorkflowVersion({ workflowId: "some example string", versionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The workflow's ID. The workflowId is not the UUID. |
| <code>versionName</code> | <code>string</code> | The name of the workflow version. |
| <code>body?</code> | <code>[WorkflowVersionRequestUpdateWorkflowVersion](src/models/workflow-version-request-update-workflow-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.version.updateWorkflowVersion(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Version.UpdateWorkflowVersionError](src/resources/version.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.version.updateWorkflowVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Version.UpdateWorkflowVersionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workflow

> Source: [Workflow](src/resources/workflow.ts)

<details>
<summary><code>createWorkflow(request?: Workflow.CreateWorkflowRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkflowResponse, Workflow.CreateWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a private workflow. Before you create a private workflow, you must create and configure these required resources: Workflow definition file: A workflow definition file written in WDL, Nextflow, or CWL. The workflow definition specifies the inputs and outputs for runs that use the workflow. It also includes specifications for the runs and run tasks for your workflow, including compute and memory requirements. The workflow definition file must be in .zip format. For more information, see Workflow definition files in Amazon Web Services HealthOmics. You can use Amazon Q CLI to build and validate your workflow definition files in WDL, Nextflow, and CWL. For more information, see Example prompts for Amazon Q CLI and the Amazon Web Services HealthOmics Agentic generative AI tutorial on GitHub. (Optional) Parameter template file: A parameter template file written in JSON. Create the file to define the run parameters, or Amazon Web Services HealthOmics generates the parameter template for you. For more information, see Parameter template files for HealthOmics workflows. ECR container images: Create container images for the workflow in a private ECR repository, or synchronize images 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflow.createWorkflow();
  // TODO: Handle 'response' of type CreateWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflow.CreateWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow.createWorkflow().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[WorkflowRequest](src/models/workflow-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.createWorkflow(request)`

- **OnSuccess**: <code>[CreateWorkflowResponse](src/models/create-workflow-response.ts)</code>
- **OnError**: throws <code>[Workflow.CreateWorkflowError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.createWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkflowResponse, Workflow.CreateWorkflowError&gt;</code>, with `result.value` of type <code>[CreateWorkflowResponse](src/models/create-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkflow(request: Workflow.DeleteWorkflowRequest, options?: RequestOptions): ApiPromise&lt;string, Workflow.DeleteWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a workflow by specifying its ID. This operation returns a response with no body if the deletion is successful. To verify that the workflow is deleted: Use ListWorkflows to confirm the workflow no longer appears in the list. Use GetWorkflow to verify the workflow cannot be found.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflow.deleteWorkflow({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Workflow.DeleteWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow.deleteWorkflow({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The workflow's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.deleteWorkflow(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Workflow.DeleteWorkflowError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.deleteWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Workflow.DeleteWorkflowError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkflow(request: Workflow.GetWorkflowRequest, options?: RequestOptions): ApiPromise&lt;GetWorkflowResponse, Workflow.GetWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all information about a workflow using its ID. If a workflow is shared with you, you cannot export the workflow. For more information about your workflow status, see Verify the workflow status in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflow.getWorkflow({ id: "some example string" });
  // TODO: Handle 'response' of type GetWorkflowResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflow.GetWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow.getWorkflow({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkflowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The workflow's ID. |
| <code>type?</code> | <code>string</code> | The workflow's type. |
| <code>export?</code> | <code>string[]</code> | The export format for the workflow. |
| <code>workflowOwnerId?</code> | <code>string</code> | The ID of the workflow owner. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.getWorkflow(request)`

- **OnSuccess**: <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: throws <code>[Workflow.GetWorkflowError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.getWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkflowResponse, Workflow.GetWorkflowError&gt;</code>, with `result.value` of type <code>[GetWorkflowResponse](src/models/get-workflow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkflows(request?: Workflow.ListWorkflowsRequest, options?: RequestOptions): ApiPromise&lt;ListWorkflowsResponse, Workflow.ListWorkflowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of existing workflows. You can filter for specific workflows by their name and type. Using the type parameter, specify PRIVATE to retrieve a list of private workflows or specify READY2RUN for a list of all Ready2Run workflows. If you do not specify the type of workflow, this operation returns a list of existing workflows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflow.listWorkflows();
  // TODO: Handle 'response' of type ListWorkflowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Workflow.ListWorkflowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow.listWorkflows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkflowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type?</code> | <code>string</code> | Filter the list by workflow type. |
| <code>name?</code> | <code>string</code> | Filter the list by workflow name. |
| <code>startingToken?</code> | <code>string</code> | Specify the pagination token from a previous request to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of workflows to return in one page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.listWorkflows(request)`

- **OnSuccess**: <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: throws <code>[Workflow.ListWorkflowsError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.listWorkflows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkflowsResponse, Workflow.ListWorkflowsError&gt;</code>, with `result.value` of type <code>[ListWorkflowsResponse](src/models/list-workflows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkflow(request: Workflow.UpdateWorkflowRequest, options?: RequestOptions): ApiPromise&lt;string, Workflow.UpdateWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about a workflow. You can update the following workflow information: Name Description Default storage type Default storage capacity (with workflow ID) This operation returns a response with no body if the operation is successful. You can check the workflow updates by calling the GetWorkflow API operation. For more information, see Update a private workflow in the Amazon Web Services HealthOmics User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflow.updateWorkflow({ id: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Workflow.UpdateWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow.updateWorkflow({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The workflow's ID. |
| <code>body?</code> | <code>[WorkflowRequestUpdateWorkflow](src/models/workflow-request-update-workflow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.updateWorkflow(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Workflow.UpdateWorkflowError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.updateWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Workflow.UpdateWorkflowError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthomicsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

