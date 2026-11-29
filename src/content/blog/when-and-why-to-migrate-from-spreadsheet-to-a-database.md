---
title: "When and Why to migrate from spreadsheet to a Database"
description: "As data becomes one of the important parameters to consider before developing you solution, as we try to analyse, enrich and predict from our data. Before we deep dive into developing data products, we have to understand why do we use a…"
date: "2022-03-04T15:38:28.000Z"
updated: "2022-03-05T03:39:42.000Z"
categories: ["database"]
tags: ["Introduction to database","When to migrate from spreadsheet to a Database","Why to migrate from spreadsheet to a Database","introduction to data","introduction to spreadsheet"]
image: "/blogs/when-and-why-to-migrate-from-spreadsheet-to-a-database/csv-db.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2022/03/04/when-and-why-to-migrate-from-spreadsheet-to-a-database/"
---

As data becomes a focal parameter to consider before developing your solution. One must ask questions like

1.  When and why do we use a spreadsheet
2.  When and why do we shift to a database over a spreadsheet.

This blog will help you answer these questions.

### Q. What is data?

**Data is raw information. For example, your daily consumption of coffee.** It is raw information about the amount of coffee you have consumed, but if **you analyse it and gain insights from it**. A few example would be,

1.  Types of coffee beans or coffee flavour
2.  How much sugar do you put into the coffee

![](/blogs/when-and-why-to-migrate-from-spreadsheet-to-a-database/cisco-blog-canada-coffee.webp)

_Image credits: [https://ciscocanada.files.wordpress.com](https://ciscocanada.files.wordpress.com)  
/2013/09/cisco\_blog\_canada\_coffee.png_

Now that we have differentiated between information and data.

**There are many formats to store and transfer data, these formats depend on the type of data.** For example, one might write coffee ingredients directly on a piece of paper i.e unstructured or write it in a .csv file i.e structured or a combination of both i.e semi-structured.

![](/blogs/when-and-why-to-migrate-from-spreadsheet-to-a-database/ecd9e-1sbcb7tf8jjwzchdtt-sodw.webp)

_Image credits: [http://programmerprodigycode.wordpress.com/wp-content/uploads/2022/03/ecd9e-1sbcb7tf8jjwzchdtt\_sodw.png](http://programmerprodigycode.wordpress.com/wp-content/uploads/2022/03/ecd9e-1sbcb7tf8jjwzchdtt_sodw.png)_

### When to use a spreadsheet and when to shift?

So when deciding if a spreadsheet still makes sense, the first thing to talk about is the structure of the data. Are we dealing with a simple list? Are there nested values? So we use spreadsheets for **flat data or structured or data represented using rows and columns**.

Another parameter is the size of the data.

**Imagine having to pass that giant spreadsheet to your colleagues and multiple people are gonna have to be working on it**, maybe at the same time, then you start to have a lot more trouble. The set of following questions are going to arise

1.  Who is going to own the data?
2.  How do you make sure that there are not two edits going through at the same time? And maybe you have to merge them at the end or account for discrepancies between multiple copies.

Maybe your company works with a solution that supports multi-tenancy, a big shout out to Google Cloud or Office 365 here for supporting multi-tenancy**. But managing conflicts, managing traceability of multiple people managing the data starts to grow out of control**. When you introduce different permission sets to edit different fields or different sections of the spreadsheet, that’s when, in my opinion, spreadsheets fall over the fastest.

_[Image no longer available]_

_Image credits: [https://www.dynamicselect.co.uk/uploads/1/2/5/5/125589844/spreadsheetproblems\_orig.png](https://www.dynamicselect.co.uk/uploads/1/2/5/5/125589844/spreadsheetproblems_orig.png)_

When thinking about if a spreadsheet makes sense, you need to think of how the data is gonna be used. Spreadsheets are at their strongest when you can see a lot of columns all at once to get a good feel for the data.

### When to shift away from spreadsheet

When multiple people in multiple systems are accessing and editing the same data, the integrity of the data becomes questionable. And if you’re in a company that handles health care or financial information in particular, who added it and why is very important for when an auditor knocks on your door. **So potentially understanding who is editing the data, what is that in the data, where did data come from, that is known as data integrity** on a more complex level that’s known as data lineage.

**Databases vary much than that spreadsheets enable you to monitor, trace, control, and manage your data quality and integrity, especially because many of the databases come with built-in audit logs on a per-field basis.** Typically what a database supports are complex reporting requirements.

**Whereas a spreadsheet is fantastic at simple one-off reports or maybe manually updated, databases are when you need data that is updated nightly, hourly, secondly, or maybe it is updated by multiple processes owned by many people**.

![](/blogs/when-and-why-to-migrate-from-spreadsheet-to-a-database/47689283.webp)

_Image Credits: [https://memegenerator.net/img/instances/47689283.jpg](/blogs/when-and-why-to-migrate-from-spreadsheet-to-a-database/47689283.webp)_

But just so you know, and to reiterate, the rule of thumb is if you need more complex reporting, go with the database over a spreadsheet. To learn more about Databases and storage, refer to one of my previous blogs:

1.  [https://programmerprodigy.code.blog/2021/03/02/introduction-to-cloud-databases/](/blogs/introduction-to-cloud-databases/)
2.  [https://programmerprodigy.code.blog/2021/02/24/introduction-to-cloud-storage/](/blogs/introduction-to-cloud-storage/)
3.  [https://programmerprodigy.code.blog/2021/06/28/intro-to-4-types-of-nosql-databases/](/blogs/intro-to-4-types-of-nosql-databases/)
4.  [https://programmerprodigy.code.blog/2020/12/16/intro-into-database-management/](/blogs/intro-into-database-management/)
