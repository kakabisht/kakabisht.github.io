---
title: "Introduction to AWS and AWS Compute Services"
description: "Introduction to AWS cloud and it’s benefits, cloud deployment models and service models, AWS compute services, its security and compliance."
date: "2021-02-15T03:51:52.000Z"
updated: "2021-02-22T08:42:54.000Z"
categories: ["AWS"]
tags: ["AWS Lambda","AWS batch","AWS elastic beanstalk","AWS lightsail","EBS","EC2","EC2 container service","ECR","EKS","ELB","ELB and EC2","Elastic Load balancer","Elastic container registry","Elastic container service for kubernetes","Integration of ELB and EC2","Introduction to AWS compute services","Introduction to aws","Security and compliance of cloud","basics of aws compute services","basics of cloud computing","different cloud deployment models","different cloud service models","introduction to cloud computing"]
image: "/blogs/introduction-to-aws-and-aws-compute-services/aws-compute-f.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/02/15/introduction-to-aws-and-aws-compute-services/"
---

I spent over a week reading **about cloud deployment models and service models, AWS compute services, its security and compliance.** I have started with explaining what do you mean by cloud and it’s benefits.

### _Q.What is cloud?_

It refers to **servers that are accessed over the Internet or Ethernet cables, an on-demand shared resources offering compute, storage, databases, analytics and much more that can be deployed and scaled with ease**. By using cloud computing, users and companies don’t have to manage physical servers themselves or run software applications on their own machines, they can focus on their own application code.

_AWS is a cost-effective solution for businesses as its a pay-as-you-go model._

**Cloud benefits**,

1.  You can access as much or as little resources/services as you need, and scale up and down as required with only a few minutes’ notice. You can scale horizontally or vertically.
2.  Increase in agility for the organization, since the cost and time it takes to experiment and develop is significantly lower.
3.  Cloud computing lets you focus on your own customers, rather than on the heavy lifting of racking, stacking, and powering servers. So you can focus on your code and it’s efficiency.
4.  Easily deploy your application in multiple regions around the world. This means you can provide lower latency and a better experience for your customers at minimal cost.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20200911233944/https://image.slidesharecdn.com/hsbcandawsday-awsfoundations-170709164032/95/hsbc-and-aws-day-aws-foundations-5-638.jpg?cb=1499618785](https://web.archive.org/web/20200911233944/https://image.slidesharecdn.com/hsbcandawsday-awsfoundations-170709164032/95/hsbc-and-aws-day-aws-foundations-5-638.jpg?cb=1499618785)_

**Q.What do you mean by Compute?**

Compute can be thought of as processing power required by application to process and execute it’s tasks. A physical server within a data center would be considered a Computer resource as it may have multiple CPU’s and many Gigabytes of RAM.

### _Q.What is Cloud Computing?_

Cloud computing provides a simple way to access servers, storage, databases and a broad set of application services over the Internet.

**A cloud services platform such as Amazon Web Services owns and maintains the network-connected hardware required for these application services, while you provision and use what you need via a web application.** You can access as many resources as you need, almost instantly, and only pay for what you use.

_[Image no longer available]_

