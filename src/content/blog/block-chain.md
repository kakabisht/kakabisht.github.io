---
title: "Block Chain"
description: "it is immutable ,sequential chain of records called Blocks. They can contain transactions,files or any data you like .They are chained together using hashes. It uses hash functions :it takes in input value and that creates an out put…"
date: "2019-12-10T06:52:23.000Z"
updated: "2019-12-15T06:59:07.000Z"
categories: ["Tech trends"]
tags: ["block chain","blockchain concepts","python"]
originalUrl: "https://programmerprodigy.code.blog/2019/12/10/block-chain/"
---

it is **immutable ,sequential chain of records called Blocks. They can contain transactions,files or any data you like .**They are chained together using hashes.

It uses hash functions :it takes in input value and that creates an out put value deterministic of the input value. It takes an input and outputs a hash . A hash is usually as a hexadecimal number.

Blocks have three parts:

1.  Blocks store information about transactions
2.  Blocks store information about who is participating in transaction
3.  They need hashes to distinguish similar blocks

In order for a block to be added to the blockchain , four things must happen:

1.  A transaction must occur
2.  Transaction needs to get verified
3.  It must now be stored in a block
4.  That block must be given a hash

Transactions on the blockchain are not completely anonymous, **personal information about users is limited to their digital signature or username.**

It’s very difficult to go back and alter the contents of the block.That’s because each block contains its own hash,along with the hash of the block before it .If that information is edited in any way ,the hash code changes as well.

To address the issue of trust , blockchain networks have implemented tests for computers that want to join and add block to the chain. for ex :”**proof of work”**

For example:

When a person is buying groceries , he has to pay to the vendor . A user runs a program on their computers and try to solve a complex mathematical problem , called a "hash". When a computer solves the problem by “hashing” a block, its algorithmic work will have also verified the block’s transactions. The completed transaction is publicly recorded and stored as a block on the blockchain, at which point it becomes unalterable.

The transactions are publicly recorded on the block chain , user-data is not completely available (only data that the user allows is available on the block chain).

In order to conduct a transaction on the Bitcoin network, participants must run a program called  a " wallet". Now each wallet contains 2 keys1.Public key :location where transactions are deposited to and withdrawn from2.Private key: user's digital signature ,which is shortened and processed through a series of complicated mathematical arguments to form public key

A real life example for this will be :a school locker and the private key as the locker combination. Teachers, students, and even your crush can insert letters and notes through the opening in your locker. However, the only person that can retrieve the contents of the mailbox is the one that has the unique key.

Single Public chain:

Block chain discourages the existence of multiple blockchains through a process called"consensus" .This protocol is often refereed to as it's greatest strength and greatest weakness.

Theoretically ,Hacker proof :

1.  51% attack rule
2.  double spending

Applications:

1.  **Bank Use**
2.  **Use in cryptocurrency**
3.  **Healthcare Uses**
4.  Property Records use
5.  **Smart contracts**
6.  Supply chain use
7.  **Uses in voting**

Advantages of a block chain:

1.  Accuracy of the chain
2.  Cost Reductions
3.  **Decentralization**
4.  Efficient Transactions
5.  **Private Transactions**
6.  **Secure Transactions**
7.  **Transparency**

---

Disadvantages of block chain:

1.  Technology Cost : the computational power that is being used to validate transactions ,such as “**pow”**
2.  Speed Inefficiency
3.  Illegal Activity
4.  Central Bank Concerns
5.  Hack Susceptibility: 51% attacks and double spending .

_[Image no longer available: https://hackernoon.com/hn-images/0\*gQD\_F\_gpr9DkmHSn]_
