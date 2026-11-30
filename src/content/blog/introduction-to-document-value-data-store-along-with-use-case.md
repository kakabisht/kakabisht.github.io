---
title: "Introduction to Document value data store along with a use case"
description: "This blog focuses primarily on document value data stores, its example along with their architecture and features. Example used is Mongo DB."
date: "2021-06-28T17:04:52.000Z"
updated: "2021-06-28T17:09:03.000Z"
categories: ["database"]
tags: ["Introduction to document data store","Introduction to document database","advantages of document data store","architecture of mongodb"]
image: "/blogs/introduction-to-document-value-data-store-along-with-use-case/document-db.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/06/28/introduction-to-document-value-data-store-along-with-use-case/"
---

This blog focuses primarily on document value data stores, its example along with their architecture and features. Example used is Mongo DB.

#### What do you mean by a database?

A database is any type of mechanism used for storing, managing, and retrieving information. It is a repository or collection of data.

A database’s implementation and how data is structured will determine how well an application will perform as it scales. There are two primary types of databases, relational and non-relational.  

1.  Relational databases(SQL databases): they use the Structured Query Language to manage information storage and retrieval.
2.  Non-relational databases(NoSQL databases): NoSQL databases are often distributed databases where data is stored on multiple computers or nodes.

_**Each database type is optimized to support a specific type of workload.  Matching an application with the appropriate database type is essential for highly performant and cost-efficient operation.**_

#### _Why to use Non relational data bases?_

While relational databases are highly-structured repositories of information, non-relational databases do not use a fixed table structure. They are schema-less.

Since it doesn’t use a predefined schema that is enforced by a database engine, a non-relational database can use structured, semi-structured, and unstructured data without difficulty.

![](/blogs/introduction-to-document-value-data-store-along-with-use-case/schemaless.webp)

