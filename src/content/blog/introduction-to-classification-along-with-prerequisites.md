---
title: "Introduction to Classification along with prerequisites"
description: "I took Introduction to Artificial Intelligence class at my university given by Swati Ahirao ma’am. This blog covers prerequisites for classification, common terminologies used in classification, basics of classification, logistic…"
date: "2021-05-22T13:30:01.000Z"
updated: "2021-05-22T14:58:43.000Z"
categories: ["AI"]
tags: ["Bagging","Boosting","Decision Tree","K-Nearest Neighbors(KNN)","Random forest","classification","logistic regression","prerequisites for classification","quality of a classification model"]
image: "/blogs/introduction-to-classification-along-with-prerequisites/classification-b-2.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/05/22/introduction-to-classification-along-with-prerequisites/"
---

I took Introduction to Artificial Intelligence class at my university given by [Swati Ahirao ma’am.](https://scholar.google.co.in/citations?user=iolSmFYAAAAJ) This blog covers prerequisites for classification, common terminologies used in classification, basics of classification, logistic regression, K-Nearest Neighbors(KNN) algorithm, Decision Tree algorithm, Various Ensemble Methods such as bagging, boosting and random forest and evaluation of the quality of a classification model.

![](/blogs/introduction-to-classification-along-with-prerequisites/classification-b.webp)

_Credits: [https://cdn-images-1.medium.com/max/1600/0\*5XOGJ81j9aEJ8pSQ.png](https://cdn-images-1.medium.com/v2/resize:fit:1600/0*5XOGJ81j9aEJ8pSQ.png)_

### Things to know before learning Classification,

**1.Features:** they are individual independent variables which acts as the input in the system. Prediction models uses these features to make predictions.

New features can also be extracted from old features using a method known as ‘feature engineering’. Features are also called attributes and the number of features is dimensions

**2.Labels:** they are the final output or target Output. It can also be considered as the output classes.  We obtain labels as output when provided with features as input.

![](/blogs/introduction-to-classification-along-with-prerequisites/36d22-l.webp)

_Credits: [https://3.bp.blogspot.com/-UhZht-S1fwU/W6D0MazazxI/AAAAAAAABQU/X-LTeXBeYS0eeyPkUMuKBioUrX-BWnYzACLcBGAs/s1600/l.jpg](https://3.bp.blogspot.com/-UhZht-S1fwU/W6D0MazazxI/AAAAAAAABQU/X-LTeXBeYS0eeyPkUMuKBioUrX-BWnYzACLcBGAs/s1600/l.jpg)_

**3.Under fitting:** When our model can’t find the pattern in the data this maybe due to various reasons such as less data fed to the model for training.

**4.Over fitting:** When our model can find the pattern in our test data set and not in every data set this maybe due to too much details or features in the data set.

An example to explain under fitting and over fitting will be studying for a test,

1.  Under fitted students are the students who did not prepare that well for the test.
2.  Over fitted students are the students who basically memorized the entire study material given, but will have problems with questions outside the material given. As they did not understand the topic they simply mugged it up.
3.  Generalized/Robust students are the students who learned the concept from the study material and can solve similar questions outside from the study material.

_[Image no longer available]_

_Credits: [https://www.codeproject.com/KB/AI/1207728/36.png](https://www.codeproject.com/KB/AI/1207728/36.png)_

**5.Noise in a data set:** _the data points that don’t really represent the true properties of your data, but random chance_.

**6.Significance level:** tells you how likely it is that your result has _not_ occurred by chance.

Significance is expressed as a probability that your results have occurred by chance. You are generally looking for it to be less than a certain value.

**7.Confidence level:** A confidence interval (or confidence level) is a range of values that have a given probability that the true value lies within it.

Confidence intervals and significance are standard ways to show the quality of your statistical results. This will ensure that your data set and model is valid and reliable.

**8.Sigmoid functions** have the property that they map the entire number line into a small range such as between 0 and 1, or -1 and 1.

**An use case is to convert a real value into one that can be interpreted as a probability.** Sigmoid functions are also useful for many machine learning applications where a real number needs to be converted to a probability.

The sigmoid function (named because it looks like an s) is also called the logistic function, and gives logistic regression its name.

![](/blogs/introduction-to-classification-along-with-prerequisites/o1dg7.webp)

_Credits: [https://i.stack.imgur.com/o1dG7.png](/blogs/introduction-to-classification-along-with-prerequisites/o1dg7.webp)_

**9\. H_ypothesis set_**: A space of possible hypotheses for mapping inputs to outputs that can be searched, often constrained by the choice of the framing of the problem, the choice of model and the choice of model configuration.

**A single hypothesis**, e.g. an instance or specific candidate model that maps inputs to outputs and can be evaluated and used to make predictions.

### _What do you mean by Classification?_

The process of recognition, understanding, and grouping of objects and ideas into preset categories. In simple terms, it can be understood as a form of “pattern recognition,”.

Classification algorithms used in machine learning utilize input training data for the purpose of predicting the likelihood or probability that the data that follows will fall into one of the predetermined categories.

![](/blogs/introduction-to-classification-along-with-prerequisites/textclassificationexample.webp)

_Credits: [https://developers.google.com/machine-learning/guides/text-classification/images/TextClassificationExample.png](/blogs/introduction-to-classification-along-with-prerequisites/textclassificationexample.webp)_

For example, we might decide if an email is spam, if it exceeds spam probability of 0.7. That 0.7 is our classification threshold. If an email has a spam probability over 0.7 probability then its spam otherwise not.

**A.Binary Classification:** we have only two class labels.

For example our spam email classification, either our email is spam or not spam depending on our value of classification threshold.

**B.Multi class Classification:** we have more than two class labels.

For example our IRIS classification, either our flower is setosa or versicolor or virginca depending.

_[Image no longer available]_

_Credits: [https://msdnshared.blob.core.windows.net/media/2018/07/070618\_0620\_AnnouncingM2.png](https://msdnshared.blob.core.windows.net/media/2018/07/070618_0620_AnnouncingM2.png)_

**Different types of classification algorithms are,**

### 1.Logistic Regression:

We use logistic regression for the binary classification of data-points. We perform categorical classification such that an output belongs to either of the **two classes (1 or 0)**. 

**For example –** Spam email classification, it is either spam or not spam.

Two of the important parts of logistic regression are **Hypothesis and Sigmoid Curve**. With the help of this hypothesis, we can derive the likelihood of the event. The data generated from this hypothesis can fit into the log function that creates an **S-shaped curve known as “sigmoid”**. 

```
h = g(K^(t) * X), where g is the sigmoid function, 

g(w) = 1 / (1 + e^(-w))

After substituting g in h, we get

h = 1 / (1 + e^(-Kt) * X)
```

where,

1.  h(x) is interpreted as the probability that y = 1 for input x
2.  X is probability of events such as that some email message x is spam (1) as opposed to ham (0)
3.  w is a set of parameters. Different values for the parameters w lead to different decision boundaries

We can use Gradient Descent to find the values of w that have the lowest cost

**Logistic regression has some commonalities with linear regression, but you should think of it as classification, not regression.**

![](/blogs/introduction-to-classification-along-with-prerequisites/0a6427992566d119af2062ff368cfc4b.webp)

_Credits: [https://i.pinimg.com/originals/0a/64/27/0a6427992566d119af2062ff368cfc4b.png](/blogs/introduction-to-classification-along-with-prerequisites/0a6427992566d119af2062ff368cfc4b.webp)_

**Advantages of Logistic regression,**

1.  They are super easy to implement.
2.  The probabilities resulting from this approach are well-calibrated. This makes it more reliable than other models.
3.  They are less prone to over-fitting by using a technique referred to as regularization.
4.  It provides a more accurate result for many simple data sets than when any other approach is used. It, however, performs well when the data set has linearly separable features.
5.  Logistic regression can easily extend to multiple classes and a natural probabilistic.

**Disadvantages of logistic regression**,

1.  High dimensional datasets lead to the model being over-fit, leading to inaccurate results on the test set. As very high regularization may result in under-fit on the model, resulting in inaccurate results.
2.  Non-linear problems cannot be solved using the logistic regression technique.
3.  Logistic regression is not as powerful as other algorithms.
4.  When the number of observations is lesser, it may result in over-fitting.
5.  In logistic regression, data maintenance is higher as data preparation is tedious.

### 2.K-Nearest Neighbors(KNN):

K-Nearest Neighbour (K-NN) is a simple algorithm that stores all the available cases and classifies the new data or case based on a similarity measure. It queries the _k_ points that are closest to the sample point and returns the most frequently used label of their class as the predicted label.

For example- IRIS flower Classification into Virginica, Versicolor or Setosa.

It is called Lazy algorithm because it does not need any training data points for model generation. As, all training data is used in the testing phase which makes training faster and testing phase slower and costlier.

![](/blogs/introduction-to-classification-along-with-prerequisites/00ee3-18lt4y2obpm-bb-79eduana.webp)

_Credits: [http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/05/00ee3-18lt4y2obpm\_bb-79eduana.png](http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/05/00ee3-18lt4y2obpm_bb-79eduana.png)_

#### How to choose K?

k is a free “hyperparameter” of the algorithm.

1.  One option is to try different values of k when evaluating on test data.
2.  Rather than split data into two parts, training and test, we split data into three parts, training and validation (aka development) and test.
3.  Use the validation data as “pseudo-test data” to tune (choose best) k○Do final evaluation on the test data only once

#### How do we calculate the distance between various class labels?

The Euclidean distance is the most common distance metric used in low dimensional data sets.While Euclidean distance is useful in low dimensions, it doesn’t work well in high dimensions and for categorical variables. 

**The drawback of Euclidean distance is that it ignores the similarity between attributes.**

![](/blogs/introduction-to-classification-along-with-prerequisites/4d102-1mfnkqdk8oeoruztd6gnepw.webp)

_Credits: [http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/05/4d102-1mfnkqdk8oeoruztd6gnepw.png](http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/05/4d102-1mfnkqdk8oeoruztd6gnepw.png)_

**Advantages of KNN**

1.  Simple and intuitive
2.  Data does not have to be linearly separable

**Disadvantages of KNN:**

1.  Need to store large full training data
2.  Test time is very slow
3.  Prefer to pay for expensive training in exchange for fast prediction
4.  kNN is an instance-based classifier: must carry around training data (waste of space)
5.  Training easy yet Testing hard

### 3.Decision Tree:

A decision tree represents a procedure for classifying categorical data based on their attributes. The construction of decision tree does not require any domain knowledge or parameter setting and there for appropriate for exploratory knowledge discover.

The tree should be compact, so that it generalizes well to non-training data without overfitting and it should predict labels of training data accurately.

![](/blogs/introduction-to-classification-along-with-prerequisites/image-13.webp)

**A decision tree has 2 kinds of nodes**,

1.  Each leaf node has a class label, determined by majority vote of training examples reaching that leaf.
2.  Each internal node is a question on features. It branches out according to the answers.

#### What do you mean by **Entropy** and Information Gain?

Entropy is a measure of uncertainty or impurity. More uncertainty, more entropy!

The information gain when we divide the data using a particular feature is the reduction in entropy.

When deciding what feature to test at the root of a tree, we look at the entropy at the root node (parent) and the entropy at the children of the root node.

Using different features at the root to split the data will result in different children with different entropies. We greedily choose the feature that maximizes information gain

```
Information Gain = entropy(parent) - [weighted average entropy(children)]
```

#### What about over fitting?

On some problems, a large tree will be constructed when there is actually no pattern to be found. Over fitting becomes more likely as the hypothesis space and the number of inputs grows, and less likely as we increase the number of training examples

Decision trees will over fit as standard decision trees have no learning bias and lots of variance. We must introduce some bias towards simpler trees

**How to Build Small Trees**?

1.  If growing the tree larger hurts performance, then stop growing
    1.  Fixed depth
    2.  Fixed number of leaves
2.  Grow the full tree, then prune the tree bottom-­‐up (collapse some sub trees)

![](/blogs/introduction-to-classification-along-with-prerequisites/dtprune.webp)

_Credits: [https://www.cs.cmu.edu/~bhiksha/courses/10-601/decisiontrees/DTprune.png](/blogs/introduction-to-classification-along-with-prerequisites/dtprune.webp)_

**Advantages of Decision tree,**

1.  Easy to understand how to implement
2.  Work well in practice for many problems
3.  Easy to explain model predictions, i.e., interpretable

**Disadvantages of Decision tree,**

1.  Need to store large tree
2.  No principled pruning method to avoid overfitting
3.  Not effective for all problems, e.g., the majority function, which returns 1 if and only if more than half the inputs are 1, and returns 0 otherwise (requires an exponentially large decision tree)

### 4.Various Ensemble Methods

Ensemble methods combine several base models in order to produce one optimal predictive model

Rather than just relying on one Decision Tree and hoping we made the right decision at each split, Ensemble Methods allow us to take a sample of Decision Trees into account, calculate which features to use or questions to ask at each split, and make a final predictor based on the aggregated results of the sampled Decision Trees.

1.  **Bagging**: Take repeated samples from the training set to generate many different bootstrapped training sets. Construct a tree for each bootstrapped training set, creating a collection of trees. To make a prediction for a new example, take the majority classification prediction from the bagged collection of trees.
2.  **Boosting**: Trees are learned sequentially. Consecutive trees are based on the error from the previous tree. When an input is miss classified by a tree, its weight is increased so that the next tree is more likely to classify it correctly. Trees are kept small so that the boosting approach learns slowly. With each subsequent tree, we improve the fit in areas where the previous tree did not perform well.

![](/blogs/introduction-to-classification-along-with-prerequisites/schematic.webp)

_Credits: [https://tupleblog.github.io/images/post/baggingboosting/schematic.png](/blogs/introduction-to-classification-along-with-prerequisites/schematic.webp)_

3.**Random Forest:** As with bagging, a collection of trees is created from bootstrapped training samples. With random forests, however, each time we construct a node in a tree by choosing greedily among the features, we choose among all features but rather among a randomly sampled subset of features.

![](/blogs/introduction-to-classification-along-with-prerequisites/maxresdefault.webp)

_Credits: [https://i.ytimg.com/vi/goPiwckWE9M/maxresdefault.jpg](/blogs/introduction-to-classification-along-with-prerequisites/maxresdefault.webp)_

### How are we going to evaluate the quality of that model, after choosing classification method?

We need some new metrics, our regression metrics aren’t sufficient. These metrics depend on our data set types,

For all these metrics we consider a matrix of 2 \* 2 dimension, containing all the outcomes. For example, we can consider a model categorizing an apple from a data set containing apples and oranges.

![](/blogs/introduction-to-classification-along-with-prerequisites/image-8.png)

1.  True Positive: Input is an apple and output is an apple
2.  False Negative: Input is an apple and output is an orange
3.  False Positive: Input is an orange and output is an apple
4.  True Negative: Input is an orange and output is an orange

#### Various metrics we use are

1.**Precision**: Ratio of Correct Predictions by total predictions

```
Precision (H) = TP /(TP+FP)
```

2.**Recall**: Ratio of Correct Predictions by total Items

```
Recall (H) = TP /(TP+FN)
```

**Whenever someone tells you what the precision value is, you need to also ask about the recall value before you can say anything about how good the model is.**

3.**Accuracy**: Ratio of number of correct predictions divided by the total number of predictions

```
Accuracy = (TruePositive + TrueNegative) / Total
```

**4.F1 Score**: It is the harmonic mean of precision and recall

```
F1-score = 2*Precision*Recall / (Precision+Recall)
```

#### Q.When to use accuracy and when to use other metrics?

![](/blogs/introduction-to-classification-along-with-prerequisites/image-9.webp)

We usually use Accuracy only for balanced data sets, i.e datasets containing the same number of items from all the classes

So for example of apples and oranges,

![](/blogs/introduction-to-classification-along-with-prerequisites/image-10.png)

```
Accuracy for model is: (I/P Apples and O/ P Apple + I/P Oranges and O/P Oranges) / Sum of all values in matrix.
Accuracy for model = 10/20 = 50 %
```

![](/blogs/introduction-to-classification-along-with-prerequisites/image-11.webp)

We usually use F1 Score for Unbalanced data sets i.e datasets not containing the same number of items from all the classes.

![](/blogs/introduction-to-classification-along-with-prerequisites/image-12.png)

```
F1 score for model is: (Recall + precision) /2
Recall= TP /(TP+FN) = 10/ 14 = 0.714
Precision = TP /(TP+FP)= 10/ 12 =0.833
F1 score = 0.7735 %
```

**For more information,**

1.  [https://www.cs.toronto.edu/~urtasun/courses/CSC411\_Fall16/CSC411\_Fall16.html](https://www.cs.toronto.edu/~urtasun/courses/CSC411_Fall16/CSC411_Fall16.html)
2.  [https://people.csail.mit.edu/dsontag/courses/ml12/](https://people.csail.mit.edu/dsontag/courses/ml12/)
3.  [https://web.archive.org/web/20200922164248/https://www.autonlab.org/resources/tutorials](https://web.archive.org/web/20200922164248/https://www.autonlab.org/resources/tutorials)

**Previous blog was related to regression** : [https://programmerprodigy.code.blog/2021/05/15/introduction-to-regression-along-with-prerequisites/](/blogs/introduction-to-regression-along-with-prerequisites/)

**My GitHub repository:** [https://github.com/kakabisht/AI\_lab](https://github.com/kakabisht/AI_lab)
