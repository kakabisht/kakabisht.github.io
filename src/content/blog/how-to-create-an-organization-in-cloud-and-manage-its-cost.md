---
title: "How to create an Organization in cloud and manage its cost"
description: "This blog focuses on creating Organizations in AWS Cloud and Managing cost within your organization. I will be covering the fundamentals of AWS Organizations, AWS Billing Dashboard, AWS Cost Explorer and AWS budgets."
date: "2021-04-04T07:12:36.000Z"
categories: ["AWS"]
tags: ["AWS Billing dashboard","AWS Budgets","AWS Cost Explorer","AWS Cost Management","AWS Organizations"]
image: "/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/aws-organization.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2021/04/04/how-to-create-an-organization-in-cloud-and-manage-its-cost/"
---

This blog focuses on creating Organizations in AWS Cloud and Managing cost within your organization. I will be covering the fundamentals of AWS Organizations, AWS Billing Dashboard, AWS Cost Explorer and AWS budgets.

## _**AWS Organizations:**_

As you begin to expand with multiple accounts, it will become increasingly more difficult to manage them as separate entities. The more accounts you have, the more distributed your environment becomes and the associated security risks and exposures increase and multiply.

AWS Organizations provide a means of centrally managing and categorizing multiple AWS accounts that you own, bringing them together into a single organization, which helps to maintain your AWS environment from a security, compliance, and account management perspective.

**_AWS Organizations uses the following components to help you manage your accounts:_**

1.  An Organization is an element that serves to form a hierarchical structure of multiple AWS accounts=
2.  The Root object is simply a container that resides at the top of your Organization. All of your AWS accounts and Organizational units will then sit underneath this Root. **Within any Organization, there will only be one single Root object.**
3.  Organizational Units (OUs) provide a means of categorizing your AWS Accounts. This allows you to create a hierarchical structure.
4.  Accounts, they are your AWS accounts that you use and create to be able to configure and provision AWS resources.
5.  Service control policies(SCPs) allow you to control what services and features are accessible from within an AWS account.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20210213160726/https://docs.aws.amazon.com/organizations/latest/userguide/images/BasicOrganization.png](https://web.archive.org/web/20210213160726/https://docs.aws.amazon.com/organizations/latest/userguide/images/BasicOrganization.png)_

**_Q.What benefits can this bring to your AWS environment?_**

The ability to centrally manage multiple Accounts from a single AWS account, known as the master account. You can start by inviting your existing accounts to an Organization and then create new accounts directly from the Master Account. Along with the following benefits,

1.  Greater control of your AWS environment.
2.  Consolidated Billing.
3.  Categorization and grouping of accounts.

**_Q.How to set it up?_**

Setting up an organization is a very simple process that starts from a master AWS account. It’s best practice to use this AWS account solely as a master account, and not to use it to provide any other resources such as EC2 instances. This allows you to restrict access to the master account at a greater level.

Once you have selected your AWS account to be used as a master account, you can create an organization. From here, you have two choices when creating an organization type:

1.  Enable all features or enable only consolidated billing. If you want to set up service control policies, then you need to select enable all features.
2.  The second option allows you to control payments and manage costs centrally from that master account across all associated AWS accounts within the organization.

Q.**_How are SCPs different from both identity-based and resource-based policies?_**

The SCP would serve to prevent that service from being used within the AWS account and so have the overriding precedence and determine the maximum level of permissions allowed.

Characteristics of Service Control Policies.

1.  SCPs do not affect resource-based policies.
2.  SCPs affect all users and roles, in addition to the root user.

The following elements are not affected by SCPs:

1.  Any actions performed by the master account, SCPs do not affect service-linked roles, and managing Amazon CloudFront keys.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20240202151655/https://image.slidesharecdn.com/aws-organizations-ny-6b5a7e05-e240-4a98-aee9-8b7b564fdd3e-338184367-180612165328/95/introduction-to-aws-organizations-4-638.jpg?cb=1528822425](https://web.archive.org/web/20240202151655/https://image.slidesharecdn.com/aws-organizations-ny-6b5a7e05-e240-4a98-aee9-8b7b564fdd3e-338184367-180612165328/95/introduction-to-aws-organizations-4-638.jpg?cb=1528822425)_

