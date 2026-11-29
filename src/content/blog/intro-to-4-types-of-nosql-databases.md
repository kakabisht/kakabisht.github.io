---
title: "intro to 4 types of NoSQL databases"
description: "There is no database that fits for all problems. This blog cover the 4 types of NoSQL databases which are Key value pairs, Columnar, Document and Graph. Along with some example of where to use each type of data base."
date: "2021-06-28T17:49:28.000Z"
updated: "2021-06-29T03:21:09.000Z"
categories: ["database"]
tags: ["Columnar data store","Columnar database","Document data store","Document database","Graph data store","Graph database","Key value data store","Key value database","introduction to NoSQL databases"]
image: "/blogs/intro-to-4-types-of-nosql-databases/cloud-db.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/06/28/intro-to-4-types-of-nosql-databases/"
---

There is no one fixed solution for choosing a database. This blog covers the 4 types of NoSQL databases which are Key-value pairs, Columnar, Document, and Graph. Along with some examples of where to use each type of database.

#### What do you mean by a database?

A database is any type of mechanism used for storing, managing, and retrieving information. It is a repository or collection of data.

A database’s implementation and how data is structured will determine how well an application will perform as it scales. There are two primary types of databases, relational and non-relational.  

1.  Relational databases(SQL databases): they use the Structured Query Language to manage information storage and retrieval.
2.  Non-relational databases(NoSQL databases): NoSQL databases are often distributed databases where data is stored on multiple computers or nodes.

_**Each database type is optimized to support a specific type of workload.  Matching an application with the appropriate database type is essential for highly performant and cost-efficient operation.**_

#### _Why to use Non relational data bases?_

While relational databases are highly-structured repositories of information, non-relational databases do not use a fixed table structure. They are schema-less.

Since it doesn’t use a predefined schema that is enforced by a database engine, a non-relational database can use structured, semi-structured, and unstructured data without difficulty.

![](/blogs/intro-to-4-types-of-nosql-databases/schemaless.webp)

