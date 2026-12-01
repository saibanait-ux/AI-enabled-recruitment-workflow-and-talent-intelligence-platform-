AI-Enabled Recruitment Workflow & Talent Intelligence Platform

An intelligent recruitment workflow platform designed to streamline recruitment activities, manage candidate applications, analyze skills, automate reminders, and generate actionable recruitment insights.

Project Overview

The AI-Enabled Recruitment Workflow & Talent Intelligence Platform is a full-stack application that combines recruitment workflow management with NLP-based talent intelligence.

It helps users organize recruitment activities, track application progress, manage tasks and contacts, extract skills from job descriptions, and understand recruitment performance through analytics.

This project is developed as an industry-oriented portfolio project using simulated recruitment data and configurable services.

Key Features

- Recruitment Workflow Management: Track applications across different recruitment stages.
- Application Dashboard: View and manage applications using a Kanban-style board.
- AI-Assisted Skill Extraction: Identify technical skills and keywords from job descriptions using NLP.
- Resume Matching: Support resume-to-job-description comparison using keyword overlap.
- Task & Reminder Automation: Schedule follow-ups and interview reminders.
- Candidate & Contact Management: Organize recruitment-related contacts.
- Document Management: Upload and manage recruitment documents securely.
- Data Import: Import application records using CSV and JSON.
- Recruitment Analytics: Monitor application trends, stage conversion, response rates, and offer rates.
- Reports Dashboard: Visualize recruitment workflow performance.
- Progressive Web App: Provide a responsive, installable web experience.

Technology Stack

Component| Technologies
Frontend| Next.js, React, TypeScript, Tailwind CSS
Backend| NestJS, Node.js, TypeScript
Database| PostgreSQL, Prisma ORM
Authentication| JWT, bcrypt
AI / NLP| Python, FastAPI, Regex-based skill extraction
Background Jobs| Redis, BullMQ
Data Visualization| Recharts
File Storage| MinIO, S3-compatible storage
Testing| Jest, Supertest, Playwright
Deployment| Docker, Docker Compose

System Architecture

             USER
              |
              v
       NEXT.JS FRONTEND
              |
              v
        NESTJS REST API
              |
       +------+------+
       |      |      |
       v      v      v
   PostgreSQL Redis  NLP API
       |      |      |
       v      v      v
 Applications Reminders Skill
 Tasks        Queue   Extraction
 Contacts
 Documents
       |
       v
   ANALYTICS
       |
       v
  REPORTS DASHBOARD

Recruitment Workflow

1. Register and log in.
2. Add recruitment applications.
3. Track applications through different stages.
4. Manage tasks and follow-up reminders.
5. Extract skills from job descriptions.
6. Compare resume skills with job requirements.
7. Import recruitment records.
8. Analyze recruitment performance.
9. Generate reports and monitor progress.

AI & Talent Intelligence

The NLP service provides AI-assisted recruitment analysis through:

- Technical skill extraction from job descriptions.
- Identification of important job-related keywords.
- Resume and job-description skill comparison.
- Basic keyword-based matching insights.

Note: The current NLP approach uses rule-based extraction and keyword matching. It is not a trained machine-learning model or a production-grade ATS scoring engine.

Analytics & Reports

The analytics module is designed to track:

- Total applications.
- Applications per week.
- Recruitment stage conversion funnel.
- Average time to first response.
- Response rate.
- Offer rate.
- Application progress.

Project Structure

AI-Recruitment-Workflow-Talent-Intelligence/
│
├── apps/
│   ├── api/
│   ├── web/
│   └── nlp/
│
├── docs/
├── images/
├── infra/
├── docker-compose.yml
├── .gitignore
└── README.md


## Project Screenshots

### 1. Recruitment Dashboard
![Recruitment Dashboard](IMG_20261201_195528.jpg)

### 2. Application Workflow
![Application Workflow](IMG_20261201_195542.jpg)

### 3. Talent Intelligence
![Talent Intelligence](IMG_20261201_195556.jpg)

### 4. Recruitment Analytics
![Recruitment Analytics](IMG_20261201_195608.jpg)

### 5. Project Output
![Project Output](IMG_20261201_200527.jpg)


Installation & Execution

Prerequisites

- Node.js and npm
- Python 3.10+
- PostgreSQL
- Redis
- Docker and Docker Compose (for containerized execution)

Backend

cd apps/api
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev

Frontend

cd apps/web
npm install
npm run dev

NLP Service

cd apps/nlp
pip install -r requirements.txt
uvicorn app:app --reload --port 8000

Configure environment variables using the supplied ".env.example" files before running the services. Follow the project documentation for database, Redis, and storage configuration

Security Considerations

- Password hashing using bcrypt.
- JWT-based authentication.
- User-specific resource access checks.
- Input validation and file upload restrictions.
- Private document storage with temporary signed download URLs.
- Environment variables for sensitive configuration.
- No credentials or personal documents committed to the repository.

Project Status

Developed as an industry-oriented learning and portfolio project. Features should be considered implemented only after they have been integrated and tested in the running application.

Future Enhancements

- Advanced semantic resume matching.
- Machine-learning-based candidate ranking.
- Recruitment trend forecasting.
- Advanced talent intelligence dashboards.
- Email and calendar integrations.
- Role-based access control.

Learning Outcomes

- Full-stack application development.
- REST API design and integration.
- Database design and ORM usage.
- Authentication and authorization.
- NLP-based text processing.
- Background job automation.
- Data visualization and analytics.
- Testing and containerization.

Author

Developed as a practical portfolio project to explore full-stack development, recruitment workflow automation, NLP, and talent analytics.

---

If you find this project interesting, feel free to explore the repository and share your feedback.
