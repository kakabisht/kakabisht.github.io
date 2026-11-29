---
title: "What do you mean by Distributed Systems, Shared Memory and File Systems"
description: "In this blog, we will focus on what do you mean by Central, Network, and Distributed systems along with Issues while designing a distributed system. We will also be covering Distributed Shared Memory along with coherence protocols. We…"
date: "2021-07-07T18:02:40.000Z"
updated: "2021-07-07T19:04:02.000Z"
categories: ["Distributed"]
tags: ["Architecture of Distributed File Systems","Distributed Computing System Models","Introduction to Distributed File Systems","Introduction to Distributed Shared Memory","Introduction to central system","Introduction to distributed system","Introduction to network system","Issues in Designing a Distributed System","Mechanims used by Distributed File Systems","Services provided by Distributed File Systems","Stateful protocols","Stateful services","Stateless protocols","Stateless services"]
image: "/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/aws-cloud-storage.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/07/07/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/"
---

In this blog, we will focus on what do you mean by Central, Network, and Distributed systems along with Issues while designing a distributed system. We will also be covering Distributed Shared Memory along with coherence protocols. We will be covering the architecture of Distributed File Systems along with design Issues.

_[Image no longer available]_

_Credits: [https://hub.packtpub.com/wp-content/uploads/2018/07/image1-9.png](https://hub.packtpub.com/wp-content/uploads/2018/07/image1-9.png)_

#### A.Centralized System?

In a centralized system, all users are connected to a central network owner or “server”. The central owner stores data, which other users can access, and also user information. This user information may include user profiles, user-generated content, and more. A centralized system is easy to set up and can be developed quickly.

In a centralized system, **all users are connected to a central network owner (i.e server**). The central owner stores data, which other users can access, and also user information. A centralized system is easy to set up and can be developed quickly.

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-4.webp)

**_When to use Centralized System?_**

Majorly used to for Resource Management. For example,

1.  Process Management
2.  Memory Management
3.  I/O Management
4.  File Management

**Advantages of Centralized system,**

-   Simple deployment
-   Can be developed quickly
-   Affordable to maintain
-   Practical when data needs to be controlled centrally

**Disadvantages of Centralized system,**

-   Prone to failures
-   Higher security and privacy risks for users
-   Longer access times to data for users who are far from the server

#### B._Network System?_

A system that facilitates to connect and communicate various autonomous computers over a network**.** An Autonomous computer is an independent computer that has its own local memory, hardware, and O.S. It is self capable to perform operations and processing for a single user.

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-5.webp)

**When to use Network System?**

Majorly used for sharing of resources between the systems i.e Interoperability. For example,

1.  Remote access
2.  Information exchange
3.  Network browsing

**Features of Network OS,**

1.  Environment users are aware of multiplicity of machines.
2.  Control over file placement is done manually by the user.
3.  No implicit sharing of loads.
4.  Performance is badly affected if certain part of the hardware starts malfunctioning.
5.  Remote resources are accessed by either logging into the desired remote machine or transferring data from the remote machine to user’s own machines.

_[Image no longer available]_

_Credits: [https://staticassets.dreamfactory.com/Picture1.png?t=1527092313664&width=745&height=508&name=Picture1.png](https://staticassets.dreamfactory.com/Picture1.png?t=1527092313664&width=745&height=508&name=Picture1.png)_

Here Tightly coupled is an example of Network Operating system and Loosely coupled is an example of distributed systems.

#### C._Distributed System?_

A distributed system is defined as one in which components at networked computers communicate and coordinate their actions only by passing messages. **It is a collection of independent computers that appear to the users of the system as a single computer.**

_[Image no longer available]_

_Credits: [http://www.ejbtutorial.com/wp-content/uploads/2013/09/distributed-system-1024×441.png](http://www.ejbtutorial.com/wp-content/uploads/2013/09/distributed-system-1024×441.png)_

Single computer view of multiple heterogeneous computer systems. i.e global view of Computational power, file system, name space, etc.

**Features of Distributed system,**

1.  Environment users are not aware of multiplicity of machines.
2.  It can be done automatically by the system itself.
3.  Sharing of loads between nodes (load balancing).
4.  It is more reliable or fault tolerant i.e. distributed operating system performs even if certain part of the hardware starts malfunctioning.
5.  Users access remote resources in the same manner as they access local resources.

**Advantages of Distributed Systems,**

-   **Data sharing:** Allow many users to access to a common database.
-   **Resource Sharing:** Expensive peripherals such as color laser printers, photo-type setters and massive archival storage devices are also among the few things that should be sharable.
-   **Communication:** Enhance human-to-human communication, e.g., email, chat.
-   **Flexibility:** Spread the workload over the available machines

**Disadvantages of Distributed systems,**

1.  **Network Problem**
    1.  Network Saturation
    2.  Malfunctioning of network
2.  **Security**
    1.  Security violation since the private data are visible to others over the network

### _Distributed Computing System Models_?

##### A. Mini computer Model:

An extension of Time sharing system,

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-6.webp)

-   User must log on his/her home minicomputer.
-   Thereafter, he/she can log on a remote machine by telnet.

For Resource sharing

-   Database
-   High-performance devices

Example: ARPAnet

##### B. Workstation Model:

1.Process migration

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-7.webp)

