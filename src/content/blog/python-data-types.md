---
title: "Python data types"
description: "LIST list are ordered sequences ,which can hold variety of object types , it’s also mutable . They are represented by [],and ‘,’ is used to separate objects .It supports indexing and slicing . my_list=[‘kaka’,100,6.42]1.len(my_list) =…"
date: "2019-12-05T11:30:42.000Z"
updated: "2019-12-15T06:06:47.000Z"
categories: ["python"]
tags: ["data types","python"]
originalUrl: "https://programmerprodigy.code.blog/2019/12/05/python-data-types/"
---

**LIST**

list are ordered sequences ,which can hold variety of object types , it’s also **mutable** . They are represented by \[\],and ‘,’ is used to separate objects .It supports indexing and slicing .

my\_list=\['kaka',100,6.42\]1.len(my\_list) = 32.my\_list\[0\] = 'kaka'3.my\_list\[1:\] = \[100,6.42\]4.my\_list.append('element') = adds the element at the end of the list 5.my\_list.pop() = removes the last element of the list by default . .pop('index of element') is used to remove an element form the list

SORTING IN LISTThere are two sort function's in python ,one is sort() and the other one is sorted(). list.sort()  modifies the list in-place (and returns None to avoid confusion). Usually it’s less convenient than sorted() - but if you don’t need the original list, it’s slightly more efficient. so new\_list=\['a','e','b','c'\]my\_sortlist=new\_list.sort()it's gonna return NONE type

To index a nested list just add another set of bracket'\[\]'. for example :\[1,\[2,3\],4\] ,to access 3 from the list use my\_list\[1\]\[1\]

## DICTIONARIES

They are unordered mappings for storing object, they use the concept of **key-value pairing.** The key value allows the user to get objects without knowing the index of the objects. They use **{}** and ‘**:**‘ .Syntax = **{“key1″:”value1″,”key2:”value2”}**

**When to choose a dictionary and when to choose a list??**

1.  Dictionary: when you want to quickly grab info without knowings it’s index value. You can’t sort in dictionary.

**Functions in keys**

1.  keys() = list’s all the keys available in the dictionary.
2.  values() = list’s all the values available in the dictionary.
3.  items() = list’s all the tuples available in the dictionary.

Dictionaries do not retain order , if you want order as well check **orderddict.**

## TUPLES

Quite similar to list accept the fact that they are immutable.We use “()”. The 2 main functions are

1.  count() = count the number of time an element occurs
2.  index() = send the index of the first occurrence of the element

## SETS

They are unordered collection of unique elements.i.e only one representation of an object.

my\_set= set(). O/P is denoted by {}.

## BOOLEANS

The value is either True(1) or false(0). Important with control flow and logic. Capitalize the first character of True and False.

To define an object with any value we can use None operator , for example – a=None
