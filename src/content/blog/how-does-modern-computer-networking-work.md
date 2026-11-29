---
title: "How does modern computer networking work?"
description: "Hello, this blog contains basics of computer networking."
date: "2021-01-19T07:41:06.000Z"
updated: "2021-01-20T03:23:19.000Z"
categories: ["computer networking"]
tags: ["Application layer","Bandwidth and Queue of the Router:","Bellman Ford","CSMA/CA","CSMA/CD","Carrier Sense Multiple Access with Collision Avoidance","Carrier Sense Multiple Access with Collision Detection","Checksum","Congestion Control","Cyclic redundancy check(CRC)","DNS","DNS Query","DNS Response","DNS resolver","Data Link Layer","Demand Priority","Domain Name System","Email Protocols","Error Correction","Error detection","Flow Control","Go back N ARQ","Go-Back-N Automatic Repeat Request","HTTP","HTTP Request","HTTP Response","HTTPS","Hamming code","IP Header","IPv4","IPv6","Media Access Control","Network Layer","Network performance","OSI Model","Open System Interconnection model","POrt","Parity check","Peer to peer model","Routing","Selective Repeat ARQ","Selective Repeat Automatic Repeat Request","Sliding Window Protocol","Socket","TCP","TCP header","TCP/IP Model","Token Passing","Transmission Control Protocol","Transmission Control Protocol/Internet Protocol","Transport layers","User Datagram Protocol","client server model","computer networking","computer networks"]
image: "/blogs/how-does-modern-computer-networking-work/ac-cn-blog.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/01/19/how-does-modern-computer-networking-work/"
---

**_Some basic key definitions:_**

1.  **Bandwidth**: Data transferred per unit time. So 10 Mbps is equal to transfer of 10 million bits every second.
2.  **Throughput**: Total data transmission for a specified time range.
3.  **Latency**: Transfer delay of of data packets
4.  **Router**: It helps you connect multiple devices to the Internet, and connect the devices to each other.
    1.  A router acts as a dispatcher, choosing the best route for your information to travel.
5.  **Internet Protocol (IP)**: Is the address system of the Internet and has the core function of delivering packets of information from a source device to a target device.

![](/blogs/how-does-modern-computer-networking-work/image-02027792.webp)

**_Q.Is there any difference between URL, URN and URI?_**

1.  Uniform Resource Identifier: A string of characters used to identify a name or a resource on the Internet. A URI has two specializations known as URL and URN.
2.  Uniform Resource Locator: Specifies where an identified resource is available and the mechanism for retrieving it. A URL defines how the resource can be obtained.
3.  Uniform Resource Name: Uses the URN scheme, and does not imply availability of the identified resource

Both URNs (names) and URLs (locators) are URIs, and a particular URI may be both a name and a locator at the same time.

![](/blogs/how-does-modern-computer-networking-work/2id7u.webp)

## _application Architecture_

#### _**1.Client Server Model:**_

The client computer sends a request for data to the server through the internet, the server accepts the requested, process it and deliver the data packets requested back to the client. One special feature is that the server computer has the potential to manage numerous clients at the same time.

A single client can connect to numerous servers at a single timestamp, where each server provides a different set of services to that specific client. **It creates a centralized network.**

An example, would be my computer and the WordPress server.

_[Image no longer available]_

#### _2.Peer to Peer Model:_

All the computers and devices that are part of them are referred to as peers, and they share and exchange workloads. Each peer in a peer-to-peer network is equal to the other peers. There are no privileged peers, and there is no primary administrator device in the center of the network.

The primary goal of peer-to-peer networks is to share resources and help computers and devices work collaboratively, provide specific services, or execute specific tasks. **It creates a decentralized network.**

An example would be torrent sites, as transfer of data happens from peer to peer.

![](/blogs/how-does-modern-computer-networking-work/image-ca9e21b5.webp)

#### _3.Open System Interconnection model(OSI Model)_:

The OSI model can be seen as a universal language for computer networking. It’s based on the concept of splitting up a communication system into seven abstract layers, each one stacked upon the last.

_[Image no longer available]_

**_1.Application Layer:_**

Acts as an interface between users and software applications. Data is packed from this interaction to transmit. **Application layer is responsible for the protocols and data manipulation that the software relies on to present meaningful data to the user.**

