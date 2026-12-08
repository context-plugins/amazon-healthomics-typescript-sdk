import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AnnotationStore } from "./resources/annotation-store.js";
import { AnnotationStores } from "./resources/annotation-stores.js";
import { Configuration } from "./resources/configuration.js";
import { Import } from "./resources/import.js";
import { Operations } from "./resources/operations.js";
import { Referencestore } from "./resources/referencestore.js";
import { Referencestores } from "./resources/referencestores.js";
import { RunGroup } from "./resources/run-group.js";
import { Run } from "./resources/run.js";
import { Runbatch } from "./resources/runbatch.js";
import { Runcache } from "./resources/runcache.js";
import { S3Accesspolicy } from "./resources/s3-accesspolicy.js";
import { Sequencestore } from "./resources/sequencestore.js";
import { Sequencestores } from "./resources/sequencestores.js";
import { Share } from "./resources/share.js";
import { Tags } from "./resources/tags.js";
import { VariantStore } from "./resources/variant-store.js";
import { VariantStores } from "./resources/variant-stores.js";
import { Version } from "./resources/version.js";
import { Workflow } from "./resources/workflow.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Omics. 4 operation(s).
 */
export class AmazonHealthomicsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #annotationStore?: AnnotationStore;
  #annotationStores?: AnnotationStores;
  #configuration?: Configuration;
  #import?: Import;
  #operations?: Operations;
  #referencestore?: Referencestore;
  #referencestores?: Referencestores;
  #run?: Run;
  #runGroup?: RunGroup;
  #runbatch?: Runbatch;
  #runcache?: Runcache;
  #s3Accesspolicy?: S3Accesspolicy;
  #sequencestore?: Sequencestore;
  #sequencestores?: Sequencestores;
  #share?: Share;
  #tags?: Tags;
  #variantStore?: VariantStore;
  #variantStores?: VariantStores;
  #version?: Version;
  #workflow?: Workflow;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_HEALTHOMICS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonHealthomicsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get annotationStore(): AnnotationStore {
    return (this.#annotationStore ??= new AnnotationStore(this.#rawClient, this.#servers, this.#auth));
  }

  get annotationStores(): AnnotationStores {
    return (this.#annotationStores ??= new AnnotationStores(this.#rawClient, this.#servers, this.#auth));
  }

  get configuration(): Configuration {
    return (this.#configuration ??= new Configuration(this.#rawClient, this.#servers, this.#auth));
  }

  get import(): Import {
    return (this.#import ??= new Import(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get referencestore(): Referencestore {
    return (this.#referencestore ??= new Referencestore(this.#rawClient, this.#servers, this.#auth));
  }

  get referencestores(): Referencestores {
    return (this.#referencestores ??= new Referencestores(this.#rawClient, this.#servers, this.#auth));
  }

  get run(): Run {
    return (this.#run ??= new Run(this.#rawClient, this.#servers, this.#auth));
  }

  get runGroup(): RunGroup {
    return (this.#runGroup ??= new RunGroup(this.#rawClient, this.#servers, this.#auth));
  }

  get runbatch(): Runbatch {
    return (this.#runbatch ??= new Runbatch(this.#rawClient, this.#servers, this.#auth));
  }

  get runcache(): Runcache {
    return (this.#runcache ??= new Runcache(this.#rawClient, this.#servers, this.#auth));
  }

  get s3Accesspolicy(): S3Accesspolicy {
    return (this.#s3Accesspolicy ??= new S3Accesspolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get sequencestore(): Sequencestore {
    return (this.#sequencestore ??= new Sequencestore(this.#rawClient, this.#servers, this.#auth));
  }

  get sequencestores(): Sequencestores {
    return (this.#sequencestores ??= new Sequencestores(this.#rawClient, this.#servers, this.#auth));
  }

  get share(): Share {
    return (this.#share ??= new Share(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get variantStore(): VariantStore {
    return (this.#variantStore ??= new VariantStore(this.#rawClient, this.#servers, this.#auth));
  }

  get variantStores(): VariantStores {
    return (this.#variantStores ??= new VariantStores(this.#rawClient, this.#servers, this.#auth));
  }

  get version(): Version {
    return (this.#version ??= new Version(this.#rawClient, this.#servers, this.#auth));
  }

  get workflow(): Workflow {
    return (this.#workflow ??= new Workflow(this.#rawClient, this.#servers, this.#auth));
  }
}
