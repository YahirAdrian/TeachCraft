# AI Customization

This document describes how artificial intelligence is used to generate and customize educational content within the platform.

The AI Customization system transforms teacher requirements into structured educational materials that can be inserted into worksheet templates through the Template Engine.

## Overview

The AI customization system allows teachers to customize the content for a template worksheet based on their course educational content.

The teacher who generates the content provide their **course and lesson information**, with additional **prompt instructions** to allow AI generate tailored specific content aligned to learning objectives.

## Worksheet Generation Workflow

1. Teacher selects a worksheet template
2. Template metadata is loaded
3. Teacher chooses a template version to use, or...
4. Modifies the template content using AI.
5. To modify the content, course lesson information is loaded automatically, or edited manually.
6. Additional customization prompts are inputed by the teacher.
7. AI generates structured educational content.
8. Generated content is validated.
9. Content is mapped to template placeholders.
10. Template Engine produces the final worksheet.

## Data Input For Worksheet Generation

### Course Information

The course information is previously defined by the teacher in ther profile or course workspace.

When choosing a worksheet template, course information is loaded to customize the content. The teacher cand edit this content manually if needed.

#### Course Information example:**

```json
{
    "course": {
    "id": "course_001",
    "name": "English 1",
    "description": "Introductory English course for secondary school students.",
    "language": "English",
    "cefr_level": "A1",
    "student_age_range": {
      "min": 12,
      "max": 14
    },
    "student_count": 28,
    "education_level": "Middle School",
}

```

### Additional prompt instructions

Teachers can add additional prompt instructions to generate specific content aligned to learning goals.

```text
    Use animals topic with present simple with short sentences. 
```

### Template-Aware Generation

The AI system generates content based on the selected template's **placeholders**.

**Example template:**

```php
{{WORKSHEET_TITLE}}
{{READING_TEXT}}
{{QUESTION_1}}
{{QUESTION_2}}
{{QUESTION_3}}
``` 

The AI generates content for each required placeholder.

**Example output:**

```json
{
  "WORKSHEET_TITLE": "Amazing Animals",
  "READING_TEXT": "...",
  "QUESTION_1": "...",
  "QUESTION_2": "...",
  "QUESTION_3": "..."
}
```

## Customized Worksheet Output

This output is passed directly to the Template Engine.

## Content Validation

Generated content is validated before worksheet creation.

**Validation checks may include:**

- Missing placeholders
- Empty responses
- Excessive length
- Inappropriate content
- Unsupported formatting

Invalid outputs may trigger regeneration.

## Safety and Content Guidelines

**Generated content should:**

- Be age appropriate.
- Avoid harmful or discriminatory content.
- Avoid political persuasion.
- Avoid explicit content.
- Promote respectful communication.