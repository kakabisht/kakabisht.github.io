---
title: "Web Development(HTML+CSS+Bootstrap Basics)"
description: "Hi, So i was decided to learn Full-Stack development, Starting with HTML+ CSS +Bootstrap basics and intermediate topics, So here is a summary of all the important tags, styling options and Useful links to learn from."
date: "2020-06-18T07:50:30.000Z"
updated: "2020-06-24T09:13:18.000Z"
categories: ["Django","General","python"]
tags: ["Bootstrap","CSS","Full stack","HTML","Web Development","back end","basics","basics of UI","front end","frontend framework","styling"]
image: "/blogs/web-developmenthtmlcss-basics/image-910411c7.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2020/06/18/web-developmenthtmlcss-basics/"
---

### Q.How do you send and receive data ?

1.  You type the URL,
2.  Your computer then sends this request as a packet which includes the IP address of the website you want,
3.  Request sent through wires or satellite which link to wires using your ISP(Internet Service Provider),
4.  Your ISP will then re-route the request to the appropriate sever location using the IP address as the guide,
5.  Once your request reaches the sever, it can send back the website you asked for,
6.  However a full website with content is too big to send as a single packet of data,
7.  Sever sends pack the data in various packets,
8.  Packets assemble together in particular order when they reach you.

![](/blogs/web-developmenthtmlcss-basics/3cc64-iu.webp)

## Q.What is Full Stack ?

Full Stack Means a collection of,

1.Front-End is what you see as a user on the website

1.  Hyper Text Markup Language(HTML) – basics of UI,
2.  Cascading Style Sheets(CSS) – additional UI,
3.  Java Script(JS) – functionality in UI.

2.Back end is the technology used to actually decide what to show you on the Front-End, it has 3 components

1.  The language,
2.  The Framework,
3.  The data base.

![](/blogs/web-developmenthtmlcss-basics/image-bf14666e.webp)

## Front-End

### 1.HTML :

First of all we need to take care of **_opening tag(<O\_tag>) and closing tag (</C\_tag>)_**

1.  head contains Meta data or the linking to the other HTML or CSS files.
2.  title tag contains the title of the page or the name of the page, take a look at this tab’s name.
3.  body : actual content of the HTML file, the data we want to show.

**_<!– Anything between this is a comment –>_**

#### 1.Basics of HTML Tags :

1.heading tag: It contains text which is heading, and basically bold. There are 6 types of headings,

```
<h1,h2,h3,h4,h5,h6> 
This is heading
 </h1,h2,h3,h4,h5,h6>
```

2.paragraph tag: It contains text which is a paragraph or content, also remember each tag has its own blocks. So you can’t attach a a current block to the previous block.

```
<p>This is a line,
It continues to the second line
Further continues</p>
```

3.List : HTML has two types of lists, it can be either ordered list or unordered list

1.  Ordered list : It contains number 1,2,3,etc and the tag for it is

```
<!-- ol is the tag to start the list and li is for a line -->
<ol>
            <li>First </li>
            <li>Second</li>
            <li>Third</li>
</ol>
```

2.Unordered list : It contains bullet points 1,2,3,etc and the tag for it is

```
<!-- ul is the tag to start the list and li is for a line -->
<ul>
            <li>First </li>
            <li>Second</li>
            <li>Third</li>
</ul>
```

**_You can also nest ordered list inside Unordered list and vice-versa._**

4\. Divs and Spans :Used to group HTML tags so we can efficiently apply our CSS to them.

```
<!-- div is for an entire block and Span is for line wise, for particular lines --> 
<div class="">
            <h1>Group One</h1>
            <p>Yolo,<span>you only line once </span>  </p>
        </div>
```

5.Image : Do have the image in the same folder or have the path to the image copied in the clipboard.

```
<!-- alt is used to display text if pic is not found -->
<img src="Ency&Decy.png" alt="There is no pic ">
```

6.Link for a new page : Do have the new page.html in the same folder or have the path to the new page.html copied in the clipboard.

```
<!-- Click Me is used as a clickable text to redirect to new page or https -->
<a  href="newpage.html">Click me</a>
```

![](/blogs/web-developmenthtmlcss-basics/ovkkecwsapq398bdbqhw.webp)

#### 2.Intermediate of HTML Tags :

1.Table : To form a table in HTML, things you need to use are

1.  <table> : to declare the starting of a table
2.  <thread> : where column names go
    1.  <th> :Columns
3.  <tr> : where rows go
    1.  <td> :Rows

