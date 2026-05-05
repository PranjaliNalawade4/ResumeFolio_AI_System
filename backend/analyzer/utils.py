import pdfplumber
import docx
import re
from fuzzywuzzy import fuzz
from .skills_data import skill_map


# ---------- TEXT EXTRACTION ---------- #
def extract_text_from_pdf(file):
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""
    return text.lower()


def extract_text_from_docx(file):
    doc = docx.Document(file)
    text = ""
    for para in doc.paragraphs:
        text += para.text + "\n"
    return text.lower()


# ---------- EXPERIENCE DETECTION ---------- #
def detect_experience_level(text):
    fresher_keywords = ["student", "intern", "internship", "graduate"]
    experienced_keywords = ["years of experience", "developer", "engineer", "worked at"]

    for word in experienced_keywords:
        if word in text:
            return "Experienced"

    for word in fresher_keywords:
        if word in text:
            return "Fresher"

    return "Fresher"


# ---------- SKILL EXTRACTION (IMPROVED) ---------- #
def extract_skills(text):
    found_skills = []
    text_tokens = re.findall(r'\w+', text.lower())

    for role, skills in skill_map.items():
        for skill in skills:
            for token in text_tokens:
                if fuzz.ratio(skill.lower(), token) > 85:
                    if skill not in found_skills:
                        found_skills.append(skill)

    return list(set(found_skills))


# ---------- SKILL CATEGORIZATION ---------- #
def categorize_skills(found_skills):
    categories = {
        "frontend": [],
        "backend": [],
        "database": [],
        "tools": [],
        "other": []
    }

    for skill in found_skills:
        if skill in ["html", "css", "javascript", "react", "vue", "angular", "tailwind", "bootstrap"]:
            categories["frontend"].append(skill)

        elif skill in ["python", "java", "node", "django", "flask", "spring", "express"]:
            categories["backend"].append(skill)

        elif skill in ["mysql", "postgresql", "mongodb", "sql"]:
            categories["database"].append(skill)

        elif skill in ["git", "docker", "aws", "kubernetes"]:
            categories["tools"].append(skill)

        else:
            categories["other"].append(skill)

    return {k: v for k, v in categories.items() if v}


# ---------- ROLE MATCHING ---------- #
def role_matching(found_skills, role):
    role_skills = skill_map.get(role.lower(), [])
    matched = [s for s in role_skills if s in found_skills]
    missing = [s for s in role_skills if s not in found_skills]

    match_percent = int((len(matched) / len(role_skills)) * 100) if role_skills else 0

    return match_percent, matched, missing


# ---------- RESUME QUALITY CHECK ---------- #
def resume_quality(text):
    score = 0
    feedback = []

    if len(text) > 300:
        score += 20
    else:
        feedback.append("Resume content is too short")

    if "project" in text:
        score += 20
    else:
        feedback.append("Add projects")

    if "experience" in text:
        score += 20

    if "achievement" in text or "%" in text:
        score += 20

    if "certification" in text:
        score += 20
    else:
        feedback.append("Add certifications")

    return score, feedback


# ---------- ATS SCORE (BALANCED) ---------- #
def calculate_ats_score(match_percent, quality_score, experience_level):
    score = 0

    score += int(match_percent * 0.5)      # 50%
    score += int(quality_score * 0.4)      # 40%

    if experience_level == "Experienced":
        score += 10
    else:
        score += 5

    return min(score, 100)


# ---------- SMART SUGGESTIONS ---------- #
def generate_suggestions(missing_skills, experience_level, quality_feedback):
    suggestions = []

    if missing_skills:
        suggestions.append("Add important skills: " + ", ".join(missing_skills[:5]))

    suggestions.extend(quality_feedback)

    if experience_level == "Fresher":
        suggestions.append("Focus on projects and practical skills")
        suggestions.append("Add internships or certifications")

    else:
        suggestions.append("Highlight achievements with numbers (e.g., improved performance by 20%)")

    if not suggestions:
        suggestions.append("Your resume looks strong ✅")

    return list(set(suggestions))


# ---------- MAIN ANALYZER ---------- #
def analyze_resume(text, role):
    text = text.lower()

    # 1. Experience
    experience_level = detect_experience_level(text)

    # 2. Skills
    found_skills = extract_skills(text)

    # 3. Role Matching
    match_percent, matched, missing = role_matching(found_skills, role)

    # 4. Skill Categories
    skill_categories = categorize_skills(found_skills)

    # 5. Resume Quality
    quality_score, quality_feedback = resume_quality(text)

    # 6. ATS Score
    ats_score = calculate_ats_score(match_percent, quality_score, experience_level)

    # 7. Suggestions
    suggestions = generate_suggestions(missing, experience_level, quality_feedback)

    # ✅ CLEAN OUTPUT
    return {
        "role": role,
        "experience_level": experience_level,
        "ats_score": ats_score,
        "match_percent": match_percent,
        "skill_breakdown": skill_categories,
        "missing_skills": missing[:10] if missing else [],
        "suggestions": suggestions
    }