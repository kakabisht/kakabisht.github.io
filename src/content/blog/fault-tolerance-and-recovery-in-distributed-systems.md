---
title: "Fault Tolerance and Recovery in Distributed systems"
description: "In this blog, we will focus on fault tolerance in distributed systems, two phase commit protocol and Voting Protocol. Also focus on recovery in distributed systems, backward and forward error recovery, database modification with state…"
date: "2021-07-07T18:59:31.000Z"
updated: "2021-07-07T19:04:52.000Z"
categories: ["Distributed"]
tags: ["Checkpoints in distributed systems","Recovery in distributed systems","State based approach for recovery in distributed systems","Voting Protocol in distributed system","fault tolerance in distributed systems","two phase commit Protocol in distributed system"]
image: "/blogs/fault-tolerance-and-recovery-in-distributed-systems/fault-tolerance-recovery.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/07/07/fault-tolerance-and-recovery-in-distributed-systems/"
---

In this blog, we will focus on fault tolerance in distributed systems, two phase commit protocol and Voting Protocol. Also focus on recovery in distributed systems, backward and forward error recovery, database modification with state based approach and Checkpoint algorithm. Also a little information on Distributed database.

### A._Fault Tolerance_

Key approaches to design fault tolerant systems:

1.  Commit protocols(well defined failure).
2.  Voting protocols(mask failures).

![](/blogs/fault-tolerance-and-recovery-in-distributed-systems/fault-tolerance-1.webp)