_Credits: [https://www.flyingmachinestudios.com/assets/images/posts/datomic/schemaless.png](https://web.archive.org/web/20240116050156/https://www.flyingmachinestudios.com/assets/images/posts/datomic/schemaless.png)_

**_NoSQL databases are popular with developers because they do not require an upfront schema design; they are able to build code without waiting for a database to be designed and built._**

**By relaxing consistency, distributed systems can be highly available and durable.** It’s possible for data to be inconsistent; a query might return old or stale data. **You might hear this phenomenon described as being eventually consistent.**  Over time, data that is spread across storage nodes will replicate and become consistent. What makes this behavior acceptable is that developers can anticipate this eventual consistency and allow for it.

![](/blogs/introduction-to-document-value-data-store-along-with-use-case/eventual-consistency.png)

_Credits: [https://cloud.google.com/datastore/docs/articles/images/balancing-strong-and-eventual-consistency-with-google-cloud-datastore/eventual-consistency.png](/blogs/introduction-to-document-value-data-store-along-with-use-case/eventual-consistency.png)_

**Scaling a NoSQL database is easier and less expensive than scaling a relational database because the scaling is horizontal instead of vertical.** NoSQL databases generally trade consistency for performance and scalability.

**NoSQL databases are often run in clusters of computing nodes. Data is partitioned across multiple computers so that each computer can perform a specific task independently of the others.** Each node performs its task without having to share CPU, memory, or storage with other nodes. **This is known as a shared-nothing architecture**.

### _Document Data store:_

**A document database is a type of non relational database that is designed to store and query data as JSON-like documents**. Document databases make it easier for developers to store and query data in a database by using the same document-model format they use in their application code.

They are flexible, semi structured, and hierarchical nature of documents and document databases allows them to evolve with applications’ needs. The document model works well with use cases such as catalogs, user profiles, and content management systems where each document is unique and evolves over time.

**A document database is, at its core, a key/value store with one major exception. Instead of just storing any blob in it, a document db requires that the data will be store in a format that the database can understand.**

So a document database would store the employee information as one document, along with the metadata, enabling the search based on the fields of the entity. Unlike relational databases, document stores are not strongly typed. Document databases get their type information from the data itself, normally store all related information together, and allow every instance of data to be different from any other.

![](/blogs/introduction-to-document-value-data-store-along-with-use-case/relational-vs-documentdb-imgngssl17.webp)

_Credits: [https://webassets.mongodb.com/\_com\_assets/cms/Relational\_vs\_DocumentDB-imgngssl17.png](/blogs/introduction-to-document-value-data-store-along-with-use-case/relational-vs-documentdb-imgngssl17.webp)_

The metadata also allows the document format to be changed at any time without affecting the existing records. Fields can be added at any time, anywhere, with no need to change the physical storage.

#### Terminologies in document data store?

1.  A table is called a collection
2.  A row is called a document
3.  A column in called a field

![](/blogs/introduction-to-document-value-data-store-along-with-use-case/rdbms-mongodb-mapping.webp)

_Credits: [https://beginnersbook.com/wp-content/uploads/2017/09/RDBMS\_MongoDB\_Mapping.jpg](/blogs/introduction-to-document-value-data-store-along-with-use-case/rdbms-mongodb-mapping.webp)_

**Advantages of Document Data stores:**

1.  Instead of grabbing the data from the hard disk during a query, it grabs the data from the RAM and query returns come back much quicker.
2.  Very dynamic schematics architecture for unstructured data and storage options
3.  Sharding for horizontal scalability
4.  Replication is managed internally, so chances of accidental loss of data is negligible.

**Disadvantages of Document data stores:**

1.  No support for transactions, which could lead to data corruption
2.  Pulling data from several collections requires a number of queries, which will inevitably lead to messy code and long turn-around times.
3.  The relationships are not typically well-defined and the resulting duplicate data sets can be hard to handle.
4.  No views, triggers, scripts or stored procedure.

### _Examples for Document data store_

#### _A.Mongo DB_

MongoDB stores data records as documents which are gathered together in collections. Collections are analogous to tables in relational databases. A database stores one or more collections of documents.

A record in MongoDB is a document, which is a data structure composed of field and value pairs. MongoDB documents are similar to JSON objects. The values of fields may include other documents, arrays, and arrays of documents.

**MongoDB stores data records as BSON documents. BSON is a binary representation of JSON documents, though it contains more data types than JSON.**

![](/blogs/introduction-to-document-value-data-store-along-with-use-case/mongodb-for-dbas-bson.svg)

_Credits: [http://crocodillon.com/images/blog/2013/mongodb-for-dbas\_\_bson.png](https://web.archive.org/web/20250505043359/http://crocodillon.com/images/blog/2013/mongodb-for-dbas__bson.png)_

**Some documents created by internal MongoDB processes may have duplicate fields, but _no_ MongoDB process will _ever_ add duplicate fields to an existing user document.**

#### _**Data models?**_

MongoDB allows related data to be embedded within a single document, since there is no foreign key.

1.**Embedded documents** capture relationships between data by storing related data in a single document structure. MongoDB documents make it possible to embed document structures in a field or array within a document.

These schema are generally known as “de-normalized” models, and take advantage of MongoDB’s rich documents

2\. **References** store the relationships between data by including links or _references_ from one document to another. Applications can resolve these references to access the related data.

Normalized data models describe relationships using references between documents. We use normalized data models for,

1.  When embedding would result in duplication of data but would not provide sufficient read performance advantages to outweigh the implications of the duplication.
2.  To represent more complex many-to-many relationships.
3.  To model large hierarchical data sets.

_[Image no longer available]_

_Credits: [https://docs.couchbase.com/server/5.1/data-modeling/\_images/embed-vs-reference-ref-docs.png](https://docs.couchbase.com/server/5.1/data-modeling/_images/embed-vs-reference-ref-docs.png)_

#### _Architecture?_

1.  Shards: mongod servers store the data
2.  Multiple shard servers form a replica set
3.  Replica set maintain same replica of data
4.  Routers: mongos interfaces with clients and routers operations to appropriate shards
5.  Config: Stores collection level metadata

_[Image no longer available]_

_Credits: [https://www.researchgate.net/profile/Aashish\_Prasad/publication/330811881/figure/download/fig1/AS:721618183675904@1549058590096/MongoDB-Architecture-MongoDB-Architecture-UseCases-2017.jpg](https://www.researchgate.net/profile/Aashish_Prasad/publication/330811881/figure/download/fig1/AS:721618183675904@1549058590096/MongoDB-Architecture-MongoDB-Architecture-UseCases-2017.jpg)_

#### _Indexes?_

Indexes support the efficient execution of queries in MongoDB. Without indexes, MongoDB must perform a _collection scan_. If an appropriate index exists for a query, MongoDB can use the index to limit the number of documents it must inspect.

Indexes are special data structures that store a small portion of the collection’s data set in an easy to traverse form. The index stores the value of a specific field or set of fields, ordered by the value of the field.

Use indexes to improve performance for common queries. Build indexes on fields that appear often in queries and for all operations that return sorted results. MongoDB automatically creates a unique index on the `_id` field.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20210804062116/https://docs.mongodb.com/manual/images/index-for-sort.bakedsvg.svg](https://web.archive.org/web/20210804062116/https://docs.mongodb.com/manual/images/index-for-sort.bakedsvg.svg)_

As you create indexes, consider the following behaviors of indexes:

1.  Adding an index has some negative performance impact for write operations. For collections with high write-to-read ratio, indexes are expensive since each insert must also update any indexes.
2.  Collections with high read-to-write ratio often benefit from additional indexes. Indexes do not affect un-indexed read operations.
3.  When active, each index consumes disk space and memory. This usage can be significant and should be tracked for capacity planning, especially for concerns over working set size.

#### _Replication?_

Replication provides redundancy and increases [data availability](https://www.mongodb.com/docs/manual/reference/glossary/#std-term-high-availability). With multiple copies of data on different database servers, replication provides a level of fault tolerance against the loss of a single database server.

In some cases, replication can provide increased read capacity as clients can send read operations to different servers. Maintaining copies of data in different data centers can increase data locality and availability for distributed applications. You can also maintain additional copies for dedicated purposes, such as disaster recovery, reporting, or backup.

_[Image no longer available]_

_Credits:[https://web.archive.org/web/20210804062114/https://docs.mongodb.com/manual/images/replica-set-primary-with-secondary-and-arbiter.bakedsvg.svg](https://web.archive.org/web/20210804062114/https://docs.mongodb.com/manual/images/replica-set-primary-with-secondary-and-arbiter.bakedsvg.svg)_

1.  The primary node receives all write operations and records all changes to its data sets in its operation log.
2.  The secondaries replicate the primary’s oplog and apply the operations to their data sets such that the secondaries’ data sets reflect the primary’s data set.
3.  An arbiter participates in elections but does not hold data .

An arbiter will always be an arbiter whereas a primary may step down and become a secondary and a secondary may become the primary during an election.

#### _Sharding?_

MongoDB uses sharding to provide horizontal scaling. These clusters support deployments with large data sets and high-throughput operations. Sharding allows users to partition a collection within a database to distribute the collection’s documents across a number of shards.

To distribute data and application traffic in a sharded collection, MongoDB uses the shard key. Selecting the proper shard key has significant implications for performance, and can enable or prevent query isolation and increased write capacity. It is important to consider carefully the field or fields to use as the shard key.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20210804061855/https://docs.mongodb.com/manual/images/sharded-cluster-production-architecture.bakedsvg.svg](https://web.archive.org/web/20210804061855/https://docs.mongodb.com/manual/images/sharded-cluster-production-architecture.bakedsvg.svg)_

#### For more information on Mongo DB

1.  [https://geekflare.com/mongodb-sharding-best-practices/](https://www.mongodb.com/docs/manual/)
2.  [https://publish.illinois.edu/assured-cloudcomputing/files/2014/11/Gosh-MongoDB-Architecture.pdf](https://publish.illinois.edu/assured-cloudcomputing/files/2014/11/Gosh-MongoDB-Architecture.pdf)
3.  [https://pepa.holla.cz/wp-content/uploads/2016/11/MongoDB\_Architecture\_Guide.pdf](https://pepa.holla.cz/wp-content/uploads/2016/11/MongoDB_Architecture_Guide.pdf)
