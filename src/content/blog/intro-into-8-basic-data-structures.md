---
title: "Intro into 8 basic Data Structures"
description: "Hello, this blog contains the basic concepts and applications of array, vector, linked list, stack, queue, priority queue, binary tree, binary search tree, heaps, threaded binary tree, graphs and hash tables."
date: "2021-01-22T08:40:29.000Z"
updated: "2021-01-22T08:44:48.000Z"
categories: ["Algorithms","data structures"]
tags: ["Graph data structure","Graphs","Hash table data structure","Heap","Linked list","Priority queue","Queue","Stack","Tree data structure","Trees","applications of data structure","array","array data structure","data structures","hash table","types of linked list","vector","vector data structure"]
image: "/blogs/intro-into-8-basic-data-structures/basic-ds.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/01/22/intro-into-8-basic-data-structures/"
---

Hello, this blog contains the basic concepts and applications of array, vector, linked list, stack, queue, priority queue, binary tree, binary search tree, heaps, threaded binary tree, graphs and hash tables.

At the end it contains link to a GitHub repository, along with my another blog on different approaches to algorithms.

**Data Structure is a way of collecting and organizing data ,such that we can optimize our code .**

_[Image no longer available]_

A real life example of data structure might be , your grocery list ,there are various ways you might write stuff on your list:

1.  Random groceries coming to your mind.
2.  Groceries based on priority levels .
3.  Groceries based alphabetically .

Various classification of Data Structures:

![](/blogs/intro-into-8-basic-data-structures/image-4.png)

## _Memory :_

There are two mechanism for storing data on your computer:

1.  Memory (RAM) – volatile memory
2.  Storage (ROM) – non volatile memory

_[Image no longer available]_

1.  **Stack**: it’s where some of your processor’s information gets saved , for ex : functions ,variables , etc .This memory is managed by program. It works on LIFO principle .
2.  **Heap**: Used to allocate big data of memory ,this is what we call Dynamic Memory .This memory is managed by programmer .

![Image result for stack memory](/blogs/intro-into-8-basic-data-structures/3c996-1eruy02ysmso4tbjm7mrhjg.webp)

