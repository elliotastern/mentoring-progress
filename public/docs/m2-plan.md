# Project Planning

# Overview

- What Does A Data-Related End-To-End Project Look Like?
- What Makes A Good Portfolio Project?
- Industry-Like Portfolio Project
- How to Gain Practical Experience With A Project
- Questions To Brainstorm For A Project
- Project Ideas
- Fundamentals Before Starting The End-To-End Project
- Setting Up Machine Learning Projects
- Tentative (Typical) Project Week-By-Week Plan
- BONUS: Additional Resources
- Next Action Steps

# What Does A Data-Related End-To-End Project Look Like?

- **End-to-end project Steps Overview** (based on 10 - 20 hours per week)
  - Data Collecting (~ 1-3 weeks)
  - Data Cleaning (~ 1-2 weeks)
  - Exploratory data analysis (EDA) ( ~ 1 week)
  - Model Building (~ 3 week)
  - Deploy the model (~ 2-3 weeks)
- **Advanced industry end-to-end projectsConcepts**
  - Database configurations
  - An application (No notebooks)
  - Containers - Isolated, reusable, shareable
  - User Interface (UI) / User Experience (UX)
  - Experiment Tracking
  - Model Packaging
  - Model Explainability
  - Test Drive Development (TDD)
  - Application or pipeline Orchestration
  - ML Pipeline Databases
  - Artifact Store
  - Model Registry
  - Feature Store
  - Metadata
  - MLOps Aspects
  - **DataOps** - Automation and storage of all data-related activities (Collecting, cleaning, ETL, Data engineering, etc)
  - **ModelOps** - An automated method of going from experiment to production
  - **Continuous Training** (CT) - Models in experiments that are accepted should be automatically passed and trained seamlessly to pass to production automatically
  - **Continuous Monitoring** (CM) - When the model is in production
  - **DevOps** - These are practices and tools to produce fast high-quality software
  - Logging - Errors, traceback. Successes, requests, etc
  - **Continuous Integration** (CI) - validates and tests code automatically
  - **Continuous Deployment** (CD) - Deploys if passes all checks automatically
  - Collect the data sources by an API
  - Dashboards - Visualizing data and inference
  - Cloud Platforms

# What Makes A Good Portfolio Project

- One that tells a good story
  - Beginning, middle and end
  - Had a problem, solved a problem now we all live happily ever after
- One with Problems
  - Real problems
  - Problems in the news (ie covid, facemask)
  - An annoying problem you experience daily
  - Making decisions
  - Overcoming obstacles
  - Showing an effort to go the extra mile
- A good project is when passion intersects with profit
- One killer project saves time in the interview by only explaining the context once
- Visualizations
  - For my data analysts if it stops at exploratory => make interactive visualizations