```
<!-- border is used to give table a border -->
<table border="1">
            <thead>
                <th>country</th>
                <th>GDP</th>
            </thead>
            <tr>
                <td>USA</td>
                <td>18,561,930</td>
            </tr>
 </table>
```

2.Forms : It mainly deals with input types and actions based on it.

For input you have various types of parameters,

1.  type : type of input required
2.  name : the name of the input storage type
3.  value : default value
4.  id : unique value
5.  place holder : faint text for the input
6.  required : You need to make sure this field is filled

How to connect these inputs ?

Actions : action performed by clicking on a button type

```
 <form action="https://www.w3schools.com/" method="get">
        <h1> Log in</h1>
        <h2>Enter email</h2>
        <input type="email"name="useremail"value="email">
        <input type="submit" name="" value="Submit">
    </form>
```

Labels : for multiple text box, you can label each block to display in the same line.

```
 <label for="fn">First Name:</label>
            <input id='fn' type="text" name="" placeholder="First Name" value="" required>

            <label for="ln">Last Name:</label>
            <input id='ln' type="text" name="" placeholder="Last Name" value="" required>
```

**_Now if you have a static website which means no data base connected, then whenever you click a submit button then see the value of the parameter in the URL._**

3.Radio Buttons : It’s basically a round check box, Now how do we link two radio buttons, so that if one is true the other one is false.

**rgb stands for red green blue, and rgba stands for red green blue alpha(number between 0 to 1).**To solve this issue, we name the both radio buttons same.

```
<p>Are you over 18 ?</p>

            <label for="y">Yes:</label>
            <input id='y' type="radio" name="over"value="yes">

            <label for="n">No:</label>
            <input id='n' type="radio" name="over"value="no">
```

4.Drop down Menu : It’s basically a custom drop down menu, to customize value of stars to text.

```
 <p>Do you have a card or Gpay or Paypal</p>

            <select name="payement">

                <option value="cc">Credit card</option>
                <option value="gc">Google pay</option>
                <option value="pp">Paypal</option>
            </select>
```

5.Text Area : It used to input multiple lines as input

```
<textarea name="Ty" id="" cols="30" rows="10"></textarea>
```

Now if you apply HTML, you can get a form.

![](/blogs/web-developmenthtmlcss-basics/image-6.webp)

### 3.Cascading Style Sheets(CSS) :

**_The General way to add style to your HTML websites is done by using CSS, So you have the main functioning code in HTML and styling is done in CSS._**

While you can define styling inside of an HTML file, it is much more common (and better) to create a separate .CSS file and then link it to the HTML file.

### 1.Basics of CSS Styling

1.linking to the CSS file from HTML file : Now if the file is present in the same working directory, then you can just right the name of the file. Otherwise you will have to specify a path to the particular CSS file.

```
<link rel="stylesheet" href="part1_master.css">
<!-- here part1_master.css is present in the same working directory-->
```

**_/\* Anything inside this will be a comment in CSS files \*/_**

general format of CSS :

```
selected tag{
  property:value;
}
```

2.Color property : you can use color picker feature, just search color picker in google.

```
h1{
    color: red;/* you can send color by name, rgb or rgba or hex value of color.
}
```

**rgb stands for red green blue, and rgba stands for red green blue alpha(number between 0 to 1).**

3.border : requires three parameters border width, border color and border style.

4\. div and span tags usage : Using div and span tags we can work with particular div and span tags in CSS files, So as to affect the particular content with div and span tags.

HTML file,

```
<div >
      <p>I'm inside the div</p>
      <p>I'm inside the div too!</p>
      <p>Inside the div and <span>in a span</span></p>
</div>
```

CSS file,

```
div{
  background: blue;
  border: orange;
  border-width: thick; /* 10 px */
  border-style: dotted;

  }

span{
  background: red;
  color: black;
}
```

![](/blogs/web-developmenthtmlcss-basics/image-4.png)

5.Using div class : If you want to work with a particular div tag, then you can give it a class name. To access the class name in CSS file.

HTML file,

```
<div class="firstDiv">
      <p>I'm inside the first div</p>
    </div>

    <div class="secondDiv">
      <p>I'm inside the second Div</p>
    </div>

    <p id='singledout'>ids must be unique!</p>
```

CSS file,

```
.firstDiv{
  color: blue;
}

.secondDiv{
  background-color: gray;
}

/* Use an id to single out html elements*/

/* id selectors use a hashtag # */
#singledout{
  color: red;
  text-decoration: underline;
}
```