**_2.Presentation Layer:_**

Preparing data by converting it into binary code, so that it can be used by the application layer. **The presentation layer is responsible for translation, encryption, and compression of data.**

**_3.Session Layer:_**

The time between when the communication is opened and closed is known as the session.

**The session layer ensures that the session stays open long enough to authenticate, authorize and transfer all the data being exchanged,** and then promptly closes the session in order to avoid wasting resources.

**_4.Transport Layer:_**

Responsible for end-to-end communication between the two devices. This includes **taking data from the session layer and breaking it up into chunks called segments** before sending it. **The transport layer on the receiving device is responsible for reassembling the segments into data the session layer can consume**. The transport layer is also responsible for flow control and error control.

1.  Flow control determines an optimal speed of transmission to ensure that a sender with a fast connection doesn’t overwhelm a receiver with a slow connection.
2.  Performs error control on the receiving end by ensuring that the data received is complete, and requesting a re-transmission if it isn’t.

**_5.Network layer:_**

Responsible for facilitating data transfer between two different networks. If the two devices communicating are on the same network, then the network layer is unnecessary. **The network layer breaks up segments from the transport layer into smaller units, called packets, on the sender’s device, and reassembling these packets on the receiving device.**

**_6.Data Link layer:_**

Facilitates data transfer between two devices on the same network. **The data link layer takes packets from the network layer and breaks them into smaller pieces called frames.**

Like the network layer, the data link layer is also responsible for flow control and error control in intra-network communication . The transport layer only does flow control and error control for inter-network communications.

**_7.Physical layer:_**

This layer includes the physical equipment involved in the data transfer, such as the cables and switches. **This is also the layer where the data gets converted into a bit stream, which is a string of 1s and 0s.** The physical layer of both devices must also agree on a signal convention so that the 1s can be distinguished from the 0s on both devices.

![](/blogs/how-does-modern-computer-networking-work/72b87-picture1.webp)

##### _For more information on OSI model,_

