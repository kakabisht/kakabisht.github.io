---
title: "Linked List"
description: "A linked list may be defined if all the block are linked to each other ,using address of the blocks . It’s different from an array , as an array is a collection of simultaneous boxes , where as list is collection of boxes which are…"
date: "2020-04-25T06:39:42.000Z"
updated: "2020-10-22T18:25:14.000Z"
categories: ["c++","data structures"]
tags: ["Linked list","applications of link list","array","data structures"]
image: "/blogs/linked-list/linklist.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2020/04/25/linked-list/"
---

A linked list may be defined if all the block are linked to each other ,using address of the blocks . It’s different from an array , as an array is a collection of simultaneous boxes , where as list is collection of boxes which are connected by a string .

![Image result for linked list](/blogs/linked-list/image-fe4445f1.webp)

_[https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.quora.com%2FWhat-is-a-LinkedList-in-Java&psig=AOvVaw0qjriagFsdlGaGcFhSfzs\_&ust=1585231687335000&source=images&cd=vfe&ved=0CAIQjRxqFwoTCKC00bPmtegCFQAAAAAdAAAAABAD](https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.quora.com%2FWhat-is-a-LinkedList-in-Java&psig=AOvVaw0qjriagFsdlGaGcFhSfzs_&ust=1585231687335000&source=images&cd=vfe&ved=0CAIQjRxqFwoTCKC00bPmtegCFQAAAAAdAAAAABAD)_

An Example of Linked list ,will be people pointing to the next person in a line ,where the last person is not pointing to anyone.

Sequential Representation

![](/blogs/linked-list/image-6.png)

_Consider the data to be_

Then it’s physical data structure might look like :

![](/blogs/linked-list/image-8.webp)

_Static representation_

Linked list will look like :

![](/blogs/linked-list/image-9.webp)

```
*A linked list is unidirectional.
```

```
A general representation of Linked list class will be
```

```cpp
 class Node{
             int data;
             Node *next;
// next is a pointer pointing towards an object of class Box.
}
```

Now that we have a class node and class LinkedList , we can start linking the various objects of class LinkedList.

![](/blogs/linked-list/image-10.webp)

_How classes are gonna be look like .._

I have created 8 functions , each function has a particular use :

Take a look at our Node constructor , it’s a parameterized constructor . One of it’s parameters is the data variable. Also listptr is our pointer which points at first node of linked list and temp is a temporary pointer to hold values or iterate .

Algorithm for each function :

1\. Create () :  
1.1 if listptr == NULL => that means the Link list has not been initialized .  
1.2  else temp currently points towards current block ,you store the value of address of the new node in temp->next, now temp-> next points towards  new node.

if(listptr == NULL)  
listptr = temp = newnode;  
else  
{  
temp -> next = newnode;//temp currently points towards current block  
temp = temp->next;  
}

2\. Display():  
2.1  if listptr==NULL , it means the List is empty  
2.2 else current\_node =listptr , it iterates until current\_node reaches last block ,

while (current\_node != NULL) //iterate till it reaches last block  
{  
cout << current\_node->data << "--->";  
current\_node = current\_node->next; /\* move temp to the next node \*/  
}  
cout<< "NULL";  
cout<<"\\n";  
}

```
3.Insert() : 
  3.1 There are three ways you can insert values in the list .
         
3.1.A : At beginning
```

![](/blogs/linked-list/image-12.webp)

_beginning_

3.2.B : At middle

![](/blogs/linked-list/image-13.webp)

_middle_

3.3.C : At End

![](/blogs/linked-list/image-14.webp)

_End_

4.Delete () :  
4.1 : There are two ways to delete values in a List , either by value or position

4.1.1 By position : There are three ways:

4.1.1.A : At beginning

![](/blogs/linked-list/image-15.webp)

_beginning_

4.1.1.B : At middle

![](/blogs/linked-list/image-16.png)

_middle_

4.1.1.C : At End

![](/blogs/linked-list/image-17.webp)

_end_