**_For more information about Organizations in AWS Cloud,_**

1.  [https://aws.amazon.com/organizations/](https://aws.amazon.com/organizations/)
2.  [https://docs.aws.amazon.com/organizations/latest/userguide/orgs\_introduction.html](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html)
3.  [https://docs.aws.amazon.com/organizations/latest/userguide/orgs\_getting-started\_concepts.html](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html)

## Cost and Management:

AWS offers multiple cost management services that can help you migrate to AWS, check recent costs, analyze your long-term spending trends, monitor or limit your spending, or simplify your billing process. There are also several customer support plans to assist you, depending on your level of need. The different plans offer

1.  Access to online resources,
2.  Minor technical assistance,
3.  Assistance maintaining your business’s production environments,
4.  Troubleshooting business-critical production environments.

![](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-5260b9e8.webp)

_Credits: [https://image.slidesharecdn.com/communitydayadvancedcostoptimizationv1-181010175350/95/advanced-cost-management-strategies-in-aws-63-638.jpg?cb=1539194098](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-5260b9e8.webp)_

**_1.Total Cost of Ownership (TCO) Calculator:_**

The TCO Calculator is a free service to help compare on-premise and AWS costs. With the TCO Calculator, you can quickly compare the costs of on-premise hardware to running your production environments on the AWS Cloud.

The TCO Calculator creates a report after you complete a very short questionnaire. Once you have provided this information, the TCO Calculator creates a report with the following: an overall estimate of savings by using AWS, a comparison of your potential on-premise and AWS systems, and detailed cost comparison between the two systems.

**_2.Billing Dashboard_**:

The Billing Dashboard provides graphs that show the overall cost and usage for the previous month, as well as the current month to date. There are separate graphs,

1.  Spend Summary Graph. It shows the costs for the previous month, the current month to date, and estimates your total spent for the current month-end.
2.  The other graphs are month-to-date service by spend and month-to-date spend by service.

_[Image no longer available]_

_Credits: [https://web.archive.org/web/20190714190449/https://blog.newrelic.com/wp-content/uploads/AWS-Overview-Dashboard-1.png](https://web.archive.org/web/20190714190449/https://blog.newrelic.com/wp-content/uploads/AWS-Overview-Dashboard-1.png)_

**_3.AWS Cost Explorer:_**

Cost Explorer also provides spending and usage data but for a longer period of time and with a wider selection of graphs to review the data. Cost Explorer provides several different services,

1.  It graphs historic data for up to 12 months.
2.  It provides forecasts for up to three months in the future.
3.  It provides Reserved Instance Recommendations.

![](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-46d63b82.webp)

_Credits: [https://d1.awsstatic.com/awsinsights/hourly-mock-1280.8ab930be87181040e14cb182f494ec07cdfda90c.png](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-46d63b82.webp)_

**_4.AWS Budgets:_**

AWS Budgets allow you to set service limits and alert you if you exceed them. There are three types of budgets available.

1.  Cost budgets, which set a cost limit for a service.
2.  Usage budgets, which limit service usage.
3.  Reserved Instance Utilization Budgets, these budgets ensure your reserved instances are operating at their desired levels.

![](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-871b1c52.webp)

_Credits: [https://d1.awsstatic.com/AWSCostManagement/Budgets/aws-budgets-dashboard.78c5043d079d87a7d3cd7cb9939b81c6c17fbcd4.png](/blogs/how-to-create-an-organization-in-cloud-and-manage-its-cost/image-871b1c52.webp)_

**_For more information about Cost and Management in AWS Cloud,_**

1.  [https://aws.amazon.com/aws-cost-management/](https://aws.amazon.com/aws-cost-management/)
2.  [https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html)
3.  [https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html)

**_Let me know where i could improve?_**
