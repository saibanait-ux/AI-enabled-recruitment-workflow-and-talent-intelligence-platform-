
import os
import csv
import json
import random
import re
from pathlib import Path
from datetime import datetime, timedelta
from collections import Counter, defaultdict

import matplotlib.pyplot as plt

# ==========================================================
# AI-ENABLED RECRUITMENT WORKFLOW & TALENT INTELLIGENCE
# Standalone portfolio demonstration
# ==========================================================

random.seed(42)

PROJECT_NAME = "AI-Enabled Recruitment Workflow & Talent Intelligence Platform"

BASE_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = BASE_DIR / "Recruitment_Platform_Output"
IMAGE_DIR = OUTPUT_DIR / "images"

OUTPUT_DIR.mkdir(exist_ok=True)
IMAGE_DIR.mkdir(exist_ok=True)

# ----------------------------------------------------------
# 1. SAMPLE RECRUITMENT DATA
# ----------------------------------------------------------

companies = [
    "TechNova Solutions",
    "CloudBridge Technologies",
    "DataSphere Analytics",
    "NextGen Digital",
    "Innovate Systems",
    "FutureStack Labs"
]

roles = {
    "Python Developer": [
        "python", "sql", "django", "fastapi", "git", "rest api"
    ],
    "Data Analyst": [
        "python", "sql", "excel", "power bi", "pandas", "statistics"
    ],
    "AI Engineer": [
        "python", "machine learning", "tensorflow",
        "pandas", "sql", "deep learning"
    ],
    "Frontend Developer": [
        "javascript", "react", "html", "css", "typescript", "git"
    ],
    "Backend Developer": [
        "python", "node.js", "sql", "docker", "rest api", "git"
    ],
    "Cloud Engineer": [
        "aws", "docker", "kubernetes", "linux", "python", "git"
    ]
}

stages = [
    "Saved",
    "Applied",
    "Screening",
    "Assessment",
    "Interview",
    "Offer",
    "Rejected"
]

stage_weights = [8, 22, 18, 15, 17, 8, 12]

sources = [
    "LinkedIn",
    "Company Website",
    "Referral",
    "Job Portal",
    "Other"
]

first_names = [
    "Aarav", "Riya", "Arjun", "Priya", "Rahul",
    "Ananya", "Karan", "Sneha", "Aditya", "Neha",
    "Ishaan", "Meera", "Dev", "Kavya", "Rohan"
]

last_names = [
    "Sharma", "Patel", "Verma", "Gupta", "Singh",
    "Mehta", "Joshi", "Reddy", "Kumar", "Desai"
]

# ----------------------------------------------------------
# 2. GENERATE SIMULATED APPLICATION RECORDS
# ----------------------------------------------------------

applications = []

today = datetime.now().date()

for i in range(1, 61):

    role = random.choice(list(roles.keys()))
    required_skills = roles[role]

    # Simulated resume skills
    resume_skills = random.sample(
        required_skills,
        random.randint(2, len(required_skills))
    )

    # Rule-based skill matching
    matched_skills = [
        skill for skill in required_skills
        if skill in resume_skills
    ]

    match_score = round(
        len(matched_skills) / len(required_skills) * 100,
        2
    )

    applied_date = today - timedelta(
        days=random.randint(0, 83)
    )

    stage = random.choices(
        stages,
        weights=stage_weights,
        k=1
    )[0]

    company = random.choice(companies)

    candidate = (
        random.choice(first_names)
        + " "
        + random.choice(last_names)
    )

    job_description = (
        f"We are looking for a {role}. "
        f"Required skills: {', '.join(required_skills)}. "
        "Candidates should demonstrate problem-solving "
        "and communication skills."
    )

    applications.append({
        "Application_ID": f"APP-{i:03d}",
        "Candidate": candidate,
        "Company": company,
        "Role": role,
        "Stage": stage,
        "Source": random.choice(sources),
        "Applied_Date": applied_date.isoformat(),
        "Required_Skills": ", ".join(required_skills),
        "Resume_Skills": ", ".join(resume_skills),
        "Matched_Skills": ", ".join(matched_skills),
        "Match_Score": match_score,
        "Job_Description": job_description
    })

# ----------------------------------------------------------
# 3. NLP-STYLE KEYWORD EXTRACTION
# ----------------------------------------------------------