-   Users first log on his/her personal workstation.
-   If there are idle remote workstations, a heavy job may migrate to one of them.

2.Problems:

-   What if a user log on the remote machine?
-   How to find an idle workstation?
-   How to migrate a job?

##### C. Work station server model

1.Client workstations

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-10.webp)

-   Disk less
-   Graphic/interactive applications processed in local.
-   All file, Print, HTTP and even cycle computation requests are sent to servers.

2.Server minicomputers

-   Each minicomputer is dedicated to one or more different types of services.

3.Client-Server model of communication

-   RPC (Remote Procedure Call)
-   RMI (Remote Method Invocation)
    -   A Client process calls a server process function.
    -   No process migration invoked

##### D. Processor-Pool Model

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/image-12.webp)

1.Clients:

-   They log in one of terminals
-   All services are dispatched to servers.

2.Servers:

-   Necessary number of processors are allocated to each user from the pool.

Better utilization of resources.

Used for better utilization of resources. Example: Web Search Engines

### _**Issues in Designing a Distributed System**?_

##### 1.Transparency:

The main goal of Distributed system is to make the existence of multiple computers invisible and provide single system image to user.

While users hit search in google.com, They never notice that their query goes through a complex process before google shows them a result.  There are the following types of transparencies

-   Access Transparency
-   Location transparency
-   Replication Transparency
-   Failure Transparency
-   Migration Transparency
-   Concurrency Transparency
-   Performance Transparency
-   Scaling Transparency

##### 2.Reliability:

Distributed systems are expected to be more reliable than centralized systems due to the existence of multiple instances of resources. System failure are of two types:

-   **Fail-stop:** The system stop functioning after detecting the failure.
-   **Byzantine failure:** The system continues to function but gives wrong results.

**The fault-handling mechanism must be designed properly to avoid faults, to tolerate faults and to detect and recover from faults.**

A. **Fault tolerance:**

-   Redundancy technique: To avoid single point of failure.
-   Distributed control: To avoid simultaneous functioning of the servers.

B. **Fault detection and recovery**:

-   Atomic transaction.
-   Stateless server.
-   Acknowledgment and timeout-based retransmissions of messages.

##### 3\. Flexibility:

The design of Distributed operating system should be flexible due to following reasons:

-   **Ease of Modification:**  It should be easy to incorporate changes in the system in a user transparent manner or with  minimum interruption caused to the users.
-   **Ease of Enhancement:** New functionality should be added from time to time to make it more powerful and easy to use.

##### 4.Performance:

A performance should be better than or at least equal to that of running the same application on a single-processor system. Some design principles considered useful for better performance are as below:

-   **Batch if possible:** Batching often helps in improving performance.
-   **Cache whenever possible:** Caching of data at clients side frequently improves over all system performance.
-   **Minimize copying of data:** Data copying overhead involves a substantial CPU cost of many operations.
-   **Minimize network traffic:** It can be improved by reducing inter node communication costs.

##### 5.Scalability:

Distributed systems must be scalable as the number of user increases. **Scalability has 3 dimensions:**

