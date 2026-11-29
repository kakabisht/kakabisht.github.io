---
title: "Django Basics and Implementation of a basic App"
description: "REFERENCE :https://docs.djangoproject.com/en/3.0/ Installing Django in steps: Install python We are going to use the official release of Django , which can be done by $ python -m pip install Django Verify the installation by typing , open…"
date: "2019-12-17T17:14:19.000Z"
updated: "2020-05-26T12:33:20.000Z"
categories: ["Django","python"]
tags: ["Django","basics","concepts","webdevelopment"]
originalUrl: "https://programmerprodigy.code.blog/2019/12/17/django-basics-and-implementation-of-a-basic-app/"
---

REFERENCE :[https://docs.djangoproject.com/en/3.0/](https://docs.djangoproject.com/en/3.0/)

Installing Django in steps:

1.  Install python
2.  We are going to use the official release of Django , which can be done by **$ python -m pip install Django**
3.  Verify the installation by typing , open a python from you shell >>>**import django** \>>>print(django.get\_version())
4.  That’s it

Difference between Projects and apps

An app is a Web application that does something  
A project is a collection of configuration and apps for a particular website  
A project can contain multiple apps, an app can be in multiple projects .

**First Django app ,part1(Basic poll application)**

1.  A client side which lets you vote and see the poll
2.  An admin , lets you add,change and delete polls

1.From command line go into a directory , where you would like to store your code,then run      $ django-admin startproject mysite .  
This will create a myssite directory in your current directory.Try not using built in Python or Django components

2.Development Server : Change into the outer mysite directory, then run  
$ python manage.py runserver  
Starting development server at http://127.0.0.1:8000/

3\. Creating the Polls app : we’ll create our poll app right next to your manage.py file so that it can be imported as its own top-level module, rather than a sub module of mysite.  
$ python manage.py startapp polls

4.First view: open the file polls/views.py  , put the following python code :

from django.http import HttpResponse  
def index(request):  
return HttpResponse("Hello, world. You're at the polls index.")

5.Create a file called urls.py

from django.urls import path  
from . import views  
urlpatterns = \[  
path('', views.index, name='index'),

6.Add an import for django.urls.include  and insert an include() inmystite/urls.py  
from django.contrib import admin  
from django.urls import include, path  
urlpatterns = \[  
path('polls/', include('polls.urls')),  
path('admin/', admin.site.urls),  
\]

7.You have now wired an index view into the URL configuration :  
$ python manage.py runserver

**The path function passed four arguments:**

1.path(route) : it contains a URL pattern .When processing a request , Django starts at the first pattern in urlpatterns  and makes its way down the list,until it finds one that matches.

2.path(view): When Django finds a matching pattern, it calls the specified view function with HttpRequest object as the first argument and any capture values from the route as keyword arguments.

3.path(kwargs):

4path(name):allows you to make global changes to the UL pattern of your project while only touching a single file

Django follows the **DRY Principle** , the goal is to define your data model in one place and automatically derive things from it

We'll create two models:Question and Choice ,  
1.Question : a question plus a publication date  
2.Choice :text of the choice and vote tally  
Each choice is associated with a question

Each model is represented by a class that subclasses django.db.models.Model , Each model has a number of class variables ,each of which represents a database field in the model.Each field is represented by an instance of Field class ,this tells Django what type of data each field holds .The name of each Field instance is the field’s name ,in machine-friendly format .A field can also have various optional arguments , in this case ,we’ve set the default value of votes to 0. A relationship is defined ,using ForeignKey.

Activating models:

1.  Create database schema (CREATE TABLE)
2.  Create a python database-access API for accessing Question and Choice objects

**Django app, part 2**

Setup the database , create your first model , and get a quick introduction to Django’s automatically generated admin site.

1.Database setup:

1.Open mysite/settings.py , by default we use SQLite , you could chang it to PostgreSQL ,MYSQL or Oracle  
Also set the time zone to your time zone ,then run the command:  
$ python manage.py migrate

By default, INSTALLED\_APPS contains the following apps, all of which come with Django:  
django.contrib.admin – The admin site. You’ll use it shortly.  
django.contrib.auth – An authentication system.  
django.contrib.contenttype – A framework for content types.  
django.contrib.sessions – A session framework.  
django.contrib.messages – A messaging framework.  
django.contrib.staticfiles – A framework for managing static files.

2.Creating models

1.In our polls app we create 2 models :Question and Choice,  
Question question and a publication date  
Choice  text of the choice and vote tally.  
Open polls/model.py  
from django.db import models  
class Question(models.Model):  
question\_text = models.CharField(max\_length=200)  
pub\_date = models.DateTimeField('date published')  
class Choice(models.Model):  
question = models.ForeignKey(Question, on\_delete=models.CASCADE)  
choice\_text = models.CharField(max\_length=200)  
votes = models.IntegerField(default=0)

2.Each field is represented by an instance of a Field class, tells Django what type of data each field holds  
The name of each Field instance is the field's name in machine friendly format .  
Finally a relationship is  defined using ForeignKey ,that tells Django each choice is related to a single question

3.Activating models:

1\. Create a database schema for this app  
2.Create a Python database-access API for accessing Question and Choice

3.Before that we have to include app in our project ,open mysite/settings.py , and under INSTALLED\_APPS=\[add     'polls.apps.PollsConfig' , \]

4\. Now to use Migrations , to tell django we have committed changes , we use command  
$ python manage.py makemigrations polls

5.The sqlmigrate takes migration names and returns their SQL  
$ python manage.py sqlmigrate polls 0001  
This doesn't actually run the migration on your database -instead ,it prints it to the screen so that you can see what SQL Django this is require  
Now run $ python manage.py migrate

4.Playing with the API

1.Invoke the python shell ,$ python manage.py shell

\>>> from polls.models import Choice, Question  
\>>> Question.objects.all()  
<QuerySet \[\]>  
\>>> from django.utils import timezone  
\>>> q = Question(question\_text="What's new?", pub\_date=timezone.now())  
\>>> q.save()  
\>>> q.id  
1  
\>>> q.question\_text  
"What's new?"  
\>>> q.pub\_date  
datetime.datetime(2012, 2, 26, 13, 0, 0, 775217, tzinfo=<UTC>)  
\>>> q.question\_text = "What's up?"  
\>>> q.save()  
\>>> Question.objects.all()  
<QuerySet \[<Question: Question object (1)>\]>#this is not helpful hence we add a \_\_str\_\_()function in polls/model.py

**Open polls/models.py**

from django.db import models  
class Question(models.Model):  
\# …  
def str(self):  
return self.question\_text  
class Choice(models.Model):  
\# …  
def str(self):  
return self.choice\_text #now we add a custom method to this model

**Open polls/models.py**

import datetime  
from django.db import models  
from django.utils import timezone  
class Question(models.Model):  
\# …  
def was\_published\_recently(self):  
return self.pub\_date >= timezone.now() - datetime.timedelta(days=1)

We start a new Python interactive shell by running python manage.py shell again

\>>> from polls.models import Choice, Question  
\# Make sure our \_\_str\_\_() addition worked.  
\>>> Question.objects.all()  
<QuerySet \[<Question: What's up?>\]>  
\>>> Question.objects.filter(id=1)  
<QuerySet \[<Question: What's up?>\]  
\>>> Question.objects.filter(question\_text\_\_startswith='What')  
<QuerySet \[<Question: What's up?>\]  
\>>> from django.utils import timezone  
\>>> current\_year = timezone.now().year  
\>>> Question.objects.get(pub\_date\_\_year=current\_year)  
<Question: What's up?>  
\>>> Question.objects.get(id=2)  
Traceback (most recent call last):  
...  
DoesNotExist: Question matching query does not exist  
.>>> Question.objects.get(pk=1)  
<Question: What's up?>  
\>>> q = Question.objects.get(pk=1)  
\>>> q.was\_published\_recently() True #  
\>>> q = Question.objects.get(pk=1)  
\>>> q.choice\_set.all()  
<QuerySet \[\]> # Create three choices.  
\>>> q.choice\_set.create(choice\_text='Not much', votes=0)  
<Choice: Not much>  
\>>> q.choice\_set.create(choice\_text='The sky', votes=0)  
<Choice: The sky>  
\>>> c = q.choice\_set.create(choice\_text='Just hacking again', votes=0)  
\>>> c.question  
<Question: What's up?>  
\>>> q.choice\_set.all()  
<QuerySet \[<Choice: Not much>, <Choice: The sky>, <Choice: Just hacking again>\]> >>> q.choice\_set.count() 3  
\>>> Choice.objects.filter(question\_\_pub\_date\_\_year=current\_year)  
<QuerySet \[<Choice: Not much>, <Choice: The sky>, <Choice: Just hacking again>\]>  
\>>> c = q.choice\_set.filter(choice\_text\_\_startswith='Just hacking')  
\>>> c.delete()

4.Introducing the Django Admin

1.Creating an admin user ,$ python manage.py   createsuperuser  
Username:  
Password:  
Password(again):  
Superuser created successfully

2.Start the development serer : Django admin site is activated by default , so run the server : $ python manage.py runserver

3.Open polls/admin.py  
from django.contrib import admin  
from .models import Question  
admin.site.register(Question)

**Django app part 3:**

1.Writing more views:

Open polls/views.py  
def detail(request, question\_id):  
return HttpResponse("You're looking at question %s." % question\_id)  
def results(request, question\_id):  
response = "You're looking at the results of question %s."  
return HttpResponse(response % question\_id)  
def vote(request, question\_id):  
return HttpResponse("You're voting on question %s." % question\_id)

Now add the path() calls in polls/urls.py

from django.urls import path  
from . import views  
urlpatterns = \[  
\# ex: /polls/  
path('', views.index, name='index'),  
\# ex: /polls/5/  
path('/', views.detail, name='detail'),  
\# ex: /polls/5/results/  
path('/results/', views.results, name='results'),  
\# ex: /polls/5/vote/  
path('/vote/', views.vote, name='vote'),  
\]

2.Write views that actually do something  
Each view is responsible for doing one of two things  either returning an Http Response or raising an exception.

3.By convention DjangoTemplates looks for a "templates" subdirectory in each of the INSTALLED\_APPS.  
create a directory's -> polls/templates/polls/index.html  
{% if latest\_question\_list %}

{% for question in latest\_question\_list %}         {{ question.question\_text }}     {% endfor %}

{% else %}  
No polls are available.

{% endif %}

4.Update our index view in in polls/views.py  
from django.http import HttpResponse  
from django.template import loader  
from .models import Question  
def index(request):  
latest\_question\_list = Question.objects.order\_by('-pub\_date')\[:5\]  
template = loader.get\_template('polls/index.html')  
context = {  
'latest\_question\_list': latest\_question\_list,  
}  
return HttpResponse(template.render(context, request))

5.A shortcut:render() ,open polls/views.py

from django.shortcuts import render  
from .models import Question  
def index(request):  
latest\_question\_list = Question.objects.order\_by('-pub\_date')\[:5\]  
context = {'latest\_question\_list': latest\_question\_list}  
return render(request, 'polls/index.html', context)

The render() function takes the request object as its first argument, a template name as its second argument and a dictionary as its optional third argument. It returns an HttpResponse object of the given template rendered with the given context.

6.Raising a 404 error:open polls/views.py

from django.http import Http404  
from django.shortcuts import render  
from .models import Question  
…  
def detail(request, question\_id):  
try:  
question = Question.objects.get(pk=question\_id)  
except Question.DoesNotExist:  
raise Http404("Question does not exist")  
return render(request, 'polls/detail.html', {'question': question})

7.A shortcut:get\_object\_or\_404(): open polls/views.py

from django.shortcuts import get\_object\_or\_404, render  
from .models import Question  
…  
def detail(request, question\_id):  
question = get\_object\_or\_404(Question, pk=question\_id)  
return render(request, 'polls/detail.html', {'question': question})

8.Use the template system: Back to the detail() view , open polls/templates/polls/detail.html  
<h1>{{ question.question\_text }}</h1>  
<u1>  
{% for choice in question.choice\_set.all %}  
<li>{{ choice.choice\_text }}</li>  
{% endfor %}  
</ul>

9.Removing hard coded URLs in templates: open polls/index.html,replace this with hard coded string .  
<li><a href="{% url 'detail' question.id %}">{{ question.question\_text }}</a></li>

open polls/urls.py: added the word 'specifics'  
path('specifics/<int:question\_id>/', views.detail, name='detail'),

10.Name spacing URL names: open polls/urls.py ,

from django.urls import path  
from . import views  
app\_name = 'polls'  
urlpatterns = \[  
path('', views.index, name='index'),  
path('/', views.detail, name='detail'),  
path('/results/', views.results, name='results'),  
path('/vote/', views.vote, name='vote'),  
\]

**Django app ,part 4:**

1.Write a minimal form : Open polls/templates/polls/detail.html

<h1>{{ question.question\_text }}</h1>  
{% if  error\_message %}<p><strong>{{ error\_message }}</strong></p>{% endif %}  
{% csrf\_token %}  
{% for choice in question.choice\_set.all %}  
<input type="radio" name="choice" id="choice{{ forloop.counter }}" value="{{ choice.id }}">  
<label for="choice{{ forloop.counter }}">{{ choice.choice\_text }}</label><br>  
{% endfor %}  
<input type="submit" value="Vote">  
</form>

2.Create a Django view ,  that handles the submitted data and does something with it , we create a URL conf for the application

3.Create a dummy implementation of vote() function,open polls/views.py

from django.http import HttpResponse, HttpResponseRedirect  
from django.shortcuts import get\_object\_or\_404, render  
from django.urls import reverse  
from .models import Choice, Question  
…  
def vote(request, question\_id):  
question = get\_object\_or\_404(Question, pk=question\_id)  
try:  
selected\_choice = question.choice\_set.get(pk=request.POST\['choice'\])  
except (KeyError, Choice.DoesNotExist):  
\# Redisplay the question voting form.  
return render(request, 'polls/detail.html', {  
'question': question,  
'error\_message': "You didn't select a choice.",  
})  
else:  
selected\_choice.votes += 1  
selected\_choice.save()  
\# Always return an HttpResponseRedirect after successfully dealing  
\# with POST data. This prevents data from being posted twice if a  
\# user hits the Back button.  
return HttpResponseRedirect(reverse('polls:results', args=(question.id,)))

4.Creating the vote function: open polls/views.py

from django.shortcuts import get\_object\_or\_404, render  
def results(request, question\_id):  
question = get\_object\_or\_404(Question, pk=question\_id)  
return render(request, 'polls/results.html', {'question': question})

5.Create a polls/results.html

<h1>{{ question.question\_text }}</h1>  
<ul>  
{% for choice in question.choice\_set.all %}  
<li>{{ choice.choice\_text }} -- {{ choice.votes }} vote{{ choice.votes|pluralize }}</li> {% endfor %}  
</ul>  
<a href="{% url 'polls:detail' question.id %}">Vote again?</a>

**Generic views: introduce new views based on Django’s generic views**

1.Amend URL conf: open polls/urls.py

from django.urls import path  
from . import views  
app\_name = 'polls'  
urlpatterns = \[  
path('', views.IndexView.as\_view(), name='index'),  
path('/', views.DetailView.as\_view(), name='detail'),  
path('/results/', views.ResultsView.as\_view(), name='results'),  
path('/vote/', views.vote, name='vote'),  
\]

2\. Amend views:open polls/views.py

from django.http import HttpResponseRedirect  
from django.shortcuts import get\_object\_or\_404, render  
from django.urls import reverse  
from django.views import generic  
from .models import Choice, Question

class IndexView(generic.ListView):  
template\_name = 'polls/index.html'  
context\_object\_name = 'latest\_question\_list'  
def get\_queryset(self):  
"""Return the last five published questions."""  
return Question.objects.order\_by('-pub\_date')\[:5\]  
class DetailView(generic.DetailView):  
model = Question  
template\_name = 'polls/detail.html'  
class ResultsView(generic.DetailView):  
model = Question  
template\_name = 'polls/results.html'  
def vote(request, question\_id):  
… # same as above, no changes needed.

**Django app ,part 5:**

1.Automated tests :  
There was a bug in function Question.was\_published\_recently() that if a field is in the future , then also  it shows True for , future\_question.was\_published\_recently()

2.Create a test :open polls/tests.py  
import datetime  
from django.test import TestCase  
from django.utils import timezone  
from .models import Question  
class QuestionModelTests(TestCase):  
def test\_was\_published\_recently\_with\_future\_question(self):  
"""         was\_published\_recently() returns False for questions whose pub\_date  
is in the future.         """  
time = timezone.now() + datetime.timedelta(days=30)  
future\_question = Question(pub\_date=time)         self.assertIs(future\_question.was\_published\_recently(), False)

3.Fixing the bug: open polls/models.py , change the function,  
def was\_published\_recently(self):  
now = timezone.now()  
return now - datetime.timedelta(days=1) <= self.pub\_date <= now

4.More comprehensive tests: open polls/tests.py

def test\_was\_published\_recently\_with\_old\_question(self):  
"""  
was\_published\_recently() returns False for questions whose pub\_date  
is older than 1 day.  
"""  
time = timezone.now() - datetime.timedelta(days=1, seconds=1)  
old\_question = Question(pub\_date=time)  
self.assertIs(old\_question.was\_published\_recently(), False)  
def test\_was\_published\_recently\_with\_recent\_question(self):  
"""  
was\_published\_recently() returns True for questions whose pub\_date  
is within the last day.  
"""  
time = timezone.now() - datetime.timedelta(hours=23, minutes=59, seconds=59)  
recent\_question = Question(pub\_date=time)  
self.assertIs(recent\_question.was\_published\_recently(), True)

5.Django test client : $ python manage.py shell

\>>>from django.test.utils  import setup\_test\_environment  
\>>>setup\_test\_environment()  
\>>>from django.test import Client  
\>>>client=Client()  
\>>>response=client.get('/')  
Not Found  
\>>>response.status\_code  
404  
\>>>from django.urls import reverse  
\>>>response=client.get(reverse('polls:index'))  
\>>>response.status\_code  
200  
\>>>response.content  
b'\\n    <ul>\\n    \\n        <li><a href="/polls/1/">What's up?</a></li>\\n    \\n    </ul>\\n\\n'  
\>>>response.context\['latest\_question\_list'\]  
<QuerySet \[,Question:What's up?\]>

6.Improving our view:open polls/views.py

from django.utlis import timezone  
def get\_queeryset(self):  
return Question.objects.filter(pub\_date\_lte=timezone.now()).order\_by('-pub\_date')\[:5\]

7.Testing our new view:open polls/tests.py

from django.urls import reverse  
def create\_question(question\_text, days):  
"""  
Create a question with the given question\_text and published the  
given number of days offset to now (negative for questions published  
in the past, positive for questions that have yet to be published).  
"""  
time = timezone.now() + datetime.timedelta(days=days)  
return Question.objects.create(question\_text=question\_text, pub\_date=time)  
class QuestionIndexViewTests(TestCase):  
def test\_no\_questions(self):  
"""  
If no questions exist, an appropriate message is displayed.  
"""  
response = self.client.get(reverse('polls:index'))  
self.assertEqual(response.status\_code, 200)  
self.assertContains(response, "No polls are available.")  
self.assertQuerysetEqual(response.context\['latest\_question\_list'\], \[\])  
def test\_past\_question(self):  
"""     Questions with a pub\_date in the past are  
displayed on the     index page.     """

create\_question(question\_text="Past question.", days=-30)     response = self.client.get(reverse('polls:index'))     self.assertQuerysetEqual(response.context\['latest\_question\_list'\],         \['<Question: Past question.>'\]     )  
def test\_future\_question(self):  
"""     Questions with a pub\_date in the future aren't displayed on     the index page.     """     create\_question(question\_text="Future question.", days=30)     response = self.client.get(reverse('polls:index'))     self.assertContains(response, "No polls are available.")     self.assertQuerysetEqual(response.context\['latest\_question\_list'\], \[\])  
def test\_future\_question\_and\_past\_question(self):  
"""     Even if both past and future questions exist, only past questions     are displayed.     """     create\_question(question\_text="Past question.", days=-30)     create\_question(question\_text="Future question.", days=30)     response = self.client.get(reverse('polls:index'))     self.assertQuerysetEqual(         response.context\['latest\_question\_list'\],         \['<Question: Past question.>'\]     )  
def test\_two\_past\_questions(self):  
"""     The questions index page may display multiple questions.     """  
create\_question(question\_text="Past question 1.", days=-30)  
create\_question(question\_text="Past question2.", days=-5)     response = self.client.get(reverse('polls:index'))     self.assertQuerysetEqual(response.context\['latest\_question\_list'\],  
\['<Question: Past question 2.>', '<Question: Past question 1.>'\]     )

8.Testing DetailView  : open polls/views.py

class DetailView(generic.DetailView):  
…  
def get\_queryset(self):  
"""  
Excludes any questions that aren't published yet.  
"""  
return Question.objects.filter(pub\_date\_\_lte=timezone.now())

now open polls/tests.py

class QuestionDetailViewTests(TestCase):  
def test\_future\_question(self):  
"""  
The detail view of a question with a pub\_date in the future  
returns a 404 not found.  
"""  
future\_question = create\_question(question\_text='Future question.', days=5)  
url = reverse('polls:detail', args=(future\_question.id,))  
response = self.client.get(url)  
self.assertEqual(response.status\_code, 404)  
def test\_past\_question(self):  
"""     The detail view of a question with a pub\_date in the past     displays the question's text.     """      past\_question = create\_question(question\_text='Past  Question.', days=-5)  
url = reverse('polls:detail', args=(past\_question.id,))     response = self.client.get(url)     self.assertContains(response, past\_question.question\_text)

**Django app ,part 6:**

1.Customizing : open(polls/static/polls/style.css):  
li a {  
color: green;  
}

2.open polls/templates/polls/index.html:  
on top of the existing code  
{% load static %}  
<link rel="stylesheet" type="text/css" href="{% static 'polls/style.css' %}">

3.Add a background -image: open polls/static/polls/style.css

body {  
background: white url("images/background.gif") no-repeat;  
}

**Django app, part7:**

1.Customizing the admin form : open polls/admin.py

from django.contrib import admin  
from .models import Question  
class QuestionAdmin(admin.ModelAdmin):  
fields = \['pub\_date', 'question\_text'\]  
admin.site.register(Question, QuestionAdmin)

2.form up into fieldsets: open polls/admin.py

from django.contrib import admin  
from .models import Question  
class QuestionAdmin(admin.ModelAdmin):  
fieldsets = \[  
(None,               {'fields': \['question\_text'\]}),  
('Date information', {'fields': \['pub\_date'\]}),  
\]  
admin.site.register(Question, QuestionAdmin)

3.Adding related objects : open polls/admin.py

from django.contrib import admin  
from .models import Choice, Question  
class ChoiceInline(admin.StackedInline):  
model = Choice  
extra = 3  
class QuestionAdmin(admin.ModelAdmin):  
fieldsets = \[  
(None,               {'fields': \['question\_text'\]}),  
('Date information', {'fields': \['pub\_date'\], 'classes': \['collapse'\]}),  
\]  
inlines = \[ChoiceInline\]  
admin.site.register(Question, QuestionAdmin)

4.To reduce time ,instead of StackedInLine change it to TabularInLine

5.Customize the admin change list: open polls/admin.py

class QuestionAdmin(admin.ModelAdmin):  
\# ...  
list\_display = ('question\_text', 'pub\_date', 'was\_published\_recently')  
list\_filter = \['pub\_date'\]

then open polls/models.py :

class Question(models.Model):  
\# …  
def was\_published\_recently(self):  
now = timezone.now()  
return now - datetime.timedelta(days=1) <= self.pub\_date <= now  
was\_published\_recently.admin\_order\_field = 'pub\_date'  
was\_published\_recently.boolean = True  
was\_published\_recently.short\_description = 'Published recently?'