**_What can you do with these tags and styling ?_**

![](/blogs/web-developmenthtmlcss-basics/image-5.png)

### 2.Intermediate of CSS Styling :

1.Font : we have to keep in mind that not every OS has every font, we have default fonts such as “Arial”.

```
h1{
    font-family: "Arial";
}
```

An em value is a dynamic way of sizing things, with respect to other tags.

```
p{
  font-size: 10px;
}

h1{
  font-size: 2.0em;/* It will be twice the size of p.
}
```

Now you can either look for default font or linked fonts from a website.

1.  For default fonts, [https://www.cssfontstack.com/](https://www.cssfontstack.com/)
2.  For linked fonts, [https://fonts.google.com/](https://fonts.google.com/)

HTML file,

```
 <link href="https://fonts.googleapis.com/css2?family=Metal+Mania&display=swap" rel="stylesheet">
```

CSS file,

```
p{
        font-family: 'Metal Mania', cursive;
}
```

2.Box model : For space between margin, border and content.

![](/blogs/web-developmenthtmlcss-basics/box-model.png)

1.  **width of the border**
2.  **margin of the border, with parameters(top,right,bottom, left)**
3.  **padding, space between content and border.**
4.  **text-align, to align the text.**

```
#top{
  border: 4px solid blue;

  width: 25%;

  /*Top,Right, Bottom, Left*/
  margin: 10px 20px 100px 400px;

  text-align: center;
  padding: 200px;

}
```

![](/blogs/web-developmenthtmlcss-basics/image-a047b8b2.webp)

**_Now when you integrate all this knowledge of HTML + CSS , you get a complete UI basic web page_**.

![](/blogs/web-developmenthtmlcss-basics/image-7.webp)

### Next page will contain information on Bootstrap.

# Q.What is Bootstrap ?

_[Image no longer available]_

**_Bootstrap is a very common framework used for Front-End Development._**

Q. What is Framework ?

A basic conceptional structure, it differs from libraries due to certain key points.

1.  Inversion of Control
2.  Default Behavior
3.  Extensibility
4.  Non-modifiable Framework Code

**_A large part of Bootstrap is not memorization but really understanding how to reference the documentation for your own use cases. Please keep referring the Bootstrap documents for help._**

Now there are a lot of differences between bootstrap 3 and bootstrap 4, for further information, [https://blog.templatetoaster.com/bootstrap-3-vs-bootstrap-4-migrate-differences/](https://blog.templatetoaster.com/bootstrap-3-vs-bootstrap-4-migrate-differences/)

![](/blogs/web-developmenthtmlcss-basics/image-5bfa7698.webp)

To use bootstrap, you have to go to, [https://getbootstrap.com/docs/3.3/getting-started/](https://getbootstrap.com/docs/3.3/getting-started/).

There are multiple ways to use Bootstrap

1.  Download the source code itself of bootstrap
2.  Use **CDN**, just like google font. To link Bootstrap with our HTML file.

Bootstrap has a lot of templates to use, for more templates go to example in [https://getbootstrap.com/docs/3.3/getting-started/#template](https://getbootstrap.com/docs/3.3/getting-started/#template)

![](/blogs/web-developmenthtmlcss-basics/image-9.webp)

For more details on particular component of the template, [https://getbootstrap.com/docs/3.3/components/](https://getbootstrap.com/docs/3.3/components/)

#### Q.How to connect a HTML file to Bootstrap file ?

The folks over at [MaxCDN](https://www.maxcdn.com/) graciously provide CDN support for Bootstrap’s CSS and JavaScript. Just use these [Bootstrap CDN](https://www.bootstrapcdn.com/) links.

```
<!-- Latest compiled and minified CSS -->
<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" integrity="sha384-BVYiiSIFeK1dGmJRAkycuHAHRg32OmUcww7on3RYdg4Va+PmSTsz/K68vbdEjh4u" crossorigin="anonymous">
```

**_You will need internet connection for it_**.

### Essential parts of a Bootstrap code :

1.Container class : A default class, it is used to effect margin spacing.

```
<div class="container">
      <h1>Hello World!</h1>
</div>
```

2.Button tags : You can search button in, [https://getbootstrap.com/docs/3.3/css/#buttons](https://getbootstrap.com/docs/3.3/css/#buttons).

This will not be that effective until and unless we know, java script.

```
<a class="btn btn-default" href="#" role="button">Link</a>
```

**_We can change the color and size of the button, or make it in active or disabled state. You can always override the default class by using class option in CSS file._**

3.Jumbo tron Component : A lightweight, flexible component that can optionally extend the entire view port to showcase key content on your site.

```
<div class="jumbotron">
  <div class="container">
     <h1>Hello, world!</h1>

     <p><a class="btn btn-primary btn-lg" href="#" role="button">Learn more</a></p>

  </div>
</div>
```

![](/blogs/web-developmenthtmlcss-basics/image-10.webp)

### Forms : Individual form controls automatically receive some global styling.

Search Forms in [https://getbootstrap.com/docs/3.3/css/#forms](https://getbootstrap.com/docs/3.3/css/#forms).

![](/blogs/web-developmenthtmlcss-basics/image-11.webp)

1.  **class form-group : puts spacing between components/blocks of Forms.**
2.  **class form-control: It’s rounding the corner and moving it to next line.**

![](/blogs/web-developmenthtmlcss-basics/image-fada47e6.png)

**_You can use Drop down or input or text or File or Radio button are in Bootstrap._**

![](/blogs/web-developmenthtmlcss-basics/image-12.webp)

### Navigation bar or Navbar :

Navbars are responsive meta components that serve as navigation headers for your application or site. They begin collapsed (and are toggleable) in mobile views and become horizontal as the available viewport width increases.

Search Navbar on [https://getbootstrap.com/docs/3.3/components/#navbar](https://getbootstrap.com/docs/3.3/components/#navbar).

1.To fix the navbar at the top

```
<nav class="navbar navbar-fixed-top">
```

2.To inverse the color of Navbar

```
<nav class="navbar navbar-inverse ">
```

3.Hamburger Collapse button :

```
<div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
```

For Hamburger collapse drop down button to work we need to use j query and java script.

![](/blogs/web-developmenthtmlcss-basics/image-7d4977fa.webp)

4.Grid view :

We split the entire screen into 12 basic available columns, we then split them according to the screen size of the device.

Inside of a row class, we have col – Screen Size – number of columns. For example,

**col-md-6 : It means when we there is a medium screen i want this class to take up 6 pixels or half of the screen.**

```
<div class="row">
        <div class="col-lg boxy" >A Col-Large</div>
        <div class="col-lg boxy" >B Col-Large</div>
        <div class="col-lg boxy" >C Col-Large</div>
      </div>
```

If we have to change the size of the browser then, we can have two parameters for the size of the screen.

```
<div class="row">
        <div class="col-md-3 col-sm-6 boxy" >A Col-Medium-3 and Small-6</div>
        <div class="col-md-3 col-sm-6 boxy" >B Col-Medium-3 and Small-6</div>
        <div class="col-md-3 col-sm-6 boxy" >C Col-Medium-3 and Small-6</div>
        <div class="col-md-3 col-sm-6 boxy" >D Col-Medium-3 and Small-6</div>
      </div>
```

You have various options to modify the grid view, learn more on [https://getbootstrap.com/docs/3.4/examples/grid/](https://getbootstrap.com/docs/3.4/examples/grid/)

![](/blogs/web-developmenthtmlcss-basics/image-13.webp)

Now after all this knowledge you could create a Coffee project, which should look like this

![](/blogs/web-developmenthtmlcss-basics/image-14.webp)

Then using grid layout in Bootstrap, the result should be.

![](/blogs/web-developmenthtmlcss-basics/image-15.webp)

Useful links to further learn from,

1.  [https://www.w3schools.com/](https://www.w3schools.com/)
2.  [https://developer.mozilla.org/en-US/](https://developer.mozilla.org/en-US/)
3.  [https://www.slideshare.net/100002045683871/intro-to-web-dev-235572016?qid=42ae46b7-594a-4b3f-b192-c42d5e769d67&v=&b=&from\_search=4](https://www.slideshare.net/100002045683871/intro-to-web-dev-235572016?qid=42ae46b7-594a-4b3f-b192-c42d5e769d67&v=&b=&from_search=4)
4.  [https://getbootstrap.com/docs/3.3/https://getbootstrap.com/docs/3.3/](https://getbootstrap.com/docs/3.3/)

**_Next Blog contains JavaScript :_** [https://programmerprodigy.code.blog/2020/06/24/javascript-basics-for-web-development/](/blogs/javascript-basics-for-web-development/)

**_GitHub Link to check the basic source code : [https://github.com/kakabisht/Web-Dev-Blog-UI](https://github.com/kakabisht/Web-Dev-Blog-UI)_**.