skill_pattern = [
    "python", "sql", "django", "fastapi",
    "javascript", "react", "html", "css",
    "typescript", "node.js", "docker",
    "kubernetes", "aws", "linux", "git",
    "rest api", "excel", "power bi",
    "pandas", "statistics", "machine learning",
    "tensorflow", "deep learning"
]

def extract_skills(text):

    text = text.lower()
    found = []

    for skill in skill_pattern:

        pattern = r"(?<!\w)" + re.escape(skill) + r"(?!\w)"

        if re.search(pattern, text):
            found.append(skill)

    return sorted(set(found))


skill_counter = Counter()

for app in applications:

    extracted = extract_skills(
        app["Job_Description"]
    )

    for skill in extracted:
        skill_counter[skill] += 1

# ----------------------------------------------------------
# 4. RECRUITMENT ANALYTICS
# ----------------------------------------------------------

total_applications = len(applications)

stage_counts = Counter(
    app["Stage"] for app in applications
)

response_stages = [
    "Screening",
    "Assessment",
    "Interview",
    "Offer",
    "Rejected"
]

responded = sum(
    stage_counts[stage] for stage in response_stages
)

offers = stage_counts["Offer"]

response_rate = (
    responded / total_applications * 100
    if total_applications else 0
)

offer_rate = (
    offers / total_applications * 100
    if total_applications else 0
)

average_match = sum(
    app["Match_Score"] for app in applications
) / total_applications

high_match = sum(
    1 for app in applications
    if app["Match_Score"] >= 70
)

# Weekly application counts
weekly_counts = defaultdict(int)

for app in applications:

    date_value = datetime.strptime(
        app["Applied_Date"],
        "%Y-%m-%d"
    ).date()

    week_start = (
        date_value
        - timedelta(days=date_value.weekday())
    )

    weekly_counts[week_start.isoformat()] += 1

sorted_weeks = sorted(weekly_counts.items())

# ----------------------------------------------------------
# 5. SAVE APPLICATION DATA TO CSV
# ----------------------------------------------------------

csv_path = OUTPUT_DIR / "applications.csv"

