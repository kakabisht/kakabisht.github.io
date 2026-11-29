---
title: "Basics of Software Engineering"
description: "Hi, this blog contains basics of software engineering."
date: "2020-12-27T08:47:19.000Z"
updated: "2020-12-27T08:49:32.000Z"
categories: ["General","Uncategorized"]
tags: ["Cocomo model","DFD","Project size estimation","SDLC","Software design concepts","Software design process","Software development paradigms","Software requirement","Software requirement specification","Software risk management","Software testing","data flow diagrams","design process","software","software analysis","software development life cycle","software engineering"]
image: "/blogs/basics-of-software-engineering/image-51d30b02.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2020/12/27/basics-of-software-engineering/"
---

### _What do you mean by a Software?_

Software is more than just a program code, A program is an executable code, which serves some computational purpose. Software is considered to be collection of executable programming code, associated libraries and documentations. Software when made for a specific requirement is called software product.

_[Image no longer available]_

#### _Software characteristics components:_

**1.Functionality:**

1.  Suitability
2.  Accuracy
3.  Interoperability
4.  Compliance
5.  Security

**2.Reliability:**

1.  Recoverable
2.  Fault tolerance
3.  Maturity

**3.Usability:**

1.  Understandable
2.  learnability
3.  Operable

**4.Maintainability:**

1.  Test ability
2.  Stability
3.  Changeability
4.  Operable

**5.Portability:**

1.  Adaptability
2.  Instability
3.  Repeatability

**6.Efficiency:**

1.  In time
2.  In resource

![](/blogs/basics-of-software-engineering/image-9a537156.webp)

**_Software Engineering provides a standard procedure to design and develop a software._**

#### _Crisis in developing a Software:_

1.  Lack of communication between Customer and developer.
2.  The maintenance of software was often not considered.
3.  Document the structure of code/ flow of data in the software.
4.  Changes in software can sometime require more resources.

### _Software Development Life Cycle:_

![](/blogs/basics-of-software-engineering/image-26a28b96.webp)

**1.Problem Definition:**

This is the first step, to understand services/ functionality requested by the client.

**2.Requirement Analysis:**

Understanding the requirement given by the client, the requirements are contemplated and segregated into user requirement, system requirements and functional requirements.

**3.Feasibility Study:**

Analyze the software, can it fulfill all requirements of the user and if there are any possibility of software not being useful now from financially or technological perspective.

**4.Software Design:**

Two types of designs are made, logical and physical design, along with Data flow diagrams and some pseudo codes.

**5.Coding:** Actual Implementation of code.

**6.Testing:** Testing all the features and functionalities of code

**7.Operation and Maintenance:** More efficient and less errors while operating the software along with maintaining it.

### _Software development Paradigm:_

Select a strategy to develop the software, A software development paradigm has its own set of tools, methods and procedures which are expressed clearly and defines software development life cycle.

![](/blogs/basics-of-software-engineering/image-de50d9bb.webp)

**1.Waterfall model:**

This SDLC model includes gradual execution of every stage completely. This process is strictly documented and predefined with features expected to every phase of this software development life cycle model.

![](/blogs/basics-of-software-engineering/image-47904ab6.webp)

**2.Spiral Model:**

It is a combination of the Iterative and Waterfall SDLC models with the significant accent on the risk analysis.

The main issue of the spiral model is defining the right moment to make a step into the next stage.

![](/blogs/basics-of-software-engineering/image-69e0de66.webp)

**3.Agile Process:**

In the agile methodology after every development iteration, the customer is able to see the result and understand if he is satisfied with it or he is not.

This is one of the advantages of the agile software development life cycle model

![](/blogs/basics-of-software-engineering/image-fd670b20.webp)

**_For more information,_**