-   **Size:** Number of users and resources to be processed.
-   **Geography:** Distance between users and resources.
-   **Administration:** As the size of distributed systems increases, many of the system needs to be controlled.

A system is said to be scalable if it can handle the addition of users and resources without suffering a noticeable loss of performance or increase in administrative complexity.

##### 6.Heterogeneity:

This term means the diversity of the distributed systems in terms of hardware, software, platform, etc.  Modern distributed systems will likely span different:

-   **Hardware devices:** computers, tablets, mobile phones, embedded devices, etc.
-   **Operating System:** Ms Windows, Linux, Mac, Unix, etc.
-   **Network:** Local network, the Internet, wireless network, satellite links, etc.
-   **Programming languages:** Java, C/C++, Python, PHP, etc.

##### 7.Security:

System must be protected against destruction and unauthorized access. Enforcement of security in a distributed system has the following additional requirements as compared to centralized system:

-   Sender of the message should know that message was received by the intended receiver.
-   Receiver of the message should know that the message was sent by genuine sender.
-   Both sender and receiver should be guaranteed that the content of message were not changed while it is in transfer.

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/1101198958.webp)

_Credits: [https://www.mindmeister.com/export/image/1101198958?height=600&variable\_size=1&width=1200](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/1101198958.webp)_

### _Distributed Shared Memory_

The distributed shared memory (DSM) implements the shared memory model in distributed systems, which have no physical shared memory. **The shared memory model provides a virtual address space shared between all nodes**

Data moves between main memory and secondary memory (within a node) and between main memories of different nodes. Each data object is owned by a node 

-   Initial owner is the node that created object 
-   Ownership can change as object moves from node to node

When a process accesses data in the shared address space, the mapping manager maps shared memory address to physical memory.

**_Issues for the DSM design?_**

1.  Data sharing is implicit, hiding data movement.
2.  Passing data structures containing pointers is easier.

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/88ca7-distributed2bshared2bmemory2b2.webp)

