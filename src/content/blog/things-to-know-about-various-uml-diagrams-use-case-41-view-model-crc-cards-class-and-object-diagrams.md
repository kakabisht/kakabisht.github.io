---
title: "Things to know about various UML diagrams (Use case, 4+1 view model, CRC cards, Class and object diagrams)"
description: "In this blog, we are going to focus on object oriented design and analysis for a solution. We will be covering basics of UML and various behaviour, interaction and structure UML Diagrams. We are going to cover Use case diagram, 4+1 view…"
date: "2021-12-21T08:05:20.000Z"
updated: "2021-12-21T08:05:25.000Z"
categories: ["General"]
tags: ["Introduction to 4+1 view model","Introduction to Class diagrams","Introduction to Class responsibility collaborator cards","Introduction to Object diagrams","Introduction to UML","Introduction to Use case diagrams"]
image: "/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/uml.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/12/21/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/"
---

In this blog, we are going to focus on object oriented design and analysis for a solution. We will be covering basics of UML, Use case diagram, 4+1 view model, class responsibility collaborator cards, class diagrams and object diagrams.

**Some of the physical and conceptual elements.**

1.  An object represents an actual person or thing in the real world.
2.  Class represents a set of objects with similar responsibilities.
3.  Interface represents a set of operations.
4.  Collaboration defines an interaction between elements.

### Q.What is UML?

It is a standard language for visualising and documenting the components of the software system. UML helps teams better communicate and validate the design of the software.

As there are a lot of stakeholders in the system, hence we require various diagrams during various stages of the software development. A general UML diagram classification would be based on the state of diagrams,

1.  Static: use case diagram and class diagram
2.  Dynamic: state diagram, activity diagram, sequence diagram, collaboration diagram.
3.  Implementation: component diagram, deployment diagram.

A general UML diagram classification would be based on the type of UML diagrams,

1.  Behavioural diagrams: A type of diagram that depicts behaviour of a system.
    1.  Use case, activity, state machine, and interaction diagrams.
2.  Interaction diagrams: A subset of behaviour diagrams which emphasise object interactions.
    1.  Collaboration, activity and sequence diagrams.
3.  Structure diagrams: A type of diagram that depicts the element of a specification that are irrespective of time.
    1.  class, object, component, and deployment.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/4189c-0wzkvkvh4fwjv5vfx.webp)

_Credits:[http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/12/4189c-0wzkvkvh4fwjv5vfx.png](http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/12/4189c-0wzkvkvh4fwjv5vfx.png)_

**Various Relationships Present in UML:**

1.**Dependencies**: a semantic relationship between two or more elements. It is denoted using a dashed line pointing from dependent class to independent class.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/385cc7d51d73f7373d10159c005ae9b5.webp)

_Credits: [https://i.pinimg.com/474x/38/5c/c7/385cc7d51d73f7373d10159c005ae9b5.jpg](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/385cc7d51d73f7373d10159c005ae9b5.webp)_

2\. **Generalisation**: it denotes an inheritance of attributes and behaviour from the super class to subclass. It is denoted using an hollow triangle pointing from subclass to parent class.

1.  it represents ” is a” relationships among classes and objects.
2.  Represented by a line with an hollow arrow head pointing to the super class at the super class end

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/image006.webp)

_Credits:[http://www.cs.sjsu.edu/~pearce/modules/lectures/uml/class/Generalization.htm](http://www.cs.sjsu.edu/~pearce/modules/lectures/uml/class/Generalization.htm)_

**UML permits a class to inherit from multiple super classes although some programming language do not permit multiple inheritance.**

3.**Association**: If two classes need to communicate with each other, there must be an association between them. **It represents “has a” or “uses” relationships.** Various other important information about associations are,

1.  We can indicate the multiplicity of an association by adding multiplicity adornments to the line denoting the association.
2.  We can also indicate the behaviour of an object in an association using role names.
3.  We can constrain the association relation ship by defining the navigability of the association.
4.  Association can also be objects themselves called link classes or an association classes.
5.  A class can also have self association.
6.  Indicated by a line, the end of the line contains cardinality of the relationship.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/5856e-1nzmshzq7nenjzaal96ibpg.webp)

_Credits: [https://medium.com/@smagid\_allThings/uml-class-diagrams-tutorial-step-by-step-520fd83b300b](https://medium.com/@smagid_allThings/uml-class-diagrams-tutorial-step-by-step-520fd83b300b)_

**We can model objects that contain other objects by way of special association called aggregation and compositions.**

1.  An aggregations specifies a whole part relationships between an aggregate and a constitute part where the part can exist independently from the aggregate. Aggregations are denoted by a hollow diamond on the association.
    1.  Indicated by a black diamond means a strong aggregation.
    2.  It represents “contains”,”is part of”, “whole-part” relation.
2.  A composition indicates a strong ownership and coincident lifetime of parts by the whole. They are denoted by a filled diamond adornment on the association.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/image-14-1.png)

_Credits: [https://phpmusings.files.wordpress.com/2021/03/image-14-1.png?w=987](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/image-14-1.png)_

## _**Various UML Diagrams**_

### _1.Use case Diagram:_

They are written descriptions of user’s interaction with the software product to accomplish a goal. Use cases help us discover requirements and capture some user visible function.

1.  An actor is anything with behaviour that acts on the system. Labelled using a descriptive noun or phrase.
    1.  primary actor initiates interaction to achieve goal
    2.  supporting actor performs sub goals to help use case.
2.  A stakeholder is anyone interested in the system for example the vendor

**Several user interactions,**

1.  Start a use case form for each use case. (if more than nine, group into packages). Ask questions like,
    
    1.  Major tasks performed and what triggers this task
    
    1.  Ask who, what and where about the tasks and their inputs and outputs.
2.  For each use case, fill in the major steps needed to process the inputs and produce the outputs. Ask questions like,
    1.  How do you process information
3.  For each step, identify its triggers and its inputs and outputs. Ask questions like,
    1.  what happens when this information is not available.
4.  For each use case validate that it is correct and complete.

**Types of Relationships for Use cases:**

They help in reducing redundancy in use cases and complexity within a use case. Although sometimes they may introduce complexity to use case diagram.

_[Image no longer available]_

_credits: [https://juristr.com/blog/assets/imgs/583px-Restaurant\_Model.png](https://web.archive.org/web/20220103160622/https://juristr.com/blog/assets/imgs/583px-Restaurant_Model.png)_

1.  Includes: A base use case is dependent on the included use case(s); without it/them the base use case is incomplete as the included use case(s) represent sub-sequences of the interaction that **may happen always OR sometimes**. 
2.  Extends: The extending use case is dependent on the base use case; it literally extends the behaviour described by the base use case. The base use case should be a fully functional use case in its own right (‘include’s included of course) without the extending use case’s **additional functionality.**

**Let us consider driving a car from point a to point b. Now in our use case,**

1.  we have to include driving the car, hence includes -> drive the car
2.  But we may or may not fill petrol during our trip, hence extends -> fill the petrol

“Fill the petrol” may not be required at all times, but may optionally be required based on the amount of petrol left in the car. “Drive the car” is a prerequisite hence I am including.

**A demo use-case diagram,**

```
Use case:
Actors:
Type:
Description:

Cross ref:
Use-cases: None
```

Benefits of Use case:

1.  They provide an easily understood communication mechanism, while making it difficult for requirements to fall through loop holes.
2.  They provide a concise summary of what the system should do at an abstract level.

Difficulties with use cases:

1.  Difficult to make the transition from functional description to object description to class design.
2.  Difficult to reuse, as they do not talk about classes making developers confused while implementation.
3.  They make stating non-functional requirements difficult.

### _2\. **4 +1 view Model:**_

Used for describing the architecture of software intensive systems, based on the use of multiple current views.

**What is a view model?**

A view model in systems engineering is a framework. It defines a set of views to be used in the construction of a system architecture or software architecture

Viewpoint modelling has become an effective approach for dealing with the inherent complexity of large distributed systems. As different stakeholders always have different interest in a software system. The four logical views of the model are

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/41-view-model-2.webp)

_Credits:[https://herbertograca.files.wordpress.com/2019/07/41\_view\_model-2.png](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/41-view-model-2.webp)_

**Relationship among the views:**

1.  Concurrency is not addressed in the logical view to achieve the process view, we need to map classes and their objects onto tasks and processes addressing concurrency and synchronisation
2.  The processes and process groups are mapped onto the processing nodes of a physical computer network to obtain the physical view. For each dependency, between components there must be a corresponding link between nodes
3.  The logical views also the basis for the development view. Normally each class corresponds to a module. Large classes may be decomposed into packages. Collection of classes are grouped into subsystems.

**Use case view is redundant but without it other views wouldn’t be possible. As it details the high levels requirements of the system. The other views detail how those requirements are realised.**

Advantages of 4+ view model:

1.  It makes modelling easier.
2.  better organisation with better separation of concern
3.  The 4+1 approach provides a way for architects to be able to prioritise modelling concerns.
4.  The 4+1 approach makes it possible for stakeholders to get the parts of the model that are relevant to them.

### _3.Class Responsibility Collaborator(CRC) cards_:

CRC cards can be used to visualise and test different class based models during the design phase. A class diagram describes the static view of a system in terms of classes and relationships among the classes.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/470826-1-en-23-figa-html.webp)

_credits:[https://media.springernature.com/original/springer-static/image/chp%3A10.1007%2F978-1-4842-4206-3\_23/MediaObjects/470826\_1\_En\_23\_Figa\_HTML.jpg](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/470826-1-en-23-figa-html.webp)_

**Q.How to find classes?**

1.  Read specification, if you don’t have one then create one. The specification should describe the goals of the design and discuss the things the system should do.
2.  Work through requirements, highlighting nouns and verbs. As nouns represent classes and verbs may represent the behaviour of the class. A few tips,
    1.  Convert plurals to singulars
    2.  Beware of adjectives and passive voice/ hidden nouns as they are irrelevant.
3.  Work through selecting and rejecting classes. It’s an iterative process, some classes will be missed while others will be combined. Some of the likely classes are,
    1.  Any physical objects
    2.  Any categories of a class

**How to identify responsibilities?**

Responsibilities are concerned with maintenance of knowledge and actions the object can perform. They say what gets done, not how its done. **Highlighting verbs and information in requirements would be an easy way of finding responsibilities.** To Assign responsibilities we,

1.  Evenly distribute system intelligence
2.  State responsibilities as generally as possible
3.  Keep behaviour with related information
4.  Share responsibilities among related objects

**Relationships between classes**

A collaboration is where one class needs another one in order to perform it’s own responsibilities. To find collaborations, we often asks questions such as

1.  Can the class do the task alone?
2.  What knowledge does it need?
3.  What classes have what it needs?

To answer these questions, we use following relationships

1.  is kind of/has knowledge of: maybe super class should have responsibility
2.  is analogous to/ depends on: similar responsibilities, should maybe have a common super class with it
3.  is part of: to clarify responsibility between parts of an aggregate class

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/transaction-crc.webp)

_Credits: [https://www.inf.ed.ac.uk/teaching/courses/inf1/op/Tutorials/2008/transaction-crc.png](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/transaction-crc.webp)_

### _4.**Class diagram:**_

A class is a description of a set of objects that share the same attributes, operations, relationships, and semantics. There are 4 components in a class,

1.  Class name, the name of the class i only required tag in the graphical representation of a class.
2.  Attributes describes the objects being modelled. They can be either
    1.  \+ :public
    2.  \# :protected
    3.  – :private
    4.  / :derived
    5.  underline attributes represent static attributes
3.  Methods/operations describes the class behaviour.
    1.  You can also specify its signature.
4.  Responsibility is a contract or obligation of a class to perform a particular service.

_[Image no longer available]_

_Credits: [https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGDeknl4gBp-0LXfv4fjZg3ve5As7jEiuASQ&usqp=CAU](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGDeknl4gBp-0LXfv4fjZg3ve5As7jEiuASQ&usqp=CAU)_

**Q.What is an interface?**

An Interface is a set of operations that specifies the behaviour of objects without showing their inner structure. Interfaces do not get instantiated, they have no attributes or state. Rather they specify the services offered by a related class.

A realisation relationships connects a class with an interface that supplies its behavioural specification. It is rendered by a dashed line with a hollow triangle towards the specifier.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/image002.webp)

_Credits: [http://www.cs.sjsu.edu/~pearce/modules/lectures/oop/basics/interfaces\_files/image002.jpg](http://www.cs.sjsu.edu/~pearce/modules/lectures/oop/basics/interfaces_files/image002.jpg)_

**A class interface can also be rendered by a circle connected to a class by a solid line.**

**Q.Can you parameterise a class?**

A parameterised class or template defined a family of potential elements. A template is rendered by a small dashed rectangle superimposed on the upper right corner of the class rectangle. Binding is done with the <<bind>> stereotype and a parameter to supply to the template. There are adornments to the dashed arrow denoting the realisation relationship.

_[Image no longer available]_

_Credits: [https://www.oreilly.com/library/view/applying-uml-and/0130925691/0130925691\_ch38lev1sec3\_image01.gif](https://www.oreilly.com/library/view/applying-uml-and/0130925691/0130925691_ch38lev1sec3_image01.gif)_

**Exceptions can be modelled just like any other class.**

### _5.Object diagram:_

Objects diagrams represent an instance of a class diagram. The basic concepts are similar for class diagrams and object diagrams. Object diagrams are used to render a set of objects and their relationships of an instance.

**Object diagrams also represent the static view of a system but this static view is a snapshot of the system at a particular moment which is concrete in nature. It is closer to the actual system behaviour than class diagram, as it capture the system at a particular moment.**

To capture a particular system, numbers of class diagrams are limited but if we consider object diagrams then we can have unlimited number of instances which are unique in nature.

![](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/03-class-diagram-to-object-diagram.webp)

_Credits: [https://cdn-images.visual-paradigm.com/guide/uml/what-is-object-diagram/03-class-diagram-to-object-diagram.png](/blogs/things-to-know-about-various-uml-diagrams-use-case-41-view-model-crc-cards-class-and-object-diagrams/03-class-diagram-to-object-diagram.webp)_

**A single object diagram cannot capture all the necessary instances or rather cannot specify all objects of a system. So the solution is,**

1.  Analyse the system and decide which instances are having important data and association.
2.  Consider only those instances which will cover the functionality
3.  Make some optimisation as the numbers of instances are unlimited.

There is a difference between instance and object. An instance of a class are called objects but instances of other abstraction(components, nodes, use cases, and associations) are not called objects but only instances.

Q.**How to debug object diagrams**?

1.  Walk through the scenario
2.  Identify the set of objects that collaborate in that scenario
3.  Expose these objects’s states, attributes values and links among these objects.

**Remember that values of different elements need to be captured to include in the object diagram**.

For our academic purpose, we took slack application as a reference to draw our UML diagrams. You can find them at: [https://github.com/kakabisht/Slack\_ooad\_diagrams](https://github.com/kakabisht/Slack_ooad_diagrams)