1.  [https://existek.com/blog/sdlc-models/](https://existek.com/blog/sdlc-models/)
2.  [https://medium.com/omarelgabrys-blog/software-engineering-software-process-and-software-process-models-part-2-4a9d06213fdc](https://medium.com/omarelgabrys-blog/software-engineering-software-process-and-software-process-models-part-2-4a9d06213fdc)
3.  [https://www.w3schools.in/sdlc-tutorial/](https://www.w3schools.in/sdlc-tutorial/)

### _Planning and Management of Software Projects:_

It is planning, organizing and managing resources for successful completion of specific project goals. It includes activities such as

1.  Project planing
2.  Estimation of the work
3.  Estimation of resources required
4.  Project scheduling
5.  Risk management

**There are three constraints for any software project.**

![](/blogs/basics-of-software-engineering/image-92e2453d.webp)

#### _software metric :_

Software metrics are numerical data related to software development, It quantifies a characteristic of a process or product. They relate to the four functions of management as follows:

1.  **Planning**: Cost estimation, training, planing, resource planning, scheduling and budgeting.
2.  **Organizing**: Size and schedule metric
3.  **Controlling**: Track the Software development activities
4.  **Improving**: Identify where improvement efforts should be concentrated and measure the effects of process improvement efforts.

**Indicator is used to denote a representation of metric data that provides insight into an ongoing software development project.** Indicators are metrics in a form suitable for assessing project behavior or process improvement. Indicators may include the compassion of actual values versus the plan, project stability metrics or quality metrics

#### _Project Size estimation techniques:_

Estimation of the size of software is an essential part of Software Project Management,

1.  Lines of code: Total number of lines of source code in a project.
2.  Total Number of processes in detailed data flow diagram.
3.  Function points.

##### 1.Constructive Cost Model (CoCoMo):

Regression model based on LOC, It is a procedural cost estimate model for software projects and often used as a process of reliability predicting, the various parameters associated with making a project such as size, effort, cost, time and quality. The key parameters which define the quality of any software products,

1.  Effort: Amount of labor that will be required to complete a task.
2.  Schedule: Time required for the completion of the job.

**There are different models of CoCoMo to predict cost estimation at different levels, based on the amount of accuracy and correctness required.**

1.  Organic: Easy Problem statement
2.  Semi detached: Between organic and Embedded
3.  Embedded: Difficult Problem statement

![](/blogs/basics-of-software-engineering/image-43a51089.webp)

##### Types of models:

1.**_Basic model:_** Can be used for quick and slightly rough calculations of software costs. Not very accurate. It assumes effort is only a function of the number of lines of code and some constraints evaluated according to the different software system.

![](/blogs/basics-of-software-engineering/75c72-iu.webp)

2.**_Intermediate model:_** Various other factors are taken into account, know as Cost Drivers for evaluating effort in this model

1.Product attributes

1.  Required software reliability extent
2.  Size of the application database
3.  Complexity of the product

2.Hardware attributes:

1.  Run time performance
2.  Memory constraints
3.  Virtual machine environment
4.  Turn about time

3.Personal attributes:

1.  Analyst capability
2.  Software engineering capability
3.  Applications experience
4.  Virtual machine
5.  Programming language

4.Project attributes:

1.  Use of software tools
2.  Application of software engineering methods
3.  Required development schedule

![](/blogs/basics-of-software-engineering/b05d0-iu.webp)

3.**_Detailed/Complete model:_** The detailed model uses different effort multipliers for each cost driver attribute, the whole software is divided into different modules, then we apply CoCoMo in different modules. The Six phases of detailed CoCoMo are:

1.  Planning and requirements
2.  System design
3.  Detailed design
4.  Module code and test
5.  Integration and test
6.  Cost Constructive model

![](/blogs/basics-of-software-engineering/image-9e3da90b.webp)

**_The effort is calculated as a function of program size and a set of cost drivers are given according to each phase of the software life cycle._**

### _Data Flow Diagrams:_

A data flow diagram shows the way information flows through a process or system. It includes data inputs, and data outputs, data stores and various sub processes.

They visually represent systems and process that would be hard to describe in a chunk of text. Visualizing each element makes it easy to identify inefficiencies and produce the best possible system. There are two types of DFD’s,

**1.Logical data flow diagrams focus on,**

1.  What happens in a particular information flow
2.  What information is being transmitted
3.  what entities are receiving that info
4.  What general processes occur.

**2.Physical data flow diagrams focus on,**

1.  How things happen in an information flow
2.  These diagrams specify the software, hardware, files, storage and people involved

![](/blogs/basics-of-software-engineering/image-11111472.webp)

**_For more information,_**

1.  [https://medium.com/@amjadparacha/logical-data-flow-diagram-9b5c5375ecc4](https://medium.com/@amjadparacha/logical-data-flow-diagram-9b5c5375ecc4)
2.  [https://warren2lynch.medium.com/data-flow-diagram-comprehensive-guide-with-examples-d9858387f25e](https://warren2lynch.medium.com/data-flow-diagram-comprehensive-guide-with-examples-d9858387f25e)
3.  [https://www.visual-paradigm.com/guide/data-flow-diagram/logical-vs-physical-data-flow-diagrams/](https://www.visual-paradigm.com/guide/data-flow-diagram/logical-vs-physical-data-flow-diagrams/)

#### _**Levels of DFD:**_

**0 Level DFD: Context level, showing only main, input and output processes.**

For level 0 diagram, refer to the requirement analysis document and draw input, main process/ system and output only in the DFD. This of it as an abstract view.

![](/blogs/basics-of-software-engineering/0-level.webp)

**1 Level DFD: Showing data stores, first division of main processes**

A level 1 DFD notates each of the main sub processes that together form the complete system. Think of it as an exploded view. To construct Level 1 DFD,

1.  Identify processes
2.  Identify data stores
3.  Draw the data flows
4.  Each process should have an input and an output, each data soted should have an input and an output.

![](/blogs/basics-of-software-engineering/untitled-diagram-210.webp)

**2 Level DFD: Decomposition of processes**

It can be used to plan or record the specific/necessary detail about the system’s functioning.

![](/blogs/basics-of-software-engineering/2-level.webp)

#### _Key benefits of project scheduling software:_

1.  Define the project workflow and keep focused on the right tasks.
2.  Identify and track project’s critical path to leverage flex in the schedule
3.  Waste less time rescheduling with priorities and dependencies
4.  Free up time and energy by setting the tool to provide automatic deadline reminders.
5.  Easily visualize, compare, spot holes and adjust your resource availability
6.  Generate reports on utilization, demand and capacity.

### _Software risk management and assessment_

It uses a variety of technological advancements and requires high levels of knowledge. Five types of risks in software project management,

1.  New, unproven technologies
2.  User and functional requirements.
3.  Application and system architecture
4.  Performance
5.  Organizational

To reduce risk, we either use Monitoring or Mitigating.

1\. _**Monitoring includes:**_

1.  Publish project status reports and include risk management issues
2.  Revise risk plans according to any major changes in project schedule
3.  Review and prioritize risks, eliminating those with lowest probability
4.  Brain storm on potentially new risks after changes to project schedule or scope

2._**Mitigating includes:**_

1.  Accepting the risk
2.  Avoiding the risk
3.  Control the impact of the risk
4.  Transfer the risk handling task
5.  Continue Monitoring the project for checking the impact of the risk

### _Requirement And Analysis_

To analyze requirements unambiguously, we need:

1.  Types of requirements
2.  [Software Requirement Specification](http://web.cse.ohio-state.edu/~bair.41/616/Project/Example_Document/Req_Doc_Example.html)
3.  Pictorial diagrams such as DFD, ER, use case diagram, …

Software Requirement Specification is essentially documenting all the information about the project. For more information on SRS, click the 2 nd point.

## _Design Process:_

> Design is not just what it looks and feels like. Design is how it works
> 
> Steve Jobs

The Design phase deals with transforming the customer requirements as described in the SRS documents into a form implementable using a programming language. It can be divided into three levels of phases of design:

_[Image no longer available]_

**_1.Interface Design:_**

Specification of the interaction between a system and it’s environment. This phase proceeds at a high level of abstraction with respect to the inner workings of the system.

Attention is focused on the dialogue between the target system and the users, devices and other systems with which it interacts including people, other systems and devices etc.

**_2.Architectural Design:_**

Specification of the major components of a system their responsibilities, properties, interfaces and the relationships and interactions between them.

The overall structure of the system is chosen, but the internal details of major components are ignored. Challenges to tackle,

1.  Gross decomposition of the systems into major components.
2.  Allocation of functional responsibilities to components
3.  Component interfaces
4.  Component scaling and performance properties, resource consumption properties, reliability properties and so forth.
5.  Communication and interaction between components
6.  The architectural design adds important details ignore during the interface design.

**_3.Detailed Design:_**

Specification of the internal elements of all major system components, their properties, relationships, processing and often their algorithms and the data structures. It may include,

1.  Decomposition of major system components into program units.
2.  Allocation of functional responsibilities to units
3.  User interfaces
4.  Unit states and state changes
5.  Data and control interaction between units
6.  Data packaging and implementation, including issue of scope and visibility of program elements.
7.  Algorithms and data structures.

**Software Design concepts that span both traditional and object oriented software development,**

1.**Abstraction:** There are many levels of abstraction that can be created,

1.  At the highest level of abstraction, a solution is stated in board terms using the language of the problem environment.
2.  At lower levels of abstraction, a more detailed description of the solution is provided.

2.**Architecture:** Structure of program components, the manner in which these components interact, and the structure of data that are used by the components. The following set of properties,

1.  Structural properties.
2.  Extra-functional properties
3.  Families of related systems.

3.**Pattern:** It describes a design structure that solves a particular design problem within a specific context. Each design patterns provides a description, that enables a designer to determine,

1.  Whether the pattern is applicable to the current work
2.  Whether the pattern can be reused
3.  Whether the pattern can serve as a guide for developing a similar, but functionally or structurally differ pattern.

4.**Separation of Concerns:** Suggests any complex problem can be more easily handled if it is subdivided into pieces that can each be solved or optimized independently.

By separating concerns into smaller, and therefore more manageable pieces, a problem takes less effort and time to solve, it further helps in

1.  Modularity
2.  Functional independence
3.  Refinement

5.**Modularity:** Software is dived into separately named and addressable components called modules, that are integrated to satisfy problem requirements. Advantages of modularity,

1.  Development can be easily planned
2.  Software increments can be defined and delivered
3.  Changes can be more easily accommodated
4.  Testing and debugging can be conducted more efficiently
5.  Long term maintenance can be conducted without serious side effects.

6.**Information Hiding:** A module is inaccessible to other modules that have no need for such information. It can be implemented by defining a set of independent modules that communicate with one another only that information necessary to achieve software function.

7.**Functional Independence:** A direct result of separation of concerns, modularity and the concepts of abstraction and information hiding. Independence can be evaluated by

1.  **Cohesion**: How strongly each of the functions are related within a program module.
2.  **Coupling**: How much each of the program modules are dependent on the other program modules.

![](/blogs/basics-of-software-engineering/image-c8155df8.webp)

8.**Refinement and improvement:** Refining and improving our Code, in order to reduce ambiguity in the code and optimize it.

![](/blogs/basics-of-software-engineering/39293-iu.webp)

9.**Aspects:** Cross cutting concern that must be accommodated as refinement and modularization occur.

10 **Refactoring:** Simplifying the design of a component without changing its function, to further optimize the code.

11\. **Object oriented Design concepts:** Using OOPS concepts such as classes and objects, inheritance, polymorphism, …

12.**Design Class:** Refine analysis classes by providing detail needed to implement the classes and implement a software infrastructure the support the business solution. Five types of design classes,

1.  User interface classes
2.  Business domain classes
3.  Process classes
4.  Persistent classes
5.  System classes

**For more information,**

1.  [https://blog.tara.ai/software-design-documents/](https://blog.tara.ai/software-design-documents/)

## _Software testing :_

The three main goals of Software Testing are,

1.  Defect Detection: Finding bugs in the software
2.  Defect Prevention: Anticipate and prevent defects from occurring
3.  User Satisfaction

It is fundamental to ensure the software quality and t have a workable functional software at the end of the project.

A good test case design technique is crucial to improve the quality of the software testing process. This helps to improve the overall quality and effectiveness of the software.

![](/blogs/basics-of-software-engineering/image-a5080093.webp)

1.  **White box testing:** It is based on the knowledge about the internal logic of an application’s code. Internal software and code working should be know for performing this type of testing. Also know as Glass box testing.
2.  **Black Box testing:** Internal system design is not considered in this type of testing. Tests are based on the requirements and functionality.

**_Writing Good Test cases: Ensure that all positive scenarios and negative scenarios are covered._**

**Language:**

1.  Write in simple and easy to understand language.
2.  Use active voice instead of passive voice
3.  Use exact and consistent names

**Characteristics of good test case:**

1.  Accurate: Exacts the purpose
2.  Economical: No unnecessary steps
3.  Traceable: Capable of being traced to requirements.
4.  Repeatable: Can be used o perform the test over and over.
5.  Reusable: Can be reused if necessary.

**Other types of testing:**

1.  Unit testing
2.  Integration testing
3.  System testing
4.  Alpha and Beta testing

**Two types of developments of software system:**

1.  Program Driven Development, program is written first and then tested using various methods.
2.  Test driven development, test cases are written first and then the program is made to pass those test cases.

**Software quality assurance (SQA)**: It is a process which assures that all software engineering process, methods, activities and work items are monitored and comply against the defined standards.

_[Image no longer available]_

**For more information,**

1 .[https://medium.com/hackernoon/introduction-to-test-driven-development-tdd-61a13bc92d92](https://medium.com/hackernoon/introduction-to-test-driven-development-tdd-61a13bc92d92)

### _For more information about Software Engineering,_

1.  [http://peter-lo.com/Teaching/CS213/](http://peter-lo.com/Teaching/CS213/)
2.  [http://web.cse.ohio-state.edu/~bair.41/616/Project/Example\_Document/Req\_Doc\_Example.html](http://web.cse.ohio-state.edu/~bair.41/616/Project/Example_Document/Req_Doc_Example.html)