_Credits: [https://programmerprodigycode.wordpress.com/wp-content/uploads/2021/07/88ca7-distributed2bshared2bmemory2b2.png](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/88ca7-distributed2bshared2bmemory2b2.webp)_

#### Coherence Protocols?

DSM Systems make use of data replication, where copies of data are maintained at all the nodes accessing the data. **A fundamental problem with data replication is the difficulty in ensuring that all copies have the same information and that nodes do not access stale data.**

A protocol to keep replicas coherent is needed. Two basic protocols to maintain coherence are the write invalidate protocol and the write update protocol

**_1.Write-invalidate protocol_**

-   A write to shared data invalidates all copies except one before write executes
-   Invalidated copies are no longer accessible

Advantage:

-   Good performance for many updates between reads Per node locality of reference

Disadvantage:

-   In validations sent to all nodes that have copies
-   Inefficient if many nodes access same object

**2\. Write-update protocol**

-   A write to shared data causes all copies to be updated (new value sent, instead of validation)
-   More difficult to implement

Granularity is the size of shared memory unit. **If DSM page size is a multiple of the local virtual memory (VM) management page size, then DSM can be integrated with VM**, i.e. use the VM page handling.

### _Distributed File Systems_

Implement a common file system that can be shared by all autonomous computers in a distributed system. Goals of distributed file system,

1.  Network transparency: Users need not be aware of the physical location of the file to access them.
2.  High availability: Users should have easy access to the file irrespective of physical location.

##### _Architecture of a DFS?_

1.  Files can be stored at **any machine and computation can be performed at any machine.**
2.  When a machine needs to access a file stored on a remote machine, the remote machine performs the necessary file access operations and returns data if read operation is performed. 
3.  **File servers :** dedicated to storing files and performing storage and retrieval operations. 
4.  **Clients :**  Rest machines in the system can be used for computational purposes and can access the files on stored on servers.
5.  Some client machine’s may also be equipped with a local disk storage that can be used for caching remote files, as a swap area or as a storage area.

![](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/dfs-overview.png)

_Credits: [https://docs.microsoft.com/pt-br/windows-server/storage/dfs-namespaces/media/dfs-overview.png](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/dfs-overview.png)_

##### _**Services provided by the distributed file system**?_

1.  **Name Server**: Provides mapping (name resolution) the names supplied by clients into objects (files and directories)
    1.  Takes place when process attempts to access file or directory the first time
2.  **Cache Manager**: Improves performance through file caching
    1.  Caching at the client: When client references file at server
        1.  Copy of data brought from server to client machine
        2.  Subsequent accesses done locally at the client
    2.  Caching at the Server:
        1.  File Saved in memory to reduce subsequent access time

**Different cached copies can become inconsistent. Cache managers have to provide coordination.**

##### _Mechanisms used in distributed file systems?_

**1.Mounting:**

The mount mechanism binds together several filename spaces into a single hierarchically structured name space. Kernel maintains the mount table, mapping mount points to storage devices. Location of mount information,

1.  Mount information maintained at clients
    1.  Each client mounts every file system
    2.  Different clients may not see the same file name space
    3.  If files move to another server, very client need to update its mount table.
2.  Mount information maintained at server:
    1.  Every client see the same filename space
    2.  If files move to another server, mount info at server only needs t change

**2.Caching**:

1.  Improves file system performance by exploiting the locality of reference
2.  When client references a remote file, the file is cached in the main memory of the server (server cache) and at the client (client cache)
3.  When multiple clients modify shared (cached) data, cache consistency becomes a problem
4.  It is very difficult to implement a solution that guarantees consistency

**3.Hints**:

1.  Treat the cached data as hints, i.e. cached data may not be completely accurate
2.  Can be used by applications that can discover that the cached data is invalid and can recover

Example for Hints

1.  After the name of a file is mapped to an address, that address is stored as a hint in the cache
2.  If the address later fails, it is purged from the cache
3.  The name server is consulted to provide the actual location of the file and the cache is updated

**4.Bulk data transfer**:

1.  Observations: 
    1.  Overhead introduced by protocols does not depend on the amount of data transferred in one transaction
    2.  Most files are accessed in their entirety
2.  Common practice: when client requests one block of data, multiple consecutive blocks are transferred

**5.Encryption**:

1.  Encryption is needed to provide security in distributed systems
2.  Entities that need to communicate send request to authentication server
3.  Authentication server provides key for conversation

##### Design Issues in DFS?

**1\. Naming and name resolution** :

-   Solve the problem of system-wide unique names, by partitioning a name space into contexts (geographical, organizational, etc.)
-   Name resolution is done within that context
-   Interpretation may lead to another context

File Name = Context + Name local to context

**2.Name server :**

Process that maps file names to objects (files, directories). Implementation options are,

-   Single name Server
    -   Simple implementation, reliability and performance issues
-   Several Name Servers (on different hosts)
    -   Each server responsible for a domain

For example, Client requests access to file ‘A/B/C’. Local name server looks up a table (in kernel)    Local name server points to a remote server for ‘/B/C’ mapping

**3.Caching:**

-   Caching at the client: Main memory vs. Disk
-   Cache consistency
    -   Server initiated
        -   Server informs cache managers when data in client caches is stale
        -   Client cache managers invalidate stale data or retrieve new data
        -   Disadvantage: extensive communication
    -    Client initiated
        -   Cache managers at the clients validate data with server before returning it to clients
        -   Disadvantage: extensive communication
    -   Prohibit file caching when concurrent-writing
        -   Several clients open a file, at least one of them for writing
        -   Server informs all clients to purge that cached file
    -   Lock files when concurrent-write sharing (at least one client opens for write)

**_4.Writing policy:_**

Once a client writes into a file (and the local cache), when should the modified cache be sent to the server?

-   Options:
    -   Write-through: all writes at the clients, immediately transferred to the servers
        -   Advantage: reliability
        -   Disadvantage: performance, it does not take advantage of the cache
    -   Delayed writing: delay transfer to servers
        -   Advantages: 
            -   Many writes take place (including intermediate results) before a transfer
            -   Some data may be deleted
        -   Disadvantage: reliability
    -   Delayed writing until file is closed at client
        -   For short open intervals, same as delayed writing 
        -   For long intervals, reliability problems

**_5.Availability:_**

We use replication to increase availability, i.e. replicas of files are maintained at different sites/servers

-   Replication issues:
    -   How to keep replicas consistent
    -   How to detect inconsistency among replicas
-   Unit of replication
    -   File
    -   Group of files

**6\. Scalability:**

-   Server-initiated cache invalidation complexity and load grow with size of system.
    -   Do not provide cache invalidation service for read-only files
    -   Provide design to allow users to share cached data
-   Design file servers for scalability: threads, SMPs, clusters

**7\. Semantics:**

A read will return data stored by the latest write

-   Possible options:
    -   All read and writes go through the server
        -   Disadvantage: communication overhead
    -   Use of lock mechanism
        -   Disadvantage: file not always available 

#### Stateful Protocols?

**Stateful** means that there is memory of the past. Previous transactions are remembered and may affect the current transaction.

In a stateful protocol, if a client sends a request to the server, it then expects a response of some kind. Should it fail to receive any response, it will then resend the request.

Examples of stateful protocols are FTP and Telnet.

```
// The state is maintained by the function
private int _number = 0; //initially zero

function int addOne()
{
   _number++;
   return _number;
}
```

**Stateful protocol features:**

-   Stateful protocols frequently provide comparatively better performances to the client. This is possible by way of monitoring the connection information.
-   The stateful applications typically require backing storage.
-   Stateful requests are heavily dependent on the server-side state.
-   TCP sessions will often follow stateful protocol due to both systems maintaining information concerning the session itself throughout its life.

**Some environments require stateful service:**

1.  A server employing server initiated cache validation cannot provide stateless service, since it maintains a record of which files are cached bby which clients
2.  UNIX uses a file descriptors and implicit offsets is inherently stateful. Server must maintain tables to map the file decriptors to inodes, and store the current offset within a file.

_[Image no longer available]_

_Credits: [https://crmtrilogix.com/images/uploaded/stateful.png](https://crmtrilogix.com/images/uploaded/stateful.png)_

#### Stateless Protocols?

**Stateless** means there is no memory of the past. Every transaction is performed as if it were being done for the very first time.

Stateless protocols are the type of network protocols where clients send requests to the server. The server will then respond back in accordance with the current state. There’s no requirement for the server to preserve session information or status concerning each communicating partner for multiple requests.

Examples of Stateless protocols are HTTP, UDP, and DNS are all examples of a stateless protocol.

```
// The state is derived by what is passed into the function

function int addOne(int number)
{
    return number + 1;
}
```

**Stateless protocol features:**

-   Stateless protocols simplify the overall design of the server.
-   The stateless protocol requires a lesser amount of resources. This is because the system does not need to monitor the multiple link communications and details of the session.
-   In a stateless protocol, each packet of information travels on its own without a reference to any other packet.
-   Each communication within a stateless protocol is discrete and has no relation to those that precedes or follows it.

**Disadvantages for using the robust stateless service:**

1.  Longer request messages
2.  Slower request processing
3.  Difficulty in providing UNIX file semantics

**For more information,**

1.  [http://cse.csusb.edu/tongyu/courses/cs461/notes/index.php](http://cse.csusb.edu/tongyu/courses/cs461/notes/index.php)
2.  [https://courses.cs.washington.edu/courses/cse452/](https://courses.cs.washington.edu/courses/cse452/)
3.  [https://www.cl.cam.ac.uk/teaching/2021/ConcDisSys/dist-sys-notes.pdf](https://www.cl.cam.ac.uk/teaching/2021/ConcDisSys/dist-sys-notes.pdf)

**For more information on the following topics,**

1.  How to synchronize distributed systems: [https://programmerprodigy.code.blog/2021/07/07/how-to-synchronize-distributed-systems/](/blogs/how-to-synchronize-distributed-systems/)
2.  How to detect a Deadlock and resolve it in Distributed Systems: [https://programmerprodigy.code.blog/2021/07/07/how-to-detect-a-deadlock-and-resolve-it-in-distributed-systems/](/blogs/how-to-detect-a-deadlock-and-resolve-it-in-distributed-systems/)
3.  Fault Tolerance and Recovery in Distributed systems: [https://programmerprodigy.code.blog/2021/07/07/fault-tolerance-and-recovery-in-distributed-systems/](/blogs/fault-tolerance-and-recovery-in-distributed-systems/)