_Credits: [https://www.minitool.com/images/uploads/lib/2020/10/fault-tolerance/fault-tolerance-1.png](/blogs/fault-tolerance-and-recovery-in-distributed-systems/fault-tolerance-1.webp)_

**Atomic actions are basic building blocks in constructing fault tolerant operations, they have following characteristics:**

1.  If the process performing is not aware of the existence of any other active processes and vice -a –versa
2.  If the process performing it does not communicate with other process while the action is being performed
3.  If the process performing it can detect no state changes except performed by itself, and if it does not reveal its state change until the action is complete
4.  If they can be considered to be individual and instantaneous

All the sites should either commit or abort sub-transactions of a transaction in commit protocol,

#### A.The two Phase commit protocol

One of the processes is the coordinator and other processes are cohorts.

**Phase 1: Coordinator**

1.  Coordinator sends a **_Commit\_Request_** message to every cohort requesting the cohorts to commit.
2.  The coordinator waits for the replies.

**Phase 1: Cohort**

1.  On receipt of Commit request
    1.  If the transaction is successful
        1.  Writes undo and redo log on the stable storage.
        2.  Sends **_Agreed_** message to the coordinator.
    2.  Else if transaction is unsuccessful then
        1.  It sends an **_ABORT_** message to the coordinator.

**Phase 2 : Coordinator**

1.  If all the cohorts reply **_agreed_** and the coordinator also agrees, then the coordinator writes a **commit** record in to the LOG. Otherwise it sends an ABORT message to all the cohorts.
2.  The coordinator waits for acks from each cohort.
3.  If an ack does not arrive from any cohort  within time out period, the coordinator resend the commit/abort message to that cohort.
4.  If all the acknowledgements are received , the coordinator writes a COMPLETE record to the log.

**Phase 2 : Cohorts**

1.  On receiving a COMMIT message, a cohort releases all the resources and locks held by it for executing the transaction, and sends an acknowledgement.
2.  On receiving an ABORT message , undoes the transaction using the undo log record, releases all the resources and locks held by it for performing the transaction, and sends an acknowledgement.

_[Image no longer available]_

_Credits: [https://docs.particular.net/nservicebus/azure/two-phase-commit.png](https://docs.particular.net/nservicebus/azure/two-phase-commit.png)_

**What happens when Site failure happens**?

1.  Suppose the coordinator crashes before having written the COMMIT record.
    1.  On recovery- it broadcasts an ABORT msg. to all cohorts. Those who had agreed to commit will simply undo and others will abort the transaction 
2.  After writing the COMMIT but before writing the COMPLETE record.
    1.  On recovery- it broadcasts a COMMIT msg. to all cohorts and waits for acks.
3.  After writing the COMPLETE record.
    1.  On recovery- there is nothing to be done for transaction.
4.  If the Cohorts crashes in Phase-I, 
    1.  On recovery- Coordinator can abort the transaction: not received reply
5.  If the Cohort crashes in Phase-II, i.e. after writing its UNDO and REDO log
    1.  On recovery- the cohort will check with the coordinator whether to abort or to commit the transaction  

**While the two-phase commit protocol guarantees global atomic, its biggest drawback is that is a blocking protocol**. Whenever the coordinator fails, cohort sites will have to wait for its recovery. This is undesirable as these sites may be holding locks on the resources. In the event of message loss, the two-phase protocol will result in the sending of more messages.

#### B.Voting Protocols:

With the voting mechanism, each replica is assigned some number of votes, and a majority of votes must be collected from a process before it can access a replica. The voting mechanism is more fault-tolerant than a commit protocol in that it allows access to data under network partitions, site failures and message losses without compromising the integrity of the data.

It allows access to the data under network partitions, site failures, and message losses without losing the integrity of data lock mechanism is used.

Every replica is assigned a certain number of votes. This information is store on stable storage. A read or write is permitted if a certain number of votes, read quorum or write quorum, respectively, are collected by the requesting process.

1.  Every replica is assigned a certain number of votes\`
2.  Every site has a **lock manager.**
3.  Every file has a **version number.**
4.  Every replica is assigned a certain number of votes.
5.  Read and write permitted only if a certain number of votes are obtained(read quorum) and (Write quorum) by the requesting process.

![](/blogs/fault-tolerance-and-recovery-in-distributed-systems/11203337-ptwo-phase-commit-protocol-1.webp)

_Credits: [https://dzone.com/storage/temp/11203337-ptwo-phase-commit-protocol-1.png](/blogs/fault-tolerance-and-recovery-in-distributed-systems/11203337-ptwo-phase-commit-protocol-1.webp)_

### _B.**Recovery** of a System:_

Failure of a system occurs when the system does not perform its services in the manner specified. Classification of faults,

1.  Process Failure(transaction failure)
2.  System Failure
3.  Secondary storage failure
4.  Communication Medium Failure

#### Backward and forward error recovery

An error is that part of the state that differs from its intended value and can lead to a system failure, and failure recovery is a process that involves restoring an erroneous state to an error free state.

1.  **Forward error recovery:** If the nature of errors and damages caused by faults can be completely and accurately assessed, then it is possible to remove those errors in the process’s state and enable the process to move forward.
2.  **Backward error recovery:** If it is not possible to foresee the nature of faults and to remove all the errors in the process’s state, then the process state can be restored to a previous error free state of the process.

**Backward-error recovery is simpler than forwarding error recovery as it is independent of the fault and the errors caused by the fault.** Thus, a system can recover from an arbitrary fault by restoring to a previous state. The major problems associated with the backward error,

1.  Performance penalty: The overhead to restore a process state to a prior state can be quite high
2.  There is no guarantee that faults will not occur again when processing begins from a prior state
3.  Some component of the system may be unrecoverable

**The forward- error recovery technique on the other hand, incurs less overhead because only those parts of the state that deviate from the intended value need to be corrected.**

![](/blogs/fault-tolerance-and-recovery-in-distributed-systems/cncpt196.webp)

_Credits: [https://docs.oracle.com/cd/B19306\_01/server.102/b14220/img/cncpt196.gif](/blogs/fault-tolerance-and-recovery-in-distributed-systems/cncpt196.webp)_

Logs are used to store the records. Typically all _write_ records need to be logged. There are two types,

1.  write(A)  —> < Ti, A, old value, new\_value>
2.  write(A)   —> <Ti, A, new\_value>

#### _Database modification:_

##### A.Immediate database Modification

1.  Write outputs to the database while the transaction is still active.
2.  Uncommitted modifications.
3.  In the event of a crash, we undo the uncommitted transactions.
4.  Log record: Write <Ti, X, old, new>to the log.
5.  Recovery procedures required are:
    1.  undo(Ti): The old state of the object (used for UNDO)
    2.  redo(Ti): The new state of the object  (used for REDO)

**Deferred database modification:** Deferring the write operations of all the write operations of a transaction partially commits. Log record is typically <To, A, new\_val> and Recovery procedure is Redo(Ti). 

#### B.State based Approach:

**Recovery Point/ Checkpoint**: In the state-based approach or recovery, the complete state of a process is saved when a recovery point is established, and recovering a process involves reinstating its saved state and resuming the execution of the process from that state.

**The recovery point at which check pointing occurs is often referred to as a checkpoint. The process of restoring a process to a prior state is referred to as rolling back the process.**

**Shadow Pages, where only a part of the system state is saved to facilitate recovery.** Whenever a process wants to modify an object, the page containing the object is duplicated and is maintained on stable storage.

The complete state of a process is saved when a recovery point is established and recovering a process involves reinstating its saved state and resuming the execution of the process from that state.

![](/blogs/fault-tolerance-and-recovery-in-distributed-systems/image-10.webp)

#### Recovery in distributed system

**In concurrent systems, several processes cooperate by exchanging information to accomplish a task**. The information exchange can be through a shared memory in the case of shared memory machines or through messages in the case of a distributed.

To undo the effects caused by a failed process at an active process, the active process must also rollback to an earlier state. Thus, in concurrent systems, all cooperating processes need to establish recovery points. **Rolling back processes in concurrent systems is more difficult than in the case of a single process.**

**Rolling back(UNDO) a process can cause further problems,** such as Orphan messages, Domino effect, Live locks and Lost messages. **Single failure can cause an infinite number of rollbacks, preventing the system to make any progress.** The following procedure is followed,

1.  Processes exchange messages.
2.  If a process fails and resumes from a recovery point, then it also affects the other processes with which it interacts.
3.  Other processes also need to be undone.

##### _1.**Consistent set of checkpoints**_

1.  All the checkpoints were local checkpoints.
2.  All the local checkpoints, one from each site, collectively form a global checkpoint  
3.  The problem was the information flow between two sites in the checkpoints.
4.  A recovery line or a strongly consistent set of checkpoints are required.
5.  No information flow in between the time interval i.e. no sending or receiving of messages in the interval.
6.  No orphan messages and no domino effect.

##### 2.Synchronous check pointing and recovery

1.  Takes a consistent set of checkpoints and avoids live lock
2.  The processes coordinate their local check pointing actions.
3.  The checkpoints are **_globally_** consistent.

##### 3.Checkpoint Algorithm

**A.Assumptions:**

1.  Channels are FIFO in nature.
2.  No message transfer during the check pointing process.
3.  Two stages in checkpoints:
    1.  Temporary/tentative checkpoint
    2.  Permanent checkpoint.
4.  Only a single process invokes the algorithm.
5.  No site fails during the algorithm.

**B.Algorithm**:

**1.First Phase:**

1.  An Initiating Process _Pi_ takes a **temporary checkpoint** and requests all the processes to take tentative checkpoints.
2.  Each process informs _Pi_ whether it succeeded in taking the checkpoint i.e. either **YES/NO**
3.  When _Pi_ receives “YES” from all the processes, then converts the temporary checkpoints to permanent.
4.  If it receives “NO” from anyone site too, then all the tentative checkpoints are discarded.

**2\. Second Phase:**

1.  Pi informs all the processes of the decision, it reached at the end of the first phase.
2.  A process, on receiving the message from Pi, will act accordingly.
3.  Thus all or none take permanent checkpoints.

**We get a strongly consistent set of check points because,**

1.  Either all or none of the processes take permanent checkpoints.
2.  No process sends messages after taking a temporary checkpoint until the receipt of the initiating process’s decision, by which time all processes would have taken the checkpoints.

### C._Distributed Database_?

Collections of data that are distributed across multiple physical locations connected over a network. The replication and distribution of databases improve database performance at worksites.

#### Check pointing in Distributed database

Check pointing scheme for DDBS should have 2 objectives:

1.  Normal operations are minimally interfered with by checkpoints
2.  For fast recovery, it is desirable that the checkpoints taken are consistent
3.  Consistency is a transaction–centric (not send & receive messages)
4.  All the updates of the transaction are made or none is made.
5.  Issue is:
    -   which transaction’s updates should be included in the database.
    -   Also how to take local check points in no interfering way.

![](/blogs/fault-tolerance-and-recovery-in-distributed-systems/distributed-database-1024x720.webp)

_Credits: [https://www.provideocoalition.com/wp-content/uploads/distributed\_database-1024×720.png](https://www.provideocoalition.com/wp-content/uploads/distributed_database-1024×720.png)_

**Assumptions about the Check point algorithm in a DDBS:**

1.  The basic unit of user activity is a transaction
2.  Transaction follow some concurrency control protocols
3.  Lamport’s logical clocks are used to associate a time stamp for each transaction.
4.  Site failures are detectable either by network protocol or by  time out mechanism
5.  Network partitioning never occurs

**Basic Idea:**

-   All the participating sites agree upon a special timestamp known as _Global Checkpoint number_ (GCPN)
-   The updates of the transaction which have timestamps ≤ GCPN are included in the checkpoints
-   These checkpoints are called: before-checkpoint-transactions (BCPTs)
-   The updates of the transaction which have timestamps > GCPN are not included in the checkpoints, these are called _after_–_checkpoint-transactions_ (ACPTs)
-   During check pointing ACPTs are active, BCPTs hold. 

**For more information,**

1.  [http://cse.csusb.edu/tongyu/courses/cs461/notes/index.php](http://cse.csusb.edu/tongyu/courses/cs461/notes/index.php)
2.  [https://courses.cs.washington.edu/courses/cse452/](https://courses.cs.washington.edu/courses/cse452/)
3.  [https://www.cl.cam.ac.uk/teaching/2021/ConcDisSys/dist-sys-notes.pdf](https://www.cl.cam.ac.uk/teaching/2021/ConcDisSys/dist-sys-notes.pdf)

**For more information on the following topics,**

1.  What do you mean by Distributed Systems, Shared Memory and File Systems: [https://programmerprodigy.code.blog/2021/07/07/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/](/blogs/what-do-you-mean-by-distributed-systems-shared-memory-and-file-systems/)
2.  How to synchronize distributed systems: [https://programmerprodigy.code.blog/2021/07/07/how-to-synchronize-distributed-systems/](/blogs/how-to-synchronize-distributed-systems/)
3.  How to detect a Deadlock and resolve it in Distributed Systems: [https://programmerprodigy.code.blog/2021/07/07/how-to-detect-a-deadlock-and-resolve-it-in-distributed-systems/](/blogs/how-to-detect-a-deadlock-and-resolve-it-in-distributed-systems/)