1.  [https://www.youtube.com/watch?v=-6Uoku-M6oY](https://www.youtube.com/watch?v=-6Uoku-M6oY)
2.  [https://www.freecodecamp.org/news/osi-model-networking-layers-explained-in-plain-english/](https://www.freecodecamp.org/news/osi-model-networking-layers-explained-in-plain-english/)

#### _4.Transmission Control Protocol/Internet Protocol (TCP/IP) Model:_

Transmission Control Protocol/Internet Protocol (TCP/IP) network provides a framework for transmitting this data, and it requires some basic information from us to move this data.

There was redundancy and repetition of functionalities in different layers in OSI Model, **So we combined Application, Presentation and Session Layer into one layer called Application layer.** This layer was responsible for all the functionalities of three layers.

![](/blogs/how-does-modern-computer-networking-work/a2edb-tcpip-5-layer-overview.webp)

**_1.Application Layer:_**

1.  Responsible for the protocols and data manipulation that the software relies on to present meaningful data to the user.
2.  Responsible for converting data into binary code, encrypting data and compressing data, before beginning the session.
3.  Responsible for ensuring that the session stays open long enough to authenticate, authorize and transfer all the data being exchanged, and then promptly closes the session in order to avoid wasting resources.

**_2.Transport Layer:_**

Establishes the connection between applications running on different hosts. It keeps track of the processes running in the applications above it by assigning port numbers to them and uses the Network layer to access the TCP/IP network.

**_3.Network Layer:_**

Responsible for creating the packets that move across the network. It uses IP addresses to identify the packet’s source and destination.

**_4.Data Link Layer:_**

Responsible for creating the frames that move across the network. These frames encapsulate the packets and use MAC addresses to identify the source and destination.

**_5.Physical Layer:_**

The Physical layer encodes and decodes the bits found in a frame and includes the transceiver that drives and receives the signals on the network.

_[Image no longer available]_

##### _For more information on tcp/IP model,_

1.  [https://www.youtube.com/watch?v=3b\_TAYtzuho](https://www.youtube.com/watch?v=3b_TAYtzuho)

#### _Network Performance:_

We have to minimize the Delay and Packet Loss, and maximize Throughput.

![](/blogs/how-does-modern-computer-networking-work/image.webp)

1.  _**D(proc):**_ Between the time the packet is correctly received at the head node of the incoming link and the time the packet is assigned to an outgoing link queue for transmission.
2.  **_D(queue):_** Between the time the packet is assigned to a queue for transmission and the time it starts being transmitted. During this time, the packet waits while other packets in the transmission queue are transmitted.
3.  **_D(trans):_** Between the times that the first and last bits of the packet are transmitted.
4.  **_D(prop):_** Between the time the last bit is transmitted at the head node of the link queue and the time the last bit is received at the next router. This is proportional to the physical distance between transmitter and receiver.

```
Total Delay= D(proc)+ D(delay) + D(trans) + D(prop)
```

### _Application Layer_

Protocols Used in Application Layer are:

**_1\. Hyper Text Transfer Protocol(HTTP):_**

This is a basis for data communication in the internet. The data communication starts with a request sent from a client and ends with the response received from a web server.

_[Image no longer available]_

**_Various Methods used are:_**

1.  **GET Method**: Requests a representation of the specified resource. Requests using `GET` should only retrieve data.
2.  **HEAD Method**: Asks for a response identical to that of a `GET` request, but without the response body.
3.  **POST Method**: Used to submit an entity to the specified resource, often causing a change in state or side effects on the server.
4.  **PUT Method:** Replaces all current representations of the target resource with the request payload.

### HTTP Request:

A simple request message from a client computer consists of the following components:

1.  A request line to get a required resource. It contains Method, Path and HTTP version.
2.  Headers. They contain name value pairs.
3.  An empty line.
4.  A message body which is optional. Contains extra information to be delivered to the server.

![](/blogs/how-does-modern-computer-networking-work/image-1459e26f.webp)

### HTTP Response:

A simple response from the server contains the following components:

1.  HTTP Status Code. It contains HTTP version, Status code and Response
2.  Headers. They contain name value pairs.
3.  An empty line.
4.  A message body which is optional. Contains extra information to be delivered to the host.

![](/blogs/how-does-modern-computer-networking-work/http-responsemessageexample.png)

**_Types of Status Code:_** For example 404 or 502 error code,

1.  1XX: Information regarding message
2.  2XX: Information regarding success
3.  3XX: Information regarding Re directional
4.  4XX: Information regarding Client
5.  5XX: Information regarding Server

### HTTPS OVER HTTP ?

_HTTPS is the secured HTTP protocol required to send and receive information securely over internet. Nowadays it is mandatory for all websites to have HTTPS protocol to have secured internet._

Besides the security and encryption, the communication structure of HTTPS protocol remains same as HTTP protocol as explained above.

![](/blogs/how-does-modern-computer-networking-work/image-3c6e5370.png)

### 2.Domain Name System(DNS):

It’s like a global phone book of the internet which contains numeric addresses instead of alphabetic addresses. DNS is a protocol used for exchanging information on the internet, using domain names as the upper layer to match to IP address as the layer beneath it.

End users access information using domain names, not IP addresses, for example, you are searching for my blog, now instead of remembering the site’s IP address number, you just have to remember the site’s name to connect and access information from it.

![](/blogs/how-does-modern-computer-networking-work/image-1f05aa22.webp)

**_There are 4 DNS servers involved in loading a webpage:_**

1.  **_DNS re**cursor**_ –** A server designed to receive queries from client machines through applications such as web browsers and resolve these queries. **Caching is a data persistence process that helps short-circuit the necessary requests by serving the requested resource record earlier in the DNS lookup.**
    1.  The recursor can be thought of as a librarian who is asked to go find a particular book somewhere in a library.
2.  **Root nameserver** – The root server is the first step in translating human readable host names into IP addresses.
    1.  It can be thought of like an index in a library that points to different racks of books – typically it serves as a reference to other more specific locations.
3.  **TLD nameserver** – The top level domain server (TLD) is the next step in the search for a specific IP address, and it hosts the last portion of a host name, for example .in or .com.
    1.  It can be thought of as a specific rack of books in a library.
4.  **Authoritative nameserver** – The authoritative nameserver is the last stop in the nameserver query. If the authoritative name server has access to the requested record, it will return the IP address for the requested host name back to the DNS Recursor that made the initial request.
    1.  It can be thought of as a dictionary on a rack of books, in which a specific name can be translated into its definition.

#### _What is a DNS resolver?_

The DNS resolver is the first stop in the DNS lookup, and it is responsible for dealing with the client that made the initial request. The resolver starts the sequence of queries that ultimately leads to a URL being translated into the necessary IP address.

![](/blogs/how-does-modern-computer-networking-work/image-b9f0d1b3.webp)

## DNS Query and Response:

The DNS messages are sent over UDP( smaller than 512 bytes for common requests and responses) or TCP. 

![](/blogs/how-does-modern-computer-networking-work/68escu5.webp)

1.  **Question Section:**This is a section consisting of one or more question records. It is present on both query and response messages.
2.  **Answer Section:** This is a section consisting of one or more resource records. It is present only on response messages. This section includes the answer from the server to the client (resolver).
3.  **Authoritative Section:** This is a section consisting of one or more resource records. It is present only on response messages. This section gives information (domain name) about one or more authoritative servers for the query.
4.  **Additional Information Section:** This is a section consisting of one or more resource records. It is present only on response messages. This section provides additional information that may help the resolver.

_Information about flags in header:_

1.  **QR (query/response):** This is a 1-bit subfield that defines the type of message. If it is 0, the message is a query. If it is 1, the message is a response.
2.  **OpCode:** This is a 4-bit subfield that defines the type of query or response (0 if standard, 1 if inverse, and 2 if a server status request).
3.  **AA (authoritative answer):** This is a 1-bit subfield. When it is set (value of 1)it means that the name server is an authoritative server. It is used only in a response message.
4.  **TC (truncated):** This is a 1-bit subfield. When it is set (value of 1), it means that the response was more than 512 bytes and truncated to 512.
5.  **RD (recursion desired):** This is a 1-bit subfield. When it is set (value of 1) it means the client desires a recursive answer.
6.  **RA (recursion available):** This is a 1-bit subfield. When it is set in the response, it means that a recursive response is available.
7.  **Reserved:** This is a 3-bit subfield set to 000.
8.  **RCode:** This is a 4-bit field that shows the status of the error in the response.

_[Image no longer available]_

### 3._**Email Protocols:**_

_[Image no longer available]_

When ever we are sending mail from Bob to Alice, the protocol followed will be,

1.  Bob will send the email to his mail server using SMTP.
2.  Bob’s server is going to check if Alice also has the same mail server.
    1.  If they have same mail server then mail server will allow Alice to pull mail directly from it. An example for Inter organization mail communication.
    2.  If they have different Mail server then, Bob’s mail server will send the mail to Alice’s mail server and then Alice will be able to pull her mail from her mail server.

![](/blogs/how-does-modern-computer-networking-work/image-f59457e1.webp)

### Q._What do you mean by a Port and a Socket?_

1.  Port: Just as the IP address identifies the computer, The network port identifies the application or service running on the computer.
    1.  A port number uses 16 bits and so can therefore have a value from **0** to **65535** decimal
2.  Socket: A connection between two computers uses a socket**.** It is a tuple of IP address and Port.

![](/blogs/how-does-modern-computer-networking-work/image-e3a4666d.webp)

1.  Host A has an application running on port 7, It creates a socket or an endpoint to send /receive information.
2.  Host B also has an application running on port 81, It creates a socket or an endpoint to send/ receive information.
3.  Host A and B can communicate over internet/network using their respective sockets.

##### For more information on Sockets and ports,

1.  [http://www.steves-internet-guide.com/tcpip-ports-sockets/](http://www.steves-internet-guide.com/tcpip-ports-sockets/)
2.  [For code on Socket programming in java and python](https://github.com/kakabisht/CN_Lab/tree/master/socket_programmin)

## Transport Layers:

#### _**1.Transmission Control Protocol (TCP):**_

The computer sending the data connects directly to the computer it is sending the data it to, and stays connected for the duration of the transfer.

A real life comparison to this method would be to pick up the phone and call a friend. Your friend picks up the phone and responds with a hello or a an acknowledgment that he his free to talk right now. When he gives you an acknowledgement, then you start speaking. You have a conversation and when it is over, you both hang up, releasing the connection.

![](/blogs/how-does-modern-computer-networking-work/image-f597dc86.webp)

This proves the point that TCP connections are:

1.  A three way setup, connection request -> Acknowledgment -> Start sending data,
2.  Connection Oriented
3.  Reliable

**TCP is a connection-oriented Layer. It moves data in a continuous, unstructured byte stream. Sequence numbers identify bytes within that stream.**

![](/blogs/how-does-modern-computer-networking-work/image-6619ac8e.webp)

1.  **Source Port** and **Destination Port fields** (16 bits each) identify the end points of the connection.
2.  **Sequence Number field** (32 bits) specifies the number assigned to the first byte of data in the current message. Under certain circumstances, it can also be used to identify an initial sequence number to be used in the upcoming transmission.
3.  **Acknowledgement Number field** (32 bits) contains the value of the next sequence number that the sender of the segment is expecting to receive, if the ACK control bit is set.
4.  **Data Offset(a.k.a. Header Length) field** (variable length) tells how many 32-bit words are contained in the TCP header. This information is needed because the Options field has variable length, so the header length is variable too.
5.  **Reserved field** (6 bits) must be zero.
6.  **Flags field** (6 bits) contains the various flags:
    1.  URG—Indicates that some urgent data has been placed.
    2.  ACK—Indicates that acknowledgement number is valid.
    3.  PSH—Indicates that data should be passed to the application as soon as possible.
    4.  RST—Resets the connection.
    5.  SYN—Synchronizes sequence numbers to initiate a connection.
    6.  FIN—Means that the sender of the flag has finished sending data.
7.  **Window field** (16 bits) specifies the size of the sender’s receive window .
8.  **Checksum field** (16 bits) indicates whether the header was damaged in transit.
9.  **Urgent pointer field** (16 bits) points to the first urgent data byte in the packet.
10.  **Options field** (variable length) specifies various TCP options.
11.  **Data field** (variable length) contains upper-layer information.

##### _Applications where TCP is used are:_

1.  Emails
2.  Online Transactions
3.  Socket Programming

#### _**2.User Datagram Protocol (UDP):**_

UDP does not connect directly to the receiving computer like TCP does, but rather sends the data out and relies on the devices in between the sending computer and the receiving computer to get the data where it is supposed to go properly.

A real life comparison to this method would be to be send a letter to friend via postal service. You put the letter in the postbox, and then you hope it reaches the destination. Sometimes it does not reach the destination.

_[Image no longer available]_

This proves the point that UDP connections are:

1.  No acknowledgements are involved.
2.  Fast but no reliable.

**UDP is a connection-less Layer. It has Checksum value for basic detection of faulty data packets.**

![](/blogs/how-does-modern-computer-networking-work/udp-header-format.png)

1.  **Source Port** and **Destination Port fields** (16 bits each) identify the end points of the connection.
2.  **Length field** (16 bits) specifies the length of the header and data.
3.  **Checksum field** (16 bits) allows packet integrity checking or error detection in the packet.

##### _Applications where UDP is used are:_

1.  YouTube
2.  Online Images

### Sliding Window Protocol:

A window is a space that holds or can hold multiple bytes. For example, if there is a window of 1000 bytes and the size of the individual message or frame is 100 bytes long. There could be a maximum of 10 messages at any time in the window.

The sliding window is a technique for sending multiple frames at a time. In this technique, each frame has sent from the sequence number. The sequence numbers are used to find the missing data in the receiver end. The purpose of the sliding window technique is to avoid duplicate data, so it uses the sequence number.

##### _**1.Go-Back-N Automatic Repeat Request**(**Go back N ARQ):**_

It is a data link layer protocol that uses a sliding window method. In this, if any frame is corrupted or lost, all subsequent frames have to be sent again.

If the receiver receives a corrupted frame, it cancels it. The receiver does not accept a corrupted frame. When the timer expires, the sender sends the correct frame again.

![](/blogs/how-does-modern-computer-networking-work/image-0c46cbc3.webp)

##### _**2.Selective Repeat Automatic Repeat Request(Selective Repeat ARQ):**_

The Go-back-N ARQ protocol works well if it has fewer errors. But if there is a lot of error in the frame, lots of bandwidth loss in sending the frames again. So, we use the Selective Repeat ARQ protocol. In this protocol, the size of the sender window is always equal to the size of the receiver window. The size of the sliding window is always greater than 1.

If the receiver receives a corrupt frame, it does not directly discard it. It sends a negative acknowledgment to the sender. The sender sends that frame again as soon as on the receiving negative acknowledgment. There is no waiting for any time-out to send that frame.

![](/blogs/how-does-modern-computer-networking-work/image-37ed9261.webp)

When we have network issue, then we reduce the window size by half to debug the issue. When the window size reaches 1, it is called as Silly window.

### Flow Control:

Flow control methods are techniques that determine the data flow between sender and receiver. **It determines how much data should be send by the sender before receiving acknowledgement.** It makes sender to wait for some sort of an acknowledgement before continuing to send some more data.

1.  Avoids the sender from overwhelming the receiver
2.  Sender transmits the data slowly to the receiver

![](/blogs/how-does-modern-computer-networking-work/image-e33b8da2.webp)

Algorithms Used for Flow control are [Nagle, Karn and Patridge, and Jacobson.](http://pages.cs.wisc.edu/~suman/courses/640/s18/tcp-part2.pdf)

### _Congestion Control:_

Congestion is a situation in Communication Networks in which too many packets are present in a part of the subnet, performance degrades.

**Congestion in a network may occur when the load on the network is greater than the capacity of the network.**

1.  Avoid senders from overwhelming the network
2.  Transmits the data to the network slowly

Network congestion occurs in case of traffic overloading. We have two Algorithms to help to regulate rate of data transmission and reduces congestion,

**1.Leaky Bucket:**

Suppose we have a bucket with a hole at the bottom of it, now we may input water into the bucket at any rate but the water will pour at a constant rate from the bottom.

![](/blogs/how-does-modern-computer-networking-work/43d3ace723f01193afc7043382b967b8.webp)

[Java code for leaky bucket algorithm](https://github.com/kakabisht/CN_Lab/tree/master/flow_control)

**2.Token Bucket:**

To over come the problem of water overflowing in the leaky bucket. We use Token bucket, it has a finite set of tokens. Each packet is given a token, if token are finished then the packet has to wait in a queue, until token becomes available.

![](/blogs/how-does-modern-computer-networking-work/image-b2593139.webp)

[Java code for token bucket algorithm](https://github.com/kakabisht/CN_Lab/tree/master/flow_control)

**It’s recommended to first put a token bucket and then a leaky bucket in the network.**

#### Q.How to reduce packet drops?

**_1.Additive Increase Multiplicative Decrease(AIMD):_**

It checks the traffic in the network and

1.  If there is less traffic in the network, then increase the window size by 1.
2.  If there is more traffic in the network, then decrease the window size by half.

**_2.Random Early Detection(RED):_**

It calculates the probability of a packet to be dropped, If the probability is high it will drop it otherwise will enqueue it.

_[Image no longer available]_

1.  [http://www.eecs.umich.edu/courses/eecs489/w07/LectureSlides/lec8\_tcp.pdf](http://www.eecs.umich.edu/courses/eecs489/w07/LectureSlides/lec8_tcp.pdf)
2.  [https://web.cs.wpi.edu/~rek/Undergrad\_Nets/C02/TCP\_SlidingWindows.pdf](https://web.cs.wpi.edu/~rek/Undergrad_Nets/C02/TCP_SlidingWindows.pdf)

##### For more Information on flow and congestion control:

### Network Layer:

### Bandwidth and Queue of the Router:

How to decide which source will be allowed to first input data packets in Queue router, to solve this we have three strategies

![](/blogs/how-does-modern-computer-networking-work/f06-01-9780123850591.webp)

1.  First in First out: Which ever data packet is first received by the Queue router will be sent on the output link. This approach does not work as different data packages have different sizes.
2.  Priority Queue: Which ever data packet has more priority than the other will be sent on the output link.
3.  Fair Queuing: Each source receives a time slice to send it’s packet, for example source 1 and source 2 both have a time slice of a min.

#### IP Header:

IP header is the peace of information that is inserted by the IP layer while sending the network packet to the remote peer.

1.  For a received message from the peer, the IP layer removes the header.  The header information works as a piece of control information for the user data.
2.  Mainly the IP header does end to end routing and ensures the quality of service. 

_[Image no longer available]_

The IP packet format consists of these fields:

1.  **Version field** (4 bits) indicates the version of IP currently used.
2.  **IP Header Length (IHL) field** (4 bits) indicates how many 32-bit words are in the IP header.
3.  **Type-of-service field** (8 bits) specifies how a particular upper-layer protocol would like the current datagram to be handled. Datagrams can be assigned various levels of importance through this field.
4.  **Total Length field** (16 bits) specifies the length of the entire IP packet, including data and header, in bytes.
5.  **Identification field** (16 bits) contains an integer that identifies the current datagram. This field is used to help reconstruct datagram fragments.
6.  **Flags field** (4 bits; one is not used) controls whether routers are allowed to fragment a packet and indicates the parts of a packet to the receiver.
7.  **Time-to-live field** (8 bits) maintains a counter that gradually decrements to zero, at which point the datagram is discarded. This keeps packets from looping endlessly.
8.  **Protocol field** (8 bits) indicates which upper-layer protocol receives incoming packets after IP processing is complete.
9.  **Header Checksum field** (16 bits) helps ensure IP header integrity.
10.  **Source Address field** (32 bits) specifies the sending node.
11.  **Destination Address field**(32 bits) _s_pecifies the receiving node.
12.  **Options field** (32 bits) allows IP to support various options, such as security.
13.  **Data field** (32 bits) contains upper-layer information.

**Fragmentation**: To distinguish between the ending of a data packet and starting of the another one.

![](/blogs/how-does-modern-computer-networking-work/image-15080d8b.webp)

**_1.IPv4 addresses_**:

An IPv4 address is 32 bit address that uniquely and universally defines the connection of a device.

**Address Space**

An address space is the total number of addresses used by IPv4 protocol. If **N bit** address is used, the total addresses in the address space will be **2N.** IPv4 uses **32 bit** addresses then the total number of addresses in the address space is

**232 = 42, 94,967,296**

![](/blogs/how-does-modern-computer-networking-work/image-5ab4a046.webp)

**_2.IPv6 addresses_**:

An IPv6 address is 64 bit address that uniquely and universally defines the connection of a device.

**Address Space**

An address space is the total number of addresses used by IPv6 protocol. If **N bit** address is used, the total addresses in the address space will be **2N.** IPv6 uses **64 bit** addresses then the total number of addresses in the address space is

**264 = 18,446,744,073,709,552,000**

_[Image no longer available]_

##### For more information on Logical addressing,

1.  [https://notesformsc.org/logical-addressing/](https://notesformsc.org/logical-addressing/)
2.  [https://www.cpe.ku.ac.th/~plw/dccn/presentation/ch19.pdf](https://www.cpe.ku.ac.th/~plw/dccn/presentation/ch19.pdf)

### Routing:

Finding the least expensive way from source to destination for a data packet.

![](/blogs/how-does-modern-computer-networking-work/image-b33bf5f2.webp)

1.  **Static**: A predefined route has been set from data packet A to B.
2.  **Dynamic**: It dynamically finds the cheapest route from A to B at each node, the algorithm used here is Bellman ford algorithm.

Algorithm for Bellman Ford,

1.  Initialize the distance from the source node S to all other nodes as infinite (999999999) and to itself as 0.
2.  For every node in the graph do
3.  For every edge E in the EdgeList do
4.  Node\_u = E.first, Node\_v = E.second
5.  Weight\_u\_v = EdgeWeight ( Node\_u, Node\_v )
6.  If ( Distance \[v\] > Distance \[u\] + Weight\_u\_v )
7.  Distance \[v\] = Distance \[u\] + Weight\_u\_v

_[Image no longer available]_

## Data Link Layer

Data-link layer uses some error control mechanism to ensure that frames are transmitted with certain level of accuracy. But to understand how errors is controlled, it is essential to know what types of errors may occur.

### 1.Error detection:

1.**Parity check**: It counts the number of 1s either they are even or odd.

_[Image no longer available]_

2.**Checksum**: It calculates the hash value of the data packet, if the hash value is equal at both sides then data was error free.

3.**Cyclic redundancy check(CRC)**: This technique involves binary division of the data bits being sent. The divisor is generated using polynomials. The sender performs a division operation on the bits being sent and calculates the remainder. Before sending the actual bits, the sender adds the remainder at the end of the actual bits. Actual data bits plus the remainder is called a codeword. The sender transmits data bits as codewords.

![](/blogs/how-does-modern-computer-networking-work/image-c42c0569.webp)

### Error Correction:

**1.Hamming code**:

They are used to detect errors that helps in recovering the original binary word.

The basic concept of Hamming Code is to add Parity bits to the data stream to verify that the data received is correct or matches with the input. These bits are transmitted in such a way that they identify where the error has occurred in the data stream and rectifies it.

![](/blogs/how-does-modern-computer-networking-work/image-25d32134.webp)

In order to detect ’d’ errors, it needs a code with (d + 1) bits and similarly to correct d errors it needs a code with (2d + 1) bits .These Codes uses extra Parity bits to identify the error.

##### For more information,

1.  [https://users.cis.fiu.edu/~downeyt/cop3402/hamming.html](https://users.cis.fiu.edu/~downeyt/cop3402/hamming.html)

### Media Access Control:

A media access control is a network data transfer policy that determines how data is transmitted between two computer terminals through a network cable.

The essence of the MAC protocol is to ensure non-collision and eases the transfer of data packets between two computer terminals. A collision takes place when two or more terminals transmit data/information simultaneously.

##### 1.Carrier Sense Multiple Access with Collision Avoidance (CSMA/CA)

Regulates how data packets are transmitted between two computer nodes. This method avoids collision by configuring each computer terminal to make a signal before transmission. The signal is carried out by the transmitting computer to avoid a collision.

Multiple access implies that many computers are attempting to transmit data. Collision avoidance means that when a computer node transmitting data states its intention, the other waits at a specific length of time before resending the data.

CSMA/CA is data traffic regulation is slow and adds cost in having each computer node signal its intention before transmitting data. It used only on Apple networks.

![](/blogs/how-does-modern-computer-networking-work/image-da264034.webp)

##### 2.Carrier Sense Multiple Access with Collision Detection (CSMA/CD)

Carrier sense multiple access with collision detection (CSMA/CD) is the opposite of CSMA/CA. Instead of detecting data to transmit signal intention to prevent a collision, it observes the cable to detect the signal before transmitting.

Collision detection means that when a collision is detected by the media access control policy, transmitting by the network stations stops at a random length of time before transmitting starts again.

It is faster than CSMA/CA as it functions in a network station that involves fewer data frames being transmitted. CSMA/CD is not as efficient as CSMA/CA in preventing network collisions. This is because it only detects huge data traffic in the network cable. Huge data traffic increases the possibility of a collision taking place. It is used on the Ethernet network. 

![](/blogs/how-does-modern-computer-networking-work/image-952e4638.webp)

##### 3.Demand Priority:

The demand priority is an improved version of the Carrier sense multiple access with collision detection (CSMA/CD). This data control policy uses an ‘active hub’ in regulating how a network is accessed. Demand priority requires that the network terminals obtain authorization from the active hub before data can be transmitted.

Another distinct feature of this MAC control policy is that data can be transmitted between the two network terminals at the same time without collision. In the Ethernet media, demand priority directs that data is transmitted directly to the receiving network terminal.**‍**

![](/blogs/how-does-modern-computer-networking-work/image-1d4082c0.webp)

##### 4.Token Passing:

This media access control method uses free token passing to prevent a collision. Only a computer that possesses a free token, which is a small data frame, is authorized to transmit. Transmission occurs from a network terminal that has a higher priority that one with a low priority.

Token passing flourishes in an environment where a large number of short data frames are transmitted. This media access control policy is highly efficient in avoiding a collision. Possession of the free token is the only key to transmitting data by a network node. Each terminal holds this free token for a specific amount of time if the network with the high priority does not have data to transmit, the token is passed to the adjoining station in the network.

_[Image no longer available]_

**_Code is present at [https://github.com/kakabisht/CN\_Lab](https://github.com/kakabisht/CN_Lab)_**