with open(
    csv_path,
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.DictWriter(
        file,
        fieldnames=applications[0].keys()
    )

    writer.writeheader()
    writer.writerows(applications)

# ----------------------------------------------------------
# 6. SAVE SKILL ANALYSIS TO CSV
# ----------------------------------------------------------

skill_csv = OUTPUT_DIR / "skill_analysis.csv"

with open(
    skill_csv,
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.writer(file)

    writer.writerow(["Skill", "Job_Description_Count"])

    for skill, count in skill_counter.most_common():
        writer.writerow([skill, count])

# ----------------------------------------------------------
# 7. SAVE ANALYTICS SUMMARY TO JSON
# ----------------------------------------------------------

summary = {
    "project": PROJECT_NAME,
    "generated_at": datetime.now().isoformat(
        timespec="seconds"
    ),
    "total_applications": total_applications,
    "responded_applications": responded,
    "offers": offers,
    "response_rate_percent": round(response_rate, 2),
    "offer_rate_percent": round(offer_rate, 2),
    "average_skill_match_percent": round(average_match, 2),
    "high_match_applications": high_match,
    "stage_distribution": dict(stage_counts),
    "top_skills": dict(skill_counter.most_common(10))
}

json_path = OUTPUT_DIR / "analytics_summary.json"

with open(
    json_path,
    "w",
    encoding="utf-8"
) as file:

    json.dump(summary, file, indent=4)

# ----------------------------------------------------------
# 8. SAVE TEXT REPORT
# ----------------------------------------------------------

report_path = OUTPUT_DIR / "recruitment_report.txt"

with open(
    report_path,
    "w",
    encoding="utf-8"
) as file:

    file.write("=" * 60 + "\n")
    file.write("RECRUITMENT INTELLIGENCE REPORT\n")
    file.write("=" * 60 + "\n\n")

    file.write(f"Project: {PROJECT_NAME}\n")
    file.write(
        f"Generated: {datetime.now().strftime('%d-%m-%Y %H:%M')}\n\n"
    )

    file.write("KEY PERFORMANCE INDICATORS\n")
    file.write("-" * 40 + "\n")

    file.write(
        f"Total Applications: {total_applications}\n"
    )

    file.write(
        f"Responded Applications: {responded}\n"
    )

    file.write(
        f"Offers: {offers}\n"
    )

    file.write(
        f"Response Rate: {response_rate:.2f}%\n"
    )

    file.write(
        f"Offer Rate: {offer_rate:.2f}%\n"
    )

    file.write(
        f"Average Skill Match: {average_match:.2f}%\n"
    )

    file.write(
        f"High Match Applications (70%+): {high_match}\n\n"
    )

    file.write("APPLICATION STAGE DISTRIBUTION\n")
    file.write("-" * 40 + "\n")

    for stage in stages:
        file.write(
            f"{stage}: {stage_counts[stage]}\n"
        )

    file.write("\nTOP IDENTIFIED SKILLS\n")
    file.write("-" * 40 + "\n")

    for skill, count in skill_counter.most_common(10):
        file.write(f"{skill}: {count}\n")

    file.write("\nPROJECT INSIGHTS\n")
    file.write("-" * 40 + "\n")

    if response_rate >= 50:
        file.write(
            "More than half of applications have progressed "
            "beyond the initial application stage.\n"
        )
    else:
        file.write(
            "Many applications remain in early stages. "
            "Follow-up activity may need attention.\n"
        )

    if high_match > 0:
        file.write(
            f"{high_match} applications have a simulated "
            "skill match score of at least 70%.\n"
        )

    file.write(
        "\nNote: This report uses synthetic sample data "
        "and simulated skill matching.\n"
    )

# ----------------------------------------------------------
# 9. CREATE STAGE DISTRIBUTION CHART
# ----------------------------------------------------------

plt.figure(figsize=(10, 6))

plt.bar(
    list(stage_counts.keys()),
    list(stage_counts.values())
)

plt.title("Recruitment Application Stage Distribution")
plt.xlabel("Recruitment Stage")
plt.ylabel("Number of Applications")
plt.xticks(rotation=25)
plt.grid(axis="y", alpha=0.25)
plt.tight_layout()

plt.savefig(
    IMAGE_DIR / "stage_distribution.png",
    dpi=180
)

plt.close()

# ----------------------------------------------------------
# 10. CREATE TOP SKILLS CHART
# ----------------------------------------------------------

top_skills = skill_counter.most_common(10)

skill_names = [item[0] for item in top_skills]
skill_values = [item[1] for item in top_skills]

plt.figure(figsize=(10, 6))

plt.barh(skill_names[::-1], skill_values[::-1])

plt.title("Top Skills Identified from Job Descriptions")
plt.xlabel("Number of Job Descriptions")
plt.ylabel("Technical Skills")
plt.grid(axis="x", alpha=0.25)
plt.tight_layout()

plt.savefig(
    IMAGE_DIR / "top_skills.png",
    dpi=180
)

plt.close()

# ----------------------------------------------------------
# 11. CREATE WEEKLY APPLICATION TREND
# ----------------------------------------------------------

week_labels = [
    item[0] for item in sorted_weeks
]

week_values = [
    item[1] for item in sorted_weeks
]

plt.figure(figsize=(11, 6))

plt.plot(
    week_labels,
    week_values,
    marker="o",
    linewidth=2
)

plt.title("Weekly Recruitment Application Trend")
plt.xlabel("Week Starting")
plt.ylabel("Applications")
plt.xticks(rotation=45)
plt.grid(alpha=0.3)
plt.tight_layout()

plt.savefig(
    IMAGE_DIR / "weekly_applications.png",
    dpi=180
)

plt.close()

# ----------------------------------------------------------
# 12. CREATE SKILL MATCH SCORE CHART
# ----------------------------------------------------------

match_scores = [
    app["Match_Score"] for app in applications
]

plt.figure(figsize=(10, 6))

plt.hist(
    match_scores,
    bins=10,
    edgecolor="black"
)

plt.title("Simulated Resume-to-Job Skill Match Scores")
plt.xlabel("Match Score (%)")
plt.ylabel("Number of Applications")
plt.grid(axis="y", alpha=0.25)
plt.tight_layout()

plt.savefig(
    IMAGE_DIR / "skill_match_scores.png",
    dpi=180
)

plt.close()

# ----------------------------------------------------------
# 13. CREATE PROFESSIONAL DASHBOARD
# ----------------------------------------------------------

fig = plt.figure(figsize=(15, 10))

fig.suptitle(
    "AI-ENABLED RECRUITMENT & TALENT INTELLIGENCE",
    fontsize=17,
    fontweight="bold",
    y=0.98
)

# KPI cards
fig.text(
    0.08, 0.88,
    f"APPLICATIONS\n{total_applications}",
    fontsize=15,
    fontweight="bold",
    bbox=dict(
        boxstyle="round,pad=0.8",
        facecolor="#DCEBFF",
        edgecolor="#2673C9"
    )
)

fig.text(
    0.31, 0.88,
    f"RESPONSE RATE\n{response_rate:.1f}%",
    fontsize=15,
    fontweight="bold",
    bbox=dict(
        boxstyle="round,pad=0.8",
        facecolor="#DFF7E8",
        edgecolor="#27965B"
    )
)

fig.text(
    0.55, 0.88,
    f"OFFER RATE\n{offer_rate:.1f}%",
    fontsize=15,
    fontweight="bold",
    bbox=dict(
        boxstyle="round,pad=0.8",
        facecolor="#F0E5FF",
        edgecolor="#8555C7"
    )
)

fig.text(
    0.77, 0.88,
    f"AVG. SKILL MATCH\n{average_match:.1f}%",
    fontsize=15,
    fontweight="bold",
    bbox=dict(
        boxstyle="round,pad=0.8",
        facecolor="#FFF0D9",
        edgecolor="#D18B27"
    )
)

# Chart 1: Stage distribution
ax1 = fig.add_subplot(2, 2, 1)

ax1.bar(
    list(stage_counts.keys()),
    list(stage_counts.values())
)

ax1.set_title("Application Stage Distribution")
ax1.set_ylabel("Applications")
ax1.tick_params(axis="x", rotation=25)
ax1.grid(axis="y", alpha=0.2)

# Chart 2: Top skills
ax2 = fig.add_subplot(2, 2, 2)

ax2.barh(
    skill_names[::-1],
    skill_values[::-1]
)

ax2.set_title("Most Requested Technical Skills")
ax2.set_xlabel("Job Description Count")
ax2.grid(axis="x", alpha=0.2)

# Chart 3: Weekly trend
ax3 = fig.add_subplot(2, 2, 3)

ax3.plot(
    week_labels,
    week_values,
    marker="o",
    linewidth=2
)

ax3.set_title("Weekly Application Trend")
ax3.set_ylabel("Applications")
ax3.tick_params(axis="x", rotation=45)
ax3.grid(alpha=0.2)

# Chart 4: Match score
ax4 = fig.add_subplot(2, 2, 4)

ax4.hist(
    match_scores,
    bins=10,
    edgecolor="black"
)

ax4.set_title("Resume Skill Match Score")
ax4.set_xlabel("Match Score (%)")
ax4.set_ylabel("Applications")
ax4.grid(axis="y", alpha=0.2)

plt.tight_layout(rect=[0, 0, 1, 0.82])

dashboard_path = IMAGE_DIR / "recruitment_dashboard.png"

plt.savefig(
    dashboard_path,
    dpi=200,
    bbox_inches="tight"
)

plt.close()

# ----------------------------------------------------------
# 14. DISPLAY FINAL TERMINAL OUTPUT
# ----------------------------------------------------------

print("\n" + "=" * 60)
print("AI-ENABLED RECRUITMENT WORKFLOW & TALENT INTELLIGENCE")
print("=" * 60)

print("\nPROJECT EXECUTION SUCCESSFUL!")

print("\nRECRUITMENT PERFORMANCE")
print("-" * 40)

print(f"Total Applications       : {total_applications}")
print(f"Responded Applications   : {responded}")
print(f"Total Offers             : {offers}")
print(f"Response Rate            : {response_rate:.2f}%")
print(f"Offer Rate               : {offer_rate:.2f}%")
print(f"Average Skill Match      : {average_match:.2f}%")
print(f"High Match Applications  : {high_match}")

print("\nAPPLICATION STAGES")
print("-" * 40)

for stage in stages:
    print(f"{stage:15s}: {stage_counts[stage]}")

print("\nTOP IDENTIFIED SKILLS")
print("-" * 40)

for skill, count in skill_counter.most_common(10):
    print(f"{skill:20s}: {count}")

print("\nGENERATED FILES")
print("-" * 40)

print("applications.csv")
print("skill_analysis.csv")
print("analytics_summary.json")
print("recruitment_report.txt")

print("\nGENERATED CHARTS")
print("-" * 40)

print("images/stage_distribution.png")
print("images/top_skills.png")
print("images/weekly_applications.png")
print("images/skill_match_scores.png")
print("images/recruitment_dashboard.png")

print("\nOUTPUT DIRECTORY:")
print(OUTPUT_DIR)

print("\n" + "=" * 60)
print("ALL OUTPUT FILES GENERATED SUCCESSFULLY!")
print("=" * 60)
  