4.1.2 By value :  
Node \*current\_node=lp;  
while (current\_node->next!=NULL)  
{  
if (current\_node->next->data==val)  
{  
Node \*tempo;  
tempo==current\_node->next;  
current\_node->next=current\_node->next->next;  
free(tempo);  
find=1;  
}  
current\_node=current\_node->next;

}  
if(find ==0)  
cout<<"\\n Value Not present";

Application of Linked List :

1.Manipulation of Polynomials : Addition example , 2 ways of doing it ,

1.Comparing the linked list element by element using coef ,

```
void polynomial::add(polynomial &p1,polynomial &p2)
{
    PolyNode *ptr1,*ptr2;
    int powe;
    float coef;
    ptr1=p1.head;
    ptr2=p2.head;
    while((ptr1!=NULL)&&(ptr2!=NULL))
    {
        if(ptr1->power > ptr2->power)
        {
            coef=ptr1->coef;
            powe=ptr1->power;
            ptr1=ptr1->next;
        }
        else if(ptr1->power < ptr2->power)
        {
            coef=ptr2->coef;
            powe=ptr1->power;
            ptr2=ptr2->next;
        }
        else
        {
            coef=ptr1->coef+ptr2->coef;
            powe=ptr1->power;
            ptr1=ptr1->next;
            ptr2=ptr2->next;
        }
        if(coef!=0)
            addnodeatend(coef,powe);
    }
        if(ptr1==NULL)
        {
            for(;ptr2!=NULL;ptr2=ptr2->next)
                addnodeatend(ptr2->coef,ptr2->power);
        }
        else if(ptr2==NULL)
        {
            for(;ptr1!=NULL;ptr1=ptr1->next)
                addnodeatend(ptr1->coef,ptr1->power);
        }
}
void polynomial::addnodeatend(float coef,int power)
{
    PolyNode *ptr1,*ptr2;
    ptr1=new PolyNode;
    ptr1->coef=coef;
    ptr1->power=power;
    ptr1->next=NULL;
    if(head==NULL)
    {
        head=ptr1;
    }
    else
    {
        ptr2=head;
        while(ptr2->next!=NULL)
        {
            ptr2=ptr2->next;
        }
        ptr2->next=ptr1;
    }
}
                
```

2.Adding elements in to the same list and then , select same coef power and add elements and delete the duplicates :

```

    PolyNode * current_node1=lk1.listptr;
    PolyNode * current_node2=lk2.listptr;

    //copy elements of first Polynode
    while (current_node1!=NULL)
    {
    	lk3.Create(current_node1->coef, current_node1->exp);
        current_node1=current_node1->next;        
    }
    //copy elements of second Polynode
    while (current_node2!=NULL)
    {
    	lk3.Create(current_node2->coef, current_node2->exp);
        current_node2=current_node2->next;
    }
	lk3.Display();
    PolyNode * c3_1=lk3.listptr;
	while(c3_1!=NULL){
	    PolyNode * c3_2_prev=c3_1;
	    PolyNode * c3_2=c3_1->next;
		while(c3_2!=NULL){
			if(c3_1->exp == c3_2->exp){
				c3_1->coef += c3_2->coef;  
				c3_2_prev->next = c3_2->next;
			}else{
				c3_2_prev=c3_2;
			}
			c3_2=c3_2->next;
		}
		c3_1=c3_1->next;
	}
	lk3.Display();
```

[![](/blogs/linked-list/image-17-2.webp)](https://learntechway.com/difference-between-delete-and-free-in-c/)

Well you can also handle multiplication handling of polynomials using Linked list ,

The following blog will contain the other topics in linked list such as circular , doubly , Stack &Queue implementation of Linked List.

GitHub code :[https://github.com/kakabisht/Data-structures](https://github.com/kakabisht/Data-structures)

Source of study :

1.  [https://www.answers.com/Q/Algorithm\_for\_addition\_of\_two\_polynomials\_using\_linked\_list](https://www.answers.com/computers/Algorithm_for_addition_of_two_polynomials_using_linked_list)

Types of List : [https://programmerprodigy.code.blog/2020/04/25/types-of-lists/](/blogs/types-of-lists/)

Application of Link list :[https://programmerprodigy.code.blog/2020/04/22/stacks-and-queues-using-linked-list/](/blogs/stacks-and-queues-using-linked-list/)