_Credits: [https://www.novelvox.com/wp-content/uploads/2020/05/Cloud-Computing-Models.jpg](https://www.novelvox.com/wp-content/uploads/2020/05/Cloud-Computing-Models.jpg)_

**There are different cloud deployment models, a simple problem statement can be you wanting to travel from point A to point B, now options available are,**

1.  **Public provider** owns and operates all the hardware needed to run a public cloud. For our problem statement _**think of it as using a bus for transportation**._
    1.  Low cost for the ticket
    2.  Limited tickets and, less reliability and security in reaching the place on time.
2.  **Private cloud** belongs to a specific organization. That organization controls the system and manages it in a centralized fashion. For our problem statement _**think of it as using your own car for transportation.**_
    1.  High cost and maintenance required.
    2.  Fixed spacing but Highly secure in reaching the place.
    3.  Full control over the device.
3.  **Hybrid cloud** is a combination of two or more infrastructures, every model within a hybrid is a separate system, but they are all a part of the same architecture. For our problem statement **_think of it as renting a private taxi._**
    1.  Cost effective while comparing with your own car.
    2.  Secure and Flexible up-to certain extent.
    3.  Can be very complex and may cater to specific use cases or destinations.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20200903141015/https://www.smactechlabs.com/wp-content/uploads/2020/04/internet-network-1.jpg](https://web.archive.org/web/20200903141015/https://www.smactechlabs.com/wp-content/uploads/2020/04/internet-network-1.jpg)_

**There are different cloud service models, Each type of cloud service, and deployment method, provides you with different levels of control, flexibility, and management.**

![](/blogs/introduction-to-aws-and-aws-compute-services/saas-paas-iaas-diagram.svg)

_Credits: [https://www.cloudflare.com/img/learning/serverless/glossary/platform-as-a-service-paas/saas-paas-iaas-diagram.svg](/blogs/introduction-to-aws-and-aws-compute-services/saas-paas-iaas-diagram.svg)_

**_A simple problem statement can be you wanting to eat pizza, now options available are,_**

**In traditional on-premises services, you will have to make everything at home.** From setting dining table, owning a oven, making the pizza dough, tomato sauce and other ingredients.

1.  **_Infrastructure as a Service (IaaS)_** provides you with the highest level of flexibility and management control over your IT resources. For our problem statement, which is eating pizza,
    1.  _Vendor will manage getting all the ingredients from the market such as pizza dough and tomato sauce. You have to focus on resources you already own such as dinning table and oven._
2.  **_Platform as a Service (PaaS)_** manages the underlying infrastructure ( hardware and operating systems) and allow you to focus on the deployment and management of your applications. For our problem statement, which is eating pizza,
    1.  _Vendor will manage getting all the ingredients from the market and using an oven to make it for you. You have to focus on managing the dining table for the pizza._
3.  **_Software as a Service (SaaS)_**, a completed product that is run and managed by the service provider. With a SaaS offering you do not have to think about how the service is maintained or how the underlying infrastructure is managed, you only need to think about how you will use that particular piece software.
    1.  _Vendor will manage getting all the ingredients from the market and using an oven to make it for you, and setting up the dining table. You have to focus on enjoying the pizza._

_[Image no longer available]_

_Credits: [https://www.valueblue.nl/wp-content/uploads/2017/08/Management-Iaas-Saas-Paas-Cloud.jpg](https://www.valueblue.nl/wp-content/uploads/2017/08/Management-Iaas-Saas-Paas-Cloud.jpg)_

##### A few AWS Cloud computing services,

**1.Elastic Compute cloud (EC2):** Allows you to deploy virtual servers within your AWS environment. Most people will require an Ec2 instance within their environment as a part of at least one of their solutions. Configuration of EC2 depends on,

1.  Amazon machine image(AMIs): a template of pre-configured EC2 instances, to quickly launch your instance.
2.  Instance types: depends on the parameters such as CPU’s, memory, storage …
3.  Instance Purchasing Options: You can choose your ec2 instances from on-demand, spot, reserved, .. purchasing options.
4.  Storage options: Depending on your instance selected, you can select
    1.  Persistent storage
    2.  Ephemeral storage

![](/blogs/introduction-to-aws-and-aws-compute-services/b2ed1-ami.webp)

_Credits: [http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/02/b2ed1-ami.png](http://programmerprodigycode.wordpress.com/wp-content/uploads/2021/02/b2ed1-ami.png)_

_For more information on EC2, [https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html)_

##### Q.What is a container?

It holds everything an applications needs to run from within its container package.

**2.EC2 Container Service(EBS):** Runs Docker-enabled applications packaged as containers across a cluster of EC2 instances without a complex cluster management system.

**_An amazon ECS cluster is comprised of a collection of EC2 instances, these instances still operate in much the same was as a single EC2 instance. A Cluster can only scale in a single region._**

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20240116032950/https://image.slidesharecdn.com/6-170607222654/95/backing-up-amazon-ec2-with-amazon-ebs-snapshots-june-2017-aws-online-tech-talks-6-638.jpg?cb=1496874517](https://web.archive.org/web/20240116032950/https://image.slidesharecdn.com/6-170607222654/95/backing-up-amazon-ec2-with-amazon-ebs-snapshots-june-2017-aws-online-tech-talks-6-638.jpg?cb=1496874517)_

_For more information on EBS, [https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html](https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html)_

**3.Elastic Container Registry(ECR):** Provides a secure location to store and manage your docker images.

**_This is a fully managed service, so you don’t need to provision any infrastructure to allow you to create this registry of docker images._**

![](/blogs/introduction-to-aws-and-aws-compute-services/image-97310d46.webp)

_Credits: [https://d1.awsstatic.com/diagrams/product-page-diagrams/Product-Page-Diagram\_Amazon-ECR.bf2e7a03447ed3aba97a70e5f4aead46a5e04547.png](/blogs/introduction-to-aws-and-aws-compute-services/image-97310d46.webp)_

_For more information on ECR, [https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html)_

**4.Elastic Container service for Kubernetes (EKS)**: Kubernetes: Container orchestration tool designed to automate, deploy, scale and operate containerized applications.

**_EKS allows you to run Kubernetes across your AWS infrastructure without having to take care of provisioning and running the Kubernetes management infrastructure in what’s referred to as the control plane._**

![](/blogs/introduction-to-aws-and-aws-compute-services/image-1.webp)

_Credits: [https://rssoftware.files.wordpress.com/2020/11/image-1.png](/blogs/introduction-to-aws-and-aws-compute-services/image-1.webp)_

_For more information, [https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html)_

**5.AWS Elastic Beanstalk:** AWS managed service that takes your code of your web application code and automatically provisions and deploys the required resources with AWS to make the web application operational.

**_An ideal service for developers who are not familiar with necessary AWS skills._**

_[Image no longer available]_

_Credits: [https://mindmajix.com/blogs/images/Complete-Resource-Control.png](https://mindmajix.com/blogs/images/Complete-Resource-Control.png)_

_For more information, [https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)_

**6.AWS Lambda:** It is a serverless compute service that allows you to run your application code without having to manage EC2 instances.

**_Serverless means that you do not need to worry about provisioning and managing your own compute resource to run your own code, instead this is managed and provisioned by AWS._**

_[Image no longer available]_

_Credits: [https://42vnof42im1n3ecs8l2w7ez1-wpengine.netdna-ssl.com/wp-content/uploads/2020/08/product-page-diagram\_Lambda-HowItWorks.68a0bcacfcf46fccf04b97f16b686ea44494303f.png](https://42vnof42im1n3ecs8l2w7ez1-wpengine.netdna-ssl.com/wp-content/uploads/2020/08/product-page-diagram_Lambda-HowItWorks.68a0bcacfcf46fccf04b97f16b686ea44494303f.png)_

_You only have to pay for computer power when lambda is in use via it’s functions._

**Components of AWS Lambda**,

1.  The Lambda function is compiled of your own code that you want Lambda to invoke as per defined triggers.
2.  Event sources are AWS services that can be used to trigger your Lambda functions.
3.  A trigger is essentially an operation from an event source that causes the function to invoke.
4.  Downstream Resources are resources that are required during the execution of your lambda function.
5.  Log streams help to identify issues and troubleshoot issues with your lambda function.

_[Image no longer available]_

_Credits: [https://image.slidesharecdn.com/gettingstartedwithawslambdaandtheserverlesscloud-160818170616/95/getting-started-with-aws-lambda-and-the-serverless-cloud-by-jim-tran-principal-solutions-architect-aws-10-638.jpg?cb=1473363544](https://image.slidesharecdn.com/gettingstartedwithawslambdaandtheserverlesscloud-160818170616/95/getting-started-with-aws-lambda-and-the-serverless-cloud-by-jim-tran-principal-solutions-architect-aws-10-638.jpg?cb=1473363544)_

_For more information on AWS Lambda, [https://docs.aws.amazon.com/lambda/latest/dg/welcome.html](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)_

**7.AWS batch:** Used to manage and run batch computing workloads within AWS.

**_Primarily used in specialist use cases which require a vast amount of compute power across a cluster of compute resources to complete batch processing executing a series of tasks._**

_[Image no longer available]_

_Credits: [https://acloudxpert.com/wp-content/uploads/2019/10/product-page-diagram-AWS-Batch\_digital-media-1.ebb47115d796e652c924f69c498f89fd12aa8ea5.png](https://acloudxpert.com/wp-content/uploads/2019/10/product-page-diagram-AWS-Batch_digital-media-1.ebb47115d796e652c924f69c498f89fd12aa8ea5.png)_

1.  Jobs: Classed as the unit of work that is to be run by AWS batch.
2.  Job definition: Define specific parameters for the Jobs themselves and dictate how the job will run and with what configuration.
3.  Job queues: Scheduled are placed into a job queue when they run
4.  Job scheduling: Takes care of when a job should be run and from which compute environment.

_For more information, [https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html](https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html)_

**8.Lightsail:** Much like an EC2 instance but without as many configurable steps throughout its creation.

**_It has been designed to be simple, quick and very easy to use at a ow cost point for small scale use cases by small businesses or for single users_**

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20240116032921/https://i1.wp.com/davidveksler.com/files/2019/10/wordpress-architecture.png?ssl=1](https://web.archive.org/web/20240116032921/https://i1.wp.com/davidveksler.com/files/2019/10/wordpress-architecture.png?ssl=1)_

_For more information, [https://lightsail.aws.amazon.com/ls/docs/en\_us/articles/what-is-amazon-lightsail](https://lightsail.aws.amazon.com/ls/docs/en_us/articles/what-is-amazon-lightsail)_

#### _**Common use cases of cloud computing**,_

1.  Migration of Production services
2.  To avoid traffic bursting
3.  Backup and Disaster recovery
4.  Web hosting
5.  Big data analytics

### _Elastic load balancer(ELB):_

It helps to manage and control the flow of inbound requests destined to a group of targets by distributing these requests evenly across the targeted resource group

The targets defined with the ELB could be situated across different availability zones or within a single availability zone.

![](/blogs/introduction-to-aws-and-aws-compute-services/elastic-load-balancer-aws.webp)

_Credits: [http://www.w3ctrl.com/wp-content/uploads/2017/01/elastic-load-balancer-aws.jpg](http://www.w3ctrl.com/wp-content/uploads/2017/01/elastic-load-balancer-aws.jpg)_

**The ELB is highly available as this is a managed service provided by AWS.**

_**Different Types of Load balancers are,**_

1.  **Application Load Balancer:**
    1.  Flexible feature set for your web applications running the HTTP or HTTPS protocols.
    2.  Advanced routing , Transport Layer Security(TLS) termination and visibility features targeted at application architectures.
2.  **Network Load Balancer:**
    1.  Ultra-high performance while maintaining very low lateness.
    2.  Operates at the connection level, routing traffic to targets within your VPC.
    3.  Handles millions of requests per second.
3.  **Classic Load balancer:**
    1.  Used for applications that were built in the existing EC2 classic environment.
    2.  Operates at both the connection and request level.
    3.  Supports the TCP, Secure Sockets layer(SSL)/Transport Layer Security(TLS), HTTP and HTTPS protocols.

_[Image no longer available]_

_Credits: [https://cloudnweb.dev/static/956b44f154e73ccb6650f6968862ed53/efe17/02.png](https://cloudnweb.dev/static/956b44f154e73ccb6650f6968862ed53/efe17/02.png)_

**_Various Components present in ELB:_**

1.  Listeners: you must configure at least one listener for a ELB.
2.  Target Groups: resources that you want your ELB to route requests to.
3.  Rules: how an incoming request gets routed to which target group.
4.  Internet Facing ELB: accessible from internet.
5.  Internal ELB: only has internal IP address, only requests from within your VPC.

![](/blogs/introduction-to-aws-and-aws-compute-services/image-ce0eefa5.webp)

_Credits: [https://tutorialsdojo.com/wp-content/uploads/2018/12/AWS-Training-AWS-Elastic-Load-Balancing-2.jpg](/blogs/introduction-to-aws-and-aws-compute-services/image-ce0eefa5.webp)_

### Server Certificates:

To allow your ALB to receive encrypted traffic over HTTPS it will need a server certificate and an associated security policy.

ACM allows you to create and provision SSL/TLS server certificate to be used within your AWS environment across different services.

![](/blogs/introduction-to-aws-and-aws-compute-services/acm-intro.webp)

_Credits: [https://docs.aws.amazon.com/acm/latest/userguide/images/acm\_intro.png](/blogs/introduction-to-aws-and-aws-compute-services/acm-intro.webp)_

for more information on ACM, [https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)

### Amazon EC2 auto scaling?

It is a mechanism that automatically allows you to increase or decrease your EC2 resources to meet the demand based off of custom defined metrics and thresholds.

_Components of EC2 Auto Scaling:_

1.  Create a Launch Configuration or Launch Template:
    1.  Which AMI to use
    2.  Which instance type to use.If and when Public IP addresses should be used
2.  Create an Auto Scaling Group:
    1.  Desired capacity and other limitations of the group using scaling policies/
    2.  Where the group should scale resources, such as which availability zone.

**_Integration of ELB and EC2,_**

1.  ELB allows you to dynamically manage load across your resources based on target groups and rules.
2.  EC2 autoscaling allows you to elastically scale those target groups based upon the demand put upon your infrastructure.

## _Security and Compliance_

In the cloud, you don’t have to manage physical servers or storage devices. Instead, you use software-based security tools to monitor and protect the flow of information into and of out of your cloud resources.

**The AWS Cloud enables a shared responsibility model.**

1.  **AWS manages security of the cloud, you are responsible for security in the cloud.**
2.  **You retain control of the security you choose to implement to protect your own content, platform, applications, systems, and networks no differently than you would in an on-site data center.**

_[Image no longer available]_

_Credits: [https://www.cloudtechnologyexperts.com/wp-content/uploads/2017/07/shared-model.png](https://www.cloudtechnologyexperts.com/wp-content/uploads/2017/07/shared-model.png)_

**Benefits of AWS Security**

1.  The AWS infrastructure puts strong safeguards in place to help protect your privacy. All data is stored in highly secure AWS data centers.
2.  Cut costs by using AWS data centers. Maintain the highest standard of security without having to manage your own facility
3.  Security scales with your AWS Cloud usage. No matter the size of your business, the AWS infrastructure is designed to keep your data safe.

AWS Cloud Compliance enables you to understand the robust controls in place at AWS to maintain security and data protection in the cloud. As systems are built on top of AWS Cloud infrastructure, compliance responsibilities will be shared.

_[Image no longer available]_

_Credits: [https://phoenixnap.com/blog/wp-content/uploads/2019/06/security-vs-compliance-1-e1560797221187.jpg](https://phoenixnap.com/blog/wp-content/uploads/2019/06/security-vs-compliance-1-e1560797221187.jpg)_

_For more information, [https://awseducate.instructure.com/courses/197/pages/aws-cloud-computing-fundamentals?module\_item\_id=9215](https://awseducate.instructure.com/courses/197/pages/aws-cloud-computing-fundamentals?module_item_id=9215)_

I will be spending next couple of weeks focusing on AWS storage and databases. Let me know where i could improve at.