_Credits: [https://www.flyingmachinestudios.com/assets/images/posts/datomic/schCredits](https://www.flyingmachinestudios.com/assets/images/posts/datomic/schCredits): [https://www.flyingmachinestudios.com/assets/images/posts/datomic/schemaless.pngemaless.png](https://www.flyingmachinestudios.com/assets/images/posts/datomic/schemaless.pngemaless.png)_

**_NoSQL databases are popular with developers because they do not require an upfront schema design; they are able to build code without waiting for a database to be designed and built._**

#### _How to choose between Consistency, Availability and Partition tolerance(CAP theorem)?_

Most NoSQL databases relax ACID constraints found in relational databases. NoSQL solutions were developed around the purpose of providing high availability and scalability in a distributed environment. To do this, either consistency or durability has to be sacrificed according to CAP theorem. 

_[Image no longer available]_

_Credits: [https://www.researchgate.net/profile/David-Lee-164/publication/323309389/figure/fig2/AS:596430729261057@1519211575897/CAP-theorem-concept-5-II-WHY-YOU-NEED-NOSQL-The-first-reason-to-use-NoSQL-is-because.png](https://www.researchgate.net/profile/David-Lee-164/publication/323309389/figure/fig2/AS:596430729261057@1519211575897/CAP-theorem-concept-5-II-WHY-YOU-NEED-NOSQL-The-first-reason-to-use-NoSQL-is-because.png)_

**By relaxing consistency, distributed systems can be highly available and durable.** It’s possible for data to be inconsistent; a query might return old or stale data. **You might hear this phenomenon described as being eventually consistent.**  Over time, data that is spread across storage nodes will replicate and become consistent. What makes this behavior acceptable is that developers can anticipate this eventual consistency and allow for it.

**Scaling a NoSQL database is easier and less expensive than scaling a relational database because the scaling is horizontal instead of vertical.** NoSQL databases generally trade consistency for performance and scalability.

**NoSQL databases are often run in clusters of computing nodes. Data is partitioned across multiple computers so that each computer can perform a specific task independently of the others.** Each node performs its task without having to share CPU, memory, or storage with other nodes. **This is known as a shared-nothing architecture**.

![](/blogs/intro-to-4-types-of-nosql-databases/eventual-consistency.png)

_Credits: [https://cloud.google.com/datastore/docs/articles/images/balancing-strong-and-eventual-consistency-with-google-cloud-datastore/eventual-consistency.png](/blogs/intro-to-4-types-of-nosql-databases/eventual-consistency.png)_

## _Different types of NoSQL databases_

There are a variety of No SQL data base applications ranging from key value to graph based data bases. A single database can’t be efficient in all the cases and we have to choose a data base efficient for our use case,

### 1.Key value data store:

Saves data as a group of key value pairs, which are made up of two data items that are linked. The link between the items is a “key” which acts as an identifier for an item within the data and the “value”that is the data that has been identified.

![](/blogs/intro-to-4-types-of-nosql-databases/cosmos-db-key-value-schema.webp)

_Credit: [https://www.michalbialecki.com/wp-content/uploads/2018/03/cosmos-db-key-value-schema.png](/blogs/intro-to-4-types-of-nosql-databases/cosmos-db-key-value-schema.webp)_

**Key value systems treat the data as a single opaque collection** which may have different fields for every record. Hence, they generally **use much less memory** while saving and storing the same amount of data, which in turn, increases the performance for certain workloads. In each key value pair,

1.  The key is represented by an arbitrary string
2.  The value can be any kind of data like an image, file, text or document

**_The value is stored as a blob requiring no upfront data modeling. This offers considerable flexibility and more closely follows modern concepts like object-oriented_** **_programming_**. As optional values are not represented by placeholders, it leads to less memory used to store. **The storage of the value as a blob removes the need to index the data to improve performance.** You cannot filter or control whats returned from a request based on the value because the value is opaque.

#### _When to use key value stores ?_

Key-value stores handle size well and are good at processing a constant stream of read/write operations with low latency making them perfect for,

1.  Session management at high scale
2.  User preference and profile stores
3.  Can effectively work as a cache for heavily accessed but rarely updated data

**_Advantages of Key value stores,_**

1.  For most key value stores, the secret to its speed lies in its simplicity. The path to retrieve data is a direct request to the object in memory or on disk.
2.  The relationship between data does not have to be calculated by a query language, there is no optimization performed.
3.  They can exist on distributed systems and don’t need to worry about where to store indexes, how much data exists on each system or the speed of a network with a distributed system they just work.

**_Disadvantages of Key value stores,_**

1.  No complex query filters
2.  All joins must be done in code
3.  No foreign key constraints
4.  No trigger

Some notable examples of Key value data stores are Amazon Dynamo DB, Redis and Aerospike. **_For more information on key value stores, go to my blog focusing more on Key value stores and it’s use cases as well architecture._**

**_[https://programmerprodigy.code.blog/2021/06/28/introduction-to-key-value-data-store-along-with-use-cases/](/blogs/introduction-to-key-value-data-store-along-with-use-cases/)_**

### _**2.Columnar data store:**_

While a relational database is optimized for storing rows of data, typically for transactional applications, **a columnar database is optimized for fast retrieval of columns of data, typically in analytical applications**.

Column-oriented storage for database tables is an important factor in analytic query performance because it drastically reduces the overall disk I/O requirements and reduces the amount of data you need to load from the disk.

![](/blogs/intro-to-4-types-of-nosql-databases/row-vs-column-stores-n.webp)

_Credits: [https://image1.slideserve.com/3103565/row-vs-column-stores-n.jpg](/blogs/intro-to-4-types-of-nosql-databases/row-vs-column-stores-n.webp)_

**Like other NoSQL databases, column-oriented databases are designed to scale “out” using distributed clusters of low-cost hardware to increase throughput, making them ideal for data warehousing and Big Data processing.**

#### Terminologies used in a columnar data store?

1.  **Keyspace** defines how a dataset is replicated. Kind of like a schema in the relational model and it contains all the column families.
2.  **The table** defines the typed schema for a collection of partitions.
    1.  Tables contain partitions, which contain partitions, which contain columns.
3.  **Partition** defines the mandatory part of the primary key all rows. All performant queries supply the partition key in the query.
4.  A **column family** consists of multiple rows.
5.  Each **row** can contain a different number of columns than the other rows. And the columns don’t have to match the columns in the other rows.
6.  Each **column** is contained to its row. It doesn’t span all rows like in a relational database. Each column contains a name/value pair, along with a timestamp. Note that this example uses Unix/Epoch time for the timestamp.

![](/blogs/intro-to-4-types-of-nosql-databases/slide-37-1024.webp)

_Credits: [https://image.slidesharecdn.com/wdcnz-2012-120802171742-phpapp01/95/slide-37-1024.jpg](/blogs/intro-to-4-types-of-nosql-databases/slide-37-1024.webp)_

**Most column stores are traditionally loaded in batches that can optimize the column store process and the data is pretty much always compressed on disk to overcome the increased amount of data to be stored**. Hence we mostly use **Column data stores for data warehousing and data processing**, which is evident in services such as Amazon Redshift.

**Advantages of column data stores**

1.  Column stores are very efficient at data compression and/or partitioning.
2.  Due to their structure, columnar databases perform particularly well with aggregation queries.
3.  Columnar databases are very scalable. As they are well suited to massively parallel processing.
4.  Columnar stores can be loaded extremely fast.

**Disadvantages of column data store**

1.  Updates can be inefficient. The fact that columnar families group attributes, as opposed to rows of tuples, works against it.
2.  If multiple attributes are touched by a join or query, this may also lead to column storage experiencing slower performance.
3.  It’s also slower when deleting rows from columnar systems, as a record needs to be deleted from each of the record files.

Some notable examples of Columnar value data stores are AWS Redshift, Google BigTable, Apache Casandra and Hadoop Base. **_For more information on columnar value stores, go to my blog focusing more on column value stores and it’s use cases as well architecture._**

1.  [https://programmerprodigy.code.blog/2021/06/28/introduction-to-columnar-value-data-store-along-with-use-cases/](/blogs/introduction-to-columnar-value-data-store-along-with-use-cases/)
2.  [https://programmerprodigy.code.blog/2021/06/28/introduction-to-hadoophdfs-and-hbase/](/blogs/introduction-to-hadoophdfs-and-hbase/)

### 3._Document Data store:_

**A document database is a type of non relational database that is designed to store and query data as JSON-like documents**. Document databases make it easier for developers to store and query data in a database by using the same document-model format they use in their application code.

They are flexible, semi structured, and hierarchical nature of documents and document databases allows them to evolve with applications’ needs. **A document database is, at its core, a key/value store with one major exception. Instead of just storing any blob in it, a document db requires that the data will be store in a format that the database can understand.**

![](/blogs/intro-to-4-types-of-nosql-databases/relational-vs-documentdb-imgngssl17.webp)

_Credits: [https://webassets.mongodb.com/\_com\_assets/cms/Relational\_vs\_DocumentDB-imgngssl17.png](/blogs/intro-to-4-types-of-nosql-databases/relational-vs-documentdb-imgngssl17.webp)_

The metadata also allows the document format to be changed at any time without affecting the existing records. Fields can be added at any time, anywhere, with no need to change the physical storage.

#### Terminologies in document data store?

1.  A table is called a collection
2.  A row is called a document
3.  A column in called a field

![](/blogs/intro-to-4-types-of-nosql-databases/rdbms-mongodb-mapping.webp)

_Credits: [https://beginnersbook.com/wp-content/uploads/2017/09/RDBMS\_MongoDB\_Mapping.jpg](/blogs/intro-to-4-types-of-nosql-databases/rdbms-mongodb-mapping.webp)_

**The document model works well with use cases such as catalogs, user profiles, and content management systems where each document is unique and evolves over time.**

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

Some notable examples of Document value data stores are AWS DocumentDB, Mongo DB and Couch DB. **_For more information on document value stores, go to my blog focusing more on document value stores and it’s use cases as well architecture._**

[**_https://programmerprodigy.code.blog/2021/06/28/introduction-to-document-value-data-store-along-with-use-case/_**](/blogs/introduction-to-document-value-data-store-along-with-use-case/)

### _4.Graph data store_:

A graph database is a database designed to treat the relationships between data as equally important to the data itself. Accessing nodes and relationships in a native graph database is an efficient, constant-time operation and allows you to quickly traverse millions of connections per second per core.

Independent of the total size of your dataset, graph databases excel at managing highly-connected data and complex queries.

![](/blogs/intro-to-4-types-of-nosql-databases/aa266-07mbrcvccphms-fd.webp)

_Credits: [https://programmerprodigycode.wordpress.com/wp-content/uploads/2021/06/aa266-07mbrcvccphms\_fd\_.png](/blogs/intro-to-4-types-of-nosql-databases/aa266-07mbrcvccphms-fd.webp)_

#### _Data Modeling ?_

**_Nodes_** are the entities in the graph. They can hold any number of attributes called _properties_. Nodes can be tagged with _labels_, representing their different roles in your domain. Node labels may also serve to attach metadata to certain nodes.

**_Relationships_** provide directed, named, semantically-relevant connections between two node entities. A relationship always has a direction, a type, a start node, and an end node. Like nodes, relationships can also have properties.

**Developing with graph technology aligns perfectly with today’s agile, test-driven development practices**, allowing your graph-database-backed application to evolve with your changing business requirements. As, you are the one dictating changes and taking charge.

**Managing data as graphs is a particularly good fit when the use case involves modifying schemas and accommodating new features, data points, or sources.**

**Due to the efficient way relationships are stored, two nodes can share any number or type of relationships without sacrificing performance.** Although they are stored in a specific direction, relationships can always be navigated efficiently in either direction.

![](/blogs/intro-to-4-types-of-nosql-databases/neo4jpropertygraphmodel.webp)

_Credits: [https://s3.amazonaws.com/dev.assets.neo4j.com/course/graph-data-modeling/images/Neo4jPropertyGraphModel.png](/blogs/intro-to-4-types-of-nosql-databases/neo4jpropertygraphmodel.webp)_

**Graph databases are most useful when handling data containing relationships that have important associated context. Some examples are,**

1.  _Knowledge graphs_.
2.  _Recommendation engines_.
3.  Social networking applications such as LinkedIn and Facebook
4.  _Supply chain management_.
5.  Chat bots

#### _**Advantages of Graph data stores,**_

1.  _More descriptive queries_
2.  _Greater flexibility in adapting your model_
3.  _Greater performance when traversing data relationships_

#### _Disadvantages of Graph data stores,_

1.  Difficult to scale, i.e. Sharding
2.  No standard language.

Some notable examples of Document value data stores are AWS Neptune and Neo 4J. **_For more information on columnar value stores, go to my blog focusing more on document value stores and it’s use cases as well architecture._**

[**_https://programmerprodigy.code.blog/2021/06/28/introduction-to-graph-value-data-store-along-with-a-use-case/_**](/blogs/introduction-to-graph-value-data-store-along-with-a-use-case/)