Examples Portfolio: (You will learn and see more in module 3)
- Veronica | [Portfolio](https://veronicaventure.wixsite.com/portfolio/data-projects) | [GitHub](https://github.com/vlventure) | Data Analyst @ Brooklyn Nets (NBA Team) - Landed a $95k+ role in less than a month with **no experience**
- Rahul   | [Portfolio](https://rahulvasan.wixsite.com/portfolio) | [GitHub](https://github.com/Rahul-Vasan)| MLE @ C3 AI - Landed a $150k+ MLE
- Elliot Stern (Mentor)  | [Portfolio](https://elliotastern.com/) | Sport Science Data Scientist Freelancer
- Jordan  | [Portfolio](https://jsamek.vercel.app/) | GitHub | Self-taught Data Scientist
- Salah  | [Portfolio](https://mydatalchemist.com/) | GitHub |

# Industry Portfolio Project

Let’s learn about how in this mentorship we are going to gain skills that we would normally learn in the industry, this section will help you stand out, show impact and fast-track promotions in your career.

- **MVP Style** - We will use an MVP style to replicate in the industry. MVP, an acronym for Minimum Viable Project that is popular in tech, represents a project developed with just enough features to be a working product, yet designed within the shortest time frame. We use the MVP strategy for this project which allows us to quickly add a valuable project to our resume, thereby bolstering our job search. After we create the initial version, dubbed MVP 1, we immediately embark on the second iteration, MVP 2, to refine and enhance the project further. Next, we continue iterating and enhancing our project with MVPs 3, 4, etc.

**NOTE:** This is a reminder that a data project is never done, you could always keep iterating on it to improve it. Thus, if you are waiting for the project to be “done” before your job search, let’s tackle this belief head-on and remind ourselves that data is a continuous learning journey!

- **Project Management Skill -** The more problems you have solved the more you’ll understand the flow of projects. As we progress through the project together we will incrementally give you more of the project management responsibility to teach you what it is like to be an owner of a product where we can learn those soft skills that are not taught in universities and bootcamps
- Git Best Practices

## Collaborative Workflow Example

Here's a step-by-step plan for a hypothetical data project, broken down into tasks for each role: Data Analyst, Data Engineer, Data Scientist, and Machine Learning Engineer. Each role contributes uniquely to the project, ensuring a comprehensive approach to data handling and analysis.

| Step | Data Analyst | Data Engineer | Data Scientist | Machine Learning Engineer |
| --- | --- | --- | --- | --- |
| 1. Define Project Scope | Identify key business questions and data needed for analysis | Consult on data sources and feasibility of data acquisition | Provide insights on potential predictive models and algorithms | Suggest possible machine learning solutions, outcomes and systems. |
| 2. Data Collection | - | Acquire and import data from various sources; set up data pipelines | - |  |
| 3. Data Cleaning and Preparation | Clean and preprocess data for initial analysis | Ensure data quality, format data for usability, and create data warehouses | Clean and preprocess data for modeling | Prepare datasets for training machine learning models |
| 4. Exploratory Data Analysis (EDA) | Conduct EDA to uncover trends, patterns, and anomalies | - | Assist with deeper statistical analysis and interpretation | - |
| 5. Feature Engineering | - | Develop and maintain the data architecture to support feature creation | Create and select relevant features for models | Identify and engineer features for machine learning algorithms |
| 6. Model Development | - | Develop predictive models based on statistical methods | Design and train machine learning models |  |
| 7. Model Evaluation and Refinement | - | Evaluate model performance, and refine models based on results | Test and refine machine learning algorithms for accuracy and efficiency |  |
| 8. Deployment | - | Assist in deploying the models into production; manage data flows | Collaborate in deployment; ensure model integrity in production | Deploy machine learning models; integrate with existing systems |
| 9. Reporting and Visualization | Create reports and dashboards to present findings to stakeholders | - | Translate model findings into actionable insights | Provide insights on machine learning model performance and outcomes |
| 10. Monitoring and Maintenance | Monitor dashboards and reports for new trends or issues | Monitor data pipelines and infrastructure for performance and reliability | Update and maintain models as needed based on new data | Continuously improve and update machine learning models |

Takeaways:
- Each role, company, and industry is going to look different in terms of the skills you need and use day-to-day
- In your mentorship projects, you might have to act as more than one or fill in so you can do your outlined tasks
- Mentor experience: As a data scientist it is often the most unclear as you could be expected to do the roles of all, I sure was regardless of my job title
- You will stand out more if you branch into multiple roles (assuming you are targeting one role) For example if you aim for a data analyst role and you add some data engineering pipelines and database configurations
- TIP: When you do start the project if you want it to be more like an industry project, attempt to partner up with other mentees to form the data roles

# How to Gain Practical Experience With A Project

### 1) Identify a project

Look for an easy task to start with and determine what you will need to start and the results you expect to achieve. Assume you are the client asking for this project, so, don’t pick something that is too easy, challenge your mind. Pick a more tangible data science project that will add credibility to your portfolio

**2) Decide on your technical spec**
A technical spec is a checklist that outlines the technical requirements for your project. It tells you what programming language, tools, and software you’ll use.
To decide on this:
- Check the skills that are in demand in the job market.( You can do this by checking job boards like Indeed and AngelList)
- Find at least 5 job postings that interest you.
- Make a list of the technical requirements each of those jobs is asking for.
- Rank these requirements from the most commonly mentioned to the least
- Pick the top 30% to 40% of these skills and make them your checklist for your project

**Note**: Don’t make your project about these skills only. Remember, the reason you are creating your project is to demonstrate your ability to get the work done, which is what impresses employers.
### 3) Get the data

The next step is to gather the data you will use for your project. You can research existing datasets like Kaggle or build your own using web-scraping tools. I recommend collecting your own data because it:
- Makes your project unique.
- Demonstrates your ability to fulfill the needs companies/employers are looking for.
These two make you stand out in the competitive job market.

**Note:** Do not change the problem to fit the available dataset, collect data that is ideal for your project.

If you use publicly available datasets, [here](https://docs.google.com/document/d/1qPo7o34JD0kANy2MuEHk9h1q_GuhFcdONJLxnT00Mf0/edit?usp=drive_link) is a helpful guide with screenshots on how to navigate Kaggle to get the best dataset. The guide also has notebooks from other data scientists for inspiration.

You can collect data in three different ways:
- You can use APIs (most common)
- You can scrap websites
- You can privately message people who have access to private datasets
Here are great [lists](https://github.com/public-apis/public-apis) of publicly available APIs you can check for inspiration.
You can also check this [list](https://github.com/sharpest-minds/hiring-tips/blob/master/projects.md) of SharpestMind’s past projects.
### 4) Preprocess the data

Now that you have your data, start preparing it to solve the problem. Take your time to clean and preprocess it. Identify every area of insufficiency; any incorrect or unclear labels, unbalanced audio clips, low-quality images, etc.
Now brainstorm ways in which you will remove what’s not needed, add what’s needed, and adjust what’s hanging.
For example, if you need to add new high-quality images, add new clear labels, or adjust audio clips, do that.
### 5) Set a clear goal

After you’re done preprocessing your data, set clear goals and objectives.
How will you use the data you have to solve the problem? How will you know that you are on the right track? What will inform your way forward? Remember, this is your project, and you are responsible for every stage of it, if you don’t involve your mentor or fellow mentees, you have to figure everything out yourself.
You need to avoid simple errors and false positives at all costs. In short, prioritize accuracy at all levels. Clear goals and objectives and constant monitoring will help you get the hang of this.

### 6) Review the literature

Let’s be honest, building projects, and especially doing it all on your own, is not easy. It is okay to look at how other data scientists have solved similar problems. You can search for other publications on arxiv.org, or paperswithcode.com.
If you can tweak an existing project model, go for it. If you must build one from scratch, then go for it. All in all, I recommend you try both ways and see which one works best. That way you will avoid reinventing the wheel.
### 7) Implement the solution

Once you have the right data, clear goals, and the best model for your project, you can now work on implementation. You only need to ensure that your implementation meets the end-user’s requirements. For example, if your project aims to develop a mobile app, verify that your model is small enough to fit all smartphones. If it needs to run in real-time, determine the requirement for that. Also, show the compromises you would have to make for the app to reach its full potential, and how those compromises would affect the quality of your model’s output.
You can work on building a proof of concept, as most times it is enough, you only need to have a clear direction to optimize performance.
This last step to production could require months of tuning in real life

### 8) Share your work

You have everything ready and your project is finally ready to solve the problem you were aiming for. Do not keep it to yourself. Use it as a gateway to land your dream job by showcasing it to other colleagues, potential collaborators, and future employers.

You can:
- Share your code on GitHub
- Share it on LinkedIn
- Write a blog post

Describe your thought process, the challenges you faced, how you overcame them, and the entire process of building the project from start to finish. Do this in a way that sells your services to potential employers. Remember, your portfolio adds to your experience.

Each project adds to your experience and puts your machine learning knowledge to use. The more projects you work on, the more experience you gain, and the stronger your portfolio gets.
### TIP: Don't let the perfect be the enemy of the good

Perfectionism can hinder you from recognizing the great progress you have made on your project. You don’t have to get everything right, especially for your first projects. You only need to get good enough and keep improving as you create more projects.
To get good enough, recognize the “must-haves” and the “nice-to-haves.”
Ensure you start your project with the “must-haves” so that if you’re out of time, you can make compromises on the “nice-to-haves.” the other reason I recommend you start with the most important aspects is so that you can leave some time for mock interviews at the end of the mentorship.
So, as a general rule in data science, start with building a data pipeline for your project first. With a data pipeline, you can develop the first end-to-end version of your project and fine-tune each component later. This saves you from having to learn how to use a tool from scratch when time is running out.
Real industry projects are time-constrained so if you follow this tip, employers will see that you know how to prioritize the aspects with the highest value in your projects, this increases your chances of getting picked.

# Questions to brainstorm a project for what could be included in an end-to-end project?

The worksheet at the end of this module ([here](https://docs.google.com/document/d/1r6UhULDdti65n_IpBQbUJ3mVtwrUVKctJQEMSHvB3EA/edit?usp=sharing)) will have the following questions plus more to brainstorm a project for this mentorship.
- Do you want to do it solo or with other mentees (if applicable)?
- What are your interests/hobbies/passions?
- Are there any of your interests that you could use to solve a problem (doesn’t have to be a new breakthrough idea)? It is better to pick an idea that interests you to stay motivated and driven by it.
- What is the problem we are trying to solve?
- Is the problem descriptive, diagnostic, predictive or prescriptive analytics?
  - **Descriptive** - describes what happened in the past
  - **Diagnostic** - Describes why something happened in the past
  - **Predictive** - Predicts what is most likely to happen in the future
  - **Prescriptive** - Suggests actions you can take to affect the predicted outcomes
- Does the project include machine learning? If yes, then what subtopic of machine learning are you interested in? (ie Computer Vision (CV), Natural Language Process (NLP), Classification, Regression, Time Series, etc)
- What type of data collecting needs to be done for the problem? It is recommended to have an original dataset by either collecting/scraping yourself or combining multiple datasets.
- Are you doing supervised learning or unsupervised learning? If supervised, is the data labelled? If not, then how do you plan on labelling it?
- What are the must-have technical skills for this project? If you are having trouble with this then go to a job board and find 5 job applications that you are interested in. Take those technical aspects and try to incorporate 30% - 40% of them.
- Does the project include dashboards? What dashboard software will you use? (ie Power BI, Tableau, Kibana, etc)
- Will the project be hosted in the cloud? If yes, what cloud platform (ie Azure, Amazon Web Services, Google Cloud Platform, etc)?

# Project ideas

### Data Analytics Projects:

  - Customer segmentation analysis for a marketing campaign
  - Sentiment analysis of customer reviews for a product or service
  - Churn analysis for a subscription-based service
  - Fraud detection analysis for financial transactions
  - Website traffic analysis with user behaviour modelling
  - Social media analysis for brand reputation management
  - Customer Lifetime Value Analysis for a Business
  - Supply chain optimization for a manufacturing company
  - Healthcare data analysis for nurse staffing optimization to prevent patient falls

NOTE: For those mentees that are going towards the data analyst projects remember any data science project can be tailored to a data analyst project, simply by asking good questions and stopping before you use ML
  - Examples:
  - BONUS:[12 Data Analytics Project Ideas and Datasets](https://www.interviewquery.com/p/data-analytics-project-ideas-and-datasets)
  - BONUS: [Sample Data Analytics Projects Page INSEAD](https://inseaddataanalytics.github.io/INSEADAnalytics/ProjectsMenu.html)
### Data Scientist Project

- **Clustering**
  - Anomaly detection
  - Social network analysis
  - Image segmentation
  - Predictor of target audiences for ad campaigns - using Facebook’s/Meta’s or Google’s data on users

- **Computer Vision**
  - Predicting drowsiness while driving
  - Predicting sign language in a video
  - Foul detection in the NBA
  - Object detection
  - Image Classifications
  - Image Generation
  - Image Captioning
  - Action Recognition
  - Object Tracking

- **NLP**
  - Sentiment analysis
  - Email Spam detector
  - A chatbot to detect if someone has depression
  - Detecting Lies in social media
  - Text Summarization
  - Test Classification

- **General ideas**
  - Ad click prediction
  - Emotion prediction in video, audio or text
  - Recommendations Systems
  - Time-Series
  - Survival Analysis
  - Music Generation

### Data Engineering Projects

- [GitHub - damklis/DataEngineeringProject: Example end-to-end data engineering project.](https://github.com/damklis/DataEngineeringProject)
- [An end-to-end GoodReads Data Pipeline for Building Data Lake, Data Warehouse and Analytics Platform.](https://github.com/san089/goodreads_etl_pipeline)

### Project Idea Links:

**(MUST READ)** [Rocket Science - Real case studies per industry](https://rocketscience.one/use-cases/) - will give you ideas for industry projects, for each sector. On the left-hand side of the link, you can filter via sector.

BONUS: [Top 47 Machine Learning Projects for 2022 [Source Code Included] - DataFlair](https://data-flair.training/blogs/machine-learning-project-ideas/) -  will help you brainstorm project ideas, We want to aim for intermediate or advanced projects but remember to choose based on your time and your skill levels.

BONUS: [Made With ML](https://madewithml.com/) -  might help you look for particular parts of the end-to-end ML project

BONUS: [Dragon BThis linundle - Tensor Projects](https://tensorprojects.com/dragonbundle/) (500+ project ideas)

BONUS: [Omdena](https://omdena.com/) - Is a site to join or start projects and work with up to 50 other people on a team on a real project in the industry

Examples:
- BONUS: [End-to-end example](https://www.ahmedbesbes.com/blog/end-to-end-machine-learning)
- BONUS: [End-to-end project](https://explosion.ai/blog/healthsea) - healthse (Don’t use this as a goal but just a very good project)
- BONUS: [Examples](https://github.com/sharpest-minds/hiring-tips/blob/master/projects.md)[of projects](https://github.com/sharpest-minds/hiring-tips/blob/master/projects.md)[of SharpestMInds mentee](https://github.com/sharpest-minds/hiring-tips/blob/master/projects.md)s

NOTE: DM your mentor to add ideas

# Fundamentals Before Starting The End-To-End Project:

- Learn to write in clean code
  - Guide on Python clean code with **examples**:[BONUS: Clean Python code](https://docs.google.com/document/d/1RdsgmdO0CFamrP9bn09Dp0JmrWVhezfYyGXI6NJ28qc/edit?usp=sharing)
  - Use clean code on the end-to-end project

- Document for how to fix problems when they arrive:
  - [BONUS: Unstuck Formula](https://docs.google.com/document/d/1dSrhY2aZtakoFRiqDKxYABGS3-0I65wROfvowHTC2uA/edit?usp=sharing)

# Setting up Machine Learning Projects

This section is mainly for Data Scientists & Machine Learning Engineers but for other positions, I would take a quick review of it as it will help you set your job as a Data Analyst or Data Engineer

Read this [Setting up Machine Learning Projects - Full Stack Deep Learning](https://www.slideshare.net/sergeykarayev/setting-up-machine-learning-projects-full-stack-deep-learning) link, it will help you understand the process in more detail of how to make an ML project successful with the proper preparation.

# Tentative (typical) project week-by-week plan

## Data Scientist:

**Week 1:**
- Read and understand a data-related end-to-end project
- Brainstorm project ideas
  - Choose domain/industry/sector (ie medical, finance, etc)
  - Choose what sub-category of ML (If applicable)
- **MILESTONE:** A chosen domain; A chosen sub-category of ML
**Week 2:**
- Have a project idea
- Have the “Must-have” list of technical skills for the project
- Have the “Nice to have” list of technical skills for the project
- **MILESTONE:** Have a project planned
**Week 3:**
- Start Looking for dataset(s)
- **MILESTONE:** Have several datasets gathered
**Week 4:**
- Finalize  datasets
- **MILESTONE:** Chosen dataset(s)
**Week 5:**
- Start data cleaning
- Start data formatting
- **MILESTONE:** Clean and formatted dataset(s)
**Week 6:**
- Exploratory data analysis (EDA)
- Start preparing for data engineering
- **MILESTONE:** EDA complete
**Week 7:**
- Data prep
- Start preparing for data transformations
- **MILESTONE:** Data-engineered data,
**Week 8:**
- Data transformations
- Start preparing for feature selection
- **MILESTONE:** Data Transformed and ready for models
**Week 9:**
- Feature selection
- Start Preparing for comparing algorithms/models
- **MILESTONE:** Feature selection data
**Week 10:**
- Comparing (experimentation) algorithms/.models
- Start Preparing hyper-tuning parameters
- **MILESTONE:** Compared multiple models
**Week 11:**
- Hyper-parameter tuning
- Start Preparing an evaluation of the models
- **MILESTONE:** Have a tuned model
**Week 12 - 16**:
- Deploy model
- Make the project look good
- Add any additional advanced features
- Touch-up comments, readme, documentation, visualizations and inference
- **MILESTONE:** Have a project ready for employers that you are comfortable discussing and proud of!

## Data Analyst (BI/BA) - under construction

**Week 1:**
- Read and understand a data-related end-to-end project
- Brainstorm project ideas
  - Choose domain/industry/sector (ie medical, finance, etc)
- **MILESTONE:** A chosen domain
**Week 2:**
- Have a project idea
- Have the “Must-have” list of technical skills for the project
- Have the “Nice to have” list of technical skills for the project
- **MILESTONE:** Have a project planned
**Week 3:**
- Start Looking for dataset(s)
- **MILESTONE:** Have several datasets gathered
**Week 4:**
- Finalize  datasets
- **MILESTONE:** Chosen dataset(s)
**Week 5:**
- Start data cleaning
- Start data formatting
- **MILESTONE:** Clean and formatted dataset(s)
**Week 6:**
- Exploratory data analysis (EDA)
- **MILESTONE:** EDA complete
**Week 7:**
- Create a dashboard
- Automate pipeline and data collection (ETL)
- **MILESTONE:** Completely automated data pipeline

**Week 8 - 16**:
- Deploy dashboard
- Make the project look good
- Add any additional advanced features
- Touch-up comments, readme, documentation, visualizations and inference
- **MILESTONE:** Have a project ready for employers that you are comfortable discussing and proud of!
## Data Engineer - Under construction

## Machine Learning Engineer - Under Construction

# BONUS: Additional Resources

- [Awesome Open source MLOps Github](https://github.com/fuzzylabs/awesome-open-mlops)

# Next Action Steps

## Prerequisites

At this point before you start your industry-like project we should have the basic skills, have industry experience or have several non-industry-like projects under our belt. So please double-check you have the prerequisites before booking your project planning course

- Python Skills **- If >= 80 percentile on Datacamp’s Python Assessment (Not for Data Analysts)**
- **SQL Analyzing** - If >= 80 percentile on Datacamp’s SQL Data Analysis Assessment
- **SQL Management** - If >= 80 percentile on Datacamp’s SQL Data management assessment
- **Git Skills** - If >= 80% of the git functional checklist in [Roadmap To Data Science - Assessment Checklist](https://docs.google.com/document/d/1rNfVXTi0cAGKPh0KBKviXBBZxoJRgohlJodvQqz3vbw/edit?usp=sharing) (Module 1) If not, complete this [BONUS: Rapid Git Foundations](https://docs.google.com/document/d/1pmZJbl4Z_RI6m0qBHS2Q0iKpnxX9Ut1ooDPajgbXdxk/edit?usp=sharing)

**NOTE:** If Git is new to you, then you will get lots of practical experience with it in this mentorship. If you are doing a project by yourself then some of the concepts listed in module 1 won’t be practiced but Git is very important in the industry!

**NOTE: “Why is Git important?”** At some point or another, you will be working in a team and you will need to know how to efficiently develop alongside your peers.

**GOAL:** To learn one concept and use it in your project per week

- **Guided Projects** - If you have experience or think you have enough projects under your belt check this, if unsure ask your mentor.
  - 2 Excel Guided Projects (DA, DS)
  - 2 SQL Guided Projects (DA, DE, DS)
  - 2 BI Guided Projects (DA, DS)
  - 2 Python Guided Projects (DE, DS, MLE)
  - 2 ML Guided Projects (DS, MLE)
  - 2 Deploying Guided Projects (MLE)

**TIP: Review this doc for where to get guided projects (**[BONUS: Guided Projects](https://docs.google.com/document/d/1bqqS7DSkmS6hvhpmLf1G-CEAG8ELoFjgsoexFLb63zo/edit?usp=sharing)**)** 

## Next Steps

- **Create/Find Public Repo** - If you’re starting a project from scratch for this mentorship: In the public repo you created in module 1 homework. If you are using a project you have already started you are going to use that public repo.

**NOTE:** We are going to get comfortable with GitHub & Git, if you have little experience with Git, I would suggest taking the recommended Git course in [BONUS: Learning Paths](https://docs.google.com/document/d/1bol1mA3OLtGlHrRPHwZHYeSDEQEW6l8ZUNvhtT4WaGo/edit?usp=sharing)

Use GitHubcommits daily for the project (start with this when you get more comfortable with Git, commit per feature). Similar to your daily coding practice

- **Create a branch in the repo** - give it a meaningful name (ie “creating-project-structure”)
- **Create Cookie Cutter template for project structure** - Add this [Cookie Cutter Data Science Project](https://github.com/drivendata/cookiecutter-data-science) template to the branch. You can do this by downloading the structure and adding it to your branch (local or remote) or you could do this by forking it. View this lesson to do this here - Use the [Cookiecutter Data-Science Project Structure](https://github.com/drivendata/cookiecutter-data-science)
**BONUS:** Try it out with an **example project guide**:[BONUS: Cookiecutter Data-Science Project Structure](https://docs.google.com/document/d/1PGYcNkDchiy_piS0xwT7wsf1GORUsUR3Rkii8vbc_UE/edit?usp=sharing)
  - Link to our [Example Project Github](https://github.com/js3lliott/water-main-break-prediction-KW/tree/main) **example** using the Cookiecutter Data-Science Project Structure
- **Understand the cookie-cutter structure** - Your task is to play around and understand the structure
- **Organize existing repo** - Once you understand you will add your existing code (assuming you already have started your project) into the correct directories and for all future files you will know exactly where to put it in the structure. Warning: this is an introduction to modular programming, it can be quite confusing when you start to use project imports. Although it might be confusing, it will help you, your team, and employers understand your project more and practice how to work in an industry project.
- **Create a pull request** - to merge into main/master. If this is your first pull request on GitHub, try to figure it out by googling then message your mentor if you need additional help. **NOTE:** If your mentor has not set up your personal slack channel (called your name) with gitbot then DM them to let them know you have made a pull request for the project structure
- **Complete the Data-related project planning worksheet**

Congratulations! You have started your end-to-end industry-like project!