_[Credits : https://fritz.ai/memory-management-in-swift-heaps-stacks/](https://fritz.ai/memory-management-in-swift-heaps-stacks/)_

### Q.How are variables stored in memory ?

You can think ram as a box ,divided into smaller cells ,each cell holds equal data . When you store data in a variable it gets converted into byte's , and each byte =8 bits , each block can hold 4 bits .

For example : When you write int a =2 , a gets stored with binary value of 2 =0000 0010 , first four bits are stored in one cell and other four bits in  next  adjacent cell.

_[Image no longer available]_

_Credits: [https://qphs.fs.quoracdn.net/main-qimg-817056e5f19496800b99feded66ddb95](https://qphs.fs.quoracdn.net/main-qimg-817056e5f19496800b99feded66ddb95)_

### _1.Array:_

It is a collection of same data types stored in a data structure of fixed size.

**Memory is allocated immediately** after the array is created and it’s empty until you assign the values. Their **elements are located in contiguous locations in memory**,

![](/blogs/intro-into-8-basic-data-structures/image-23361bbc.webp)

_Credits: [https://i.stack.imgur.com/UIwm1.png](/blogs/intro-into-8-basic-data-structures/image-23361bbc.webp)_

```
int a[10]  //declares an array of size 10 .
a[position_you_want_to_access] can be used to access a particular location of an array.
```

**_Applications of arrays:_**

1.  Many databases, small and large, consist of one-dimensional arrays whose elements are records.
2.  Arrays are used to implement other data structures, such as lists, heaps, hash tables, queues and stacks.
3.  CPU scheduling algorithms use implemented using arrays.
4.  All sorting algorithms use arrays at its core.

### _2.Vector:_

It’s an array with dynamically allocated space, every time you exceed this space new place in memory is allocated and old array is copied to the new one. Old one is freed then.

When you define the size of the vector, for example 5. Now, when the array is full and you try to add a new element, the vector will double it’s size and allocate a new memory of size 10. You can further optimize it, so vector will be 1 1/2 of it’s size. In case of array, it would cause an error.

```
vector<int> v = { 7, 5, 16, 8 };
 
// Adding an integer to vector
v.push_back(25);

// Set element 1
data.at(1) = 88;

// There are various methods vectors such as begin(), ..
```

You can add new data to the end and to the front of the vector. Because Vector’s are array-like, then every time you want to add element to the beginning of the vector all the array has to be copied. Adding elements to the end of vector is far more efficient. There’s no such an issue with linked lists.

**Vector gives random access to it’s internal kept data, while lists,queues,stacks do not.**

### 3.Linked List:

A linked list may be defined if all the block are linked to each other ,using address of the blocks . It’s different from an array , as an array is a collection of simultaneous boxes , where as list is collection of boxes which are connected by a string .

An Example of Linked list ,will be people pointing to the next person in a line ,where the last person is not pointing to anyone.

Sequential Representation :

![](/blogs/intro-into-8-basic-data-structures/image-6.png)

_Consider the data to be_

Then it’s physical data structure might look like :

![](/blogs/intro-into-8-basic-data-structures/image-8.webp)

_Static representation_

Linked list will look like :

![](/blogs/intro-into-8-basic-data-structures/image-9.webp)

_**A linked list is unidirectional.**_

**_There are 3 types of Linked List:_**

1.  **Single Linked list:** Linked list which contains address of it’s next node only.
2.  **Doubly linked List:** Linked list which also contains address of it’s previous node , So we can iterate to both side while iterating. When we reverse a Link list it takes a lot of computational power.
3.  **Circular Linked list:** Has the next of last node pointing towards the first node of the list. This forms a circle of nodes as now last node and first node is connected , just like a circle.

_[Image no longer available]_

_Credits: [https://simplesnippets.tech/wp-content/uploads/2019/06/types-of-linked-list-diagram.png](https://simplesnippets.tech/wp-content/uploads/2019/06/types-of-linked-list-diagram.png)_

**Applications of Linked List :**

1.  Linked Lists can be used to implement Stacks , Queues.
2.  Linked Lists can also be used to implement Graphs. (Adjacency list representation)
3.  Implementing Hash Tables  : Each Bucket of the hash table can itself be a linked list.
4.  A polynomial can be represented in an array or in a linked list by simply storing the coefficient and exponent of each term.
5.  For any polynomial operation , such as addition or multiplication of polynomials , linked list representation is more easier to deal with.
6.  Linked lists are useful for dynamic memory allocation.
7.  All the running applications are kept in a circular linked list and the OS gives a fixed time slot to all for running. The Operating System keeps on iterating over the linked list until all the applications are completed.

**_For more information on Linked list, [https://programmerprodigy.code.blog/2020/04/25/linked-list/](/blogs/linked-list/)_**

### 4.Stack:

Now stack works on the concept of LIFO , which means last element in will be the first element out . For only understanding purpose we take stack to be horizontal.

For our conceptual understanding consider a stack of plates example , you have to put plate one after another and can only take the top most plate out .

![](/blogs/intro-into-8-basic-data-structures/image-c5201fec.webp)

_Credits: [https://static.vecteezy.com/system/resources/previews/000/126/672/original/dirty-dishes-vector.jpg](https://static.vecteezy.com/system/resources/previews/000/126/672/original/dirty-dishes-vector.jpg)_

Now the problem with Stack array was that , it was not scalable , our problems our going to be static in nature .Hence we use **Linked list approach or vector approach or Dynamic memory allocation approach to counter this**.

![](/blogs/intro-into-8-basic-data-structures/image-85f268e2.png)

**Applications of Stack:**

1.  To convert and evaluate expressions (postfix, prefix & infix).
2.  To perform the Undo Sequence.
3.  To keep the page visited history in Web browsers.
4.  Uses of the stack in recursion.
5.  Application of Stack in Tree Traversals.
6.  To check the correctness of the parentheses sequence.

**For more information on Stacks, [https://programmerprodigy.code.blog/2020/04/22/stacks-and-queues-using-linked-list/](/blogs/stacks-and-queues-using-linked-list/)**

### 5.Queue:

Now Queue works on the concept of first element pushed will be last element to be first out , for conceptual reasons we use queue to be Vertical.

For our conceptual understanding , we use an example of a line at a store , the first person who arrived gets served first ,

![](/blogs/intro-into-8-basic-data-structures/image-586dc7c6.webp)

_Credits: [https://static.vecteezy.com/system/resources/previews/000/363/832/original/vector-people-queuing-up-in-a-long-queue-line.jpg](/blogs/intro-into-8-basic-data-structures/image-586dc7c6.webp)_

Now the problem with queue array was that , it was not scalable , our problems our going to be static in nature .Hence we use Linked list approach or vector approach or Dynamic memory allocation approach to counter this .

![](/blogs/intro-into-8-basic-data-structures/image-efbf4c93.png)

**_5.1.Priority Queue:_**

Queues maintain the order of elements using _first in, first out_ (FIFO) ordering. A priority queue instead of using FIFO ordering, elements are dequeued in priority order.

A priority queue can have either a:

1.  **Max-priority**: The element at the front is always the largest.
2.  **Min-priority**: The element at the front is always the smallest.

A priority queue is especially useful when you need to identify the maximum or minimum value within a list of elements.

_[Image no longer available]_

_Credits: [https://www.tutorialandexample.com/wp-content/uploads/2019/09/Priority-queue.png](https://www.tutorialandexample.com/wp-content/uploads/2019/09/Priority-queue.png)_

**Applications of Queues:**

1.  Job scheduler operations of OS like a print buffer queue, keyboard buffer queue to store the keys pressed by users
2.  Job scheduling, CPU scheduling, Disk Scheduling
3.  Priority queues are used in file downloading operations in a browser
4.  Data transfer between peripheral devices and CPU.

**_For more information on Queue, [https://programmerprodigy.code.blog/2020/04/22/stacks-and-queues-using-linked-list/](/blogs/stacks-and-queues-using-linked-list/)_**

### 6.Trees:

A tree is a finite set of nodes with one specially designated node called the root and the remaining notes are partitioned into n>=0 disjoint sets T1 and Tn where each of those sets is a tree. T1 to Tn are called the sub trees of the root.

_[Image no longer available]_

_Credits: [https://res.cloudinary.com/practicaldev/image/fetch/s–HhqAH6wD–/c\_limit%2Cf\_auto%2Cfl\_progressive%2Cq\_auto%2Cw\_880/https://adrianmejia.com/images/tree-parts.jpg](https://res.cloudinary.com/practicaldev/image/fetch/s--HhqAH6wD--/c_limit%2Cf_auto%2Cfl_progressive%2Cq_auto%2Cw_880/https://adrianmejia.com/images/tree-parts.jpg)_

**_6.1.Binary Trees:_** A tree which has a max 2 child nodes ,along with a root node . Ex -> A is root node, also every node has a max of 2 child nodes .

**A general representation of binary tree structure.**

![](/blogs/intro-into-8-basic-data-structures/image.webp)

**_6.2.Binary Search Tree:_** A binary tree which keeps the keys in a sorted order for faster lookup.

It is mainly used for insertion, deletion and searching of elements. The Structure of binary search trees is defined as,

1.  All keys in the left sub tree < root.
2.  All keys in the right sub tree > root.
3.  The right and left sub trees are also binary search trees.

_[Image no longer available]_

_Credits: [https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Binary\_search\_tree\_search\_4.svg/910px-Binary\_search\_tree\_search\_4.svg.png](https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Binary_search_tree_search_4.svg/910px-Binary_search_tree_search_4.svg.png)_

**_6.3.Heap:_** A binary in which all nodes in the tree are in a specific order. There are 2 types of heap, typically:

1.  Max Heap: all parent node’s values are greater than or equal to children node’s values, root node value is the largest.
2.  Min Heap: all parent node’s values are less than or equal to children node’s values, root node value is the smallest.

_[Image no longer available]_

_Credits: [https://nlogn.in/wp-content/uploads/Binary-Heap.png](https://nlogn.in/wp-content/uploads/Binary-Heap.png)_

**_6.4.Threaded Binary Tree:_** To utilize further more memory , we use leaf nodes. Where Leaf nodes where pointing to NULL, which would have been a waste.

![](/blogs/intro-into-8-basic-data-structures/image-11.webp)

**The leftmost and right most leaf node pointer , point towards a new Node called as Head or Dummy Node . left \_thread and right\_thread =1 means they are pointing towards ancestors , whereas =0 means they are pointing towards child’s**

![](/blogs/intro-into-8-basic-data-structures/image-12.webp)

We can implement all the tree in array, but the array approach is not scalable as array are of fixed size and If the tree is not complete we will end up wasting a lot of space.

**There are different ways to traverse a tree,**

**_1.Recursive functions_**: In recursive functions, it keeps on iterating until it reaches the required node by calling the same function just changing it’s passing para meter. We don’t prefer recursive functions as they,

1.  Add overheads, because when a function is called and returned , an internal stack is used.
2.  Execution is slower because control has to be transferred to the function and back.
3.  There is a possibility of the over flow of the internal stack

**_2.Iterative functions:_** comparatively tough to implement, but are faster in execution as there is no use of internal stack.

![](/blogs/intro-into-8-basic-data-structures/d4659-iu.webp)

_Credits: [https://leetcode.com/problems/validate-binary-search-tree/Figures/145\_transverse.png](https://assets.leetcode.com/static_assets/media/original_images/145_transverse.png)_

**Applications of Trees:**

1.  Implementing the hierarchical structures in computer systems like directory and file system
2.  Implementing the navigation structure of a website
3.  Code generation like Huffman’s code
4.  Decision making in gaming applications
5.  Parsing of expressions and statements in programming language compilers
6.  Spanning trees for routing decisions in computer and communications networks
7.  Path-finding algorithm to implement in AI, robotics and video games applications

**_For more information on,_**

1.  **_Binary trees:_** [http://programmerprodigy.code.blog/2020/05/02/trees-to-binary-trees/](/blogs/trees-to-binary-trees/)
2.  **_Binary Search Trees and Threaded binary Trees:_** [http://programmerprodigy.code.blog/2020/05/02/binary-search-tree/](/blogs/binary-search-tree/)

### _7.Graphs:_

**A Graph is a non-linear data structure consisting of nodes and edges. The nodes are sometimes also referred to as vertices and the edges are lines or arcs that connect any two nodes in the graph.**

 A graph data structure (V, E) consists of:

1.  A **collection of vertices (V)** or nodes.
2.  A **collection of edges (E)** or paths.

![](/blogs/intro-into-8-basic-data-structures/image-3.webp)

![](/blogs/intro-into-8-basic-data-structures/image-2.webp)

**There are three major ways to represent graphs,**

![](/blogs/intro-into-8-basic-data-structures/image-48.webp)

_Credits: [https://bournetocode.com/projects/AQA\_A\_Theory/pages/img/graphMatrixList.png](https://web.archive.org/web/20220627071104/https://bournetocode.com/projects/AQA_A_Theory/pages/img/graphMatrixList.png)_

**_1.Edge List:_**

To list an edge, we have an array of two vertex numbers containing the vertex numbers of the vertices that the edges are incident on. 

**Consider the following graph example,**

![](/blogs/intro-into-8-basic-data-structures/image-51.webp)

**_2\. Adjacency Matrix:_**

The adjacency matrix A of a graph G is a two dimensional array of n × n elements where n is the numbers of vertices.  The entries of A are defined as 

1.  A\[i\]\[j\]    = 1, if there exist an edge between vertices i and j in G.
2.  A\[i\]\[j\]    = 0, if no edge exists between i and j. 

**Consider the following graph example,**

![](/blogs/intro-into-8-basic-data-structures/image-50.webp)

![](/blogs/intro-into-8-basic-data-structures/image-52.webp)

**It uses arrays and hence is memory inefficient.** 

**_3.ADJACENCY LIST_**:

An adjacency list represents a graph as an array of linked lists.

The index of the array represents a vertex and each element in its linked list represents the other vertices that form an edge with the vertex.

**Let us consider this example,**

![](/blogs/intro-into-8-basic-data-structures/image-53.webp)

**Ways to traverse a graph:**

**_1.DEPTH FIRST SEARCH (DFS):_**

Starting from vertex ‘v’, we follow a path in the graph as deeply as we can go marking the vertices in the path as ‘visited’.  When there are no adjacent vertices that are not visited, we proceed backwards (back track) to a vertex in the path which has an ‘unvisited’ adjacent vertex and proceed from this vertex.  The process continues till all vertices have been visited. 

**_2.BREADTH FIRST SEARCH (BFS):_**

BFS starts with the root node and explores each adjacent node before exploring node(s) at the next level. BFS makes use of the adjacency list data structure to explore the nodes adjacent to the visited (current) node.

![](/blogs/intro-into-8-basic-data-structures/c56ec-iu.webp)

_Credits: [http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/01/3ebcd-1vm84vpccqe0gsy44l9s5ya.jpeg](http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/01/3ebcd-1vm84vpccqe0gsy44l9s5ya.jpeg)_

**Applications of Graphs:**

1.  Representing networks and routes in communication, transportation and travel applications
2.  Routes in GPS
3.  Interconnections in social networks and other network based applications
4.  Resource utilization and availability in an organization
5.  Robotic motion and neural networks

**_For more information on graphs, [http://programmerprodigy.code.blog/2020/10/22/basics-of-graphs/](/blogs/basics-of-graphs/)_**

### _8.Hash table:_

To search for a specific element, we will look at just a specific position. The element will be found there if it was kept there in the first place. Hence, to place an element, we will first calculate its location, place it there so that it can be retrieved from that position. 

**_In hashing, the address or location of an identifier X is obtained by using some function f(X) which gives the address of X in a table._** 

![](/blogs/intro-into-8-basic-data-structures/7b6e8-iu.webp)

_Credits: [https://cdn-images-1.medium.com/max/1200/1\*88wdGX8QKZDrGPEFkFuYrw.jpeg](https://cdn-images-1.medium.com/v2/resize:fit:1200/1*88wdGX8QKZDrGPEFkFuYrw.jpeg)_

**Few of different hashing functions:**

**_1\. Division hash function_**: The modulus operator can be used as a hash function.  The identifier X is divided by some number M and the remainder is used as the hash address of X.        

**f(x) = X mod M.**

```
Example: If X = 134 and M = 31 then f(X)= X mod M = 134 mod 31 =10
```

**_2.Folding hash function:_**

In this method, the identifier X is partitioned into several parts all of the same length except the last. These parts are added to obtain the hash address.  _**Addition is done in two ways**_,

**1.Shift Folding:** All parts except the last are shifted so that their least significant bits correspond to each other.

For example, the hash function could form groups of three from the key 12320324111220. To determine the index to which the key is mapped the hash function “shifts” each set of digits under the other and adds them

**2.Folding on the boundaries:** The identifier is folded at the part boundaries and the bits falling together are added.

Group the digits in the search key as in shift folding but the middle numbers are folded on the boundary between the first group and the middle group and they are thus reversed. 

![](/blogs/intro-into-8-basic-data-structures/image-3-2.webp)

### Applications of a Hash Table

Hash tables are good in situations where you have enormous amounts of data from which you would like to quickly search and retrieve information. A few typical hash table implementations would be in the following situations:

1.  It is used for mapping the file name to the path of the file which makes it easy to search a file using filename.
2.  When a password is entered on a website, a hash of the password is computed on the client-side which is then sent to the server through the network. At the server, the hash code is matched and the password is verified. This is done to avoid sniffing.
3.  To identify the keywords in a programming language, the compiler uses the hash table to store these keywords and other identifiers to compile the program.
4.  For telephone book databases. You could make use of a hash table implementation to quickly look up John Smith’s telephone number.
5.  For electronic library catalogs. Hash Table implementations allow for a fast find among the millions of materials stored in the library.

**_For more information on Hashing, [http://programmerprodigy.code.blog/2021/01/20/intro-into-hashing/](/blogs/intro-into-hashing/)_**

1.  **_GitHub Repository for all the code, [https://github.com/kakabisht/Data-structures](https://github.com/kakabisht/Data-structures)_**.
2.  **Different approaches to algorithms**: [https://programmerprodigy.code.blog/2020/12/19/basics-of-an-algorithm-and-different-algorithmic-approaches/](/blogs/basics-of-an-algorithm-and-different-algorithmic-approaches/)
