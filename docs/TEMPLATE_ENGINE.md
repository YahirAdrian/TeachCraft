# Template Engine 

This document describes the Template Engine, the system responsible for transforming PowerPoint-based worksheet templates into customizable educational materials.

The Template Engine enables contributors to create reusable worksheet templates using predefined placeholders that can later be populated with AI-generated or manually provided content.

## Overview

Key responsibilities:

- Parsing uploaded PPTX templates
- Detecting placeholders
- Validating template structure
- Mapping generated content to placeholders
- Producing completed worksheets
- Preparing files for export

## Design Philosophy

The Template Engine is built around the following principles:

### Separation of Content and Design

- Template creators focus on worksheet layout and visual design.
- Teachers focus on educational content.
- The system combines both during worksheet generation.

### Reusability

- A single template should support unlimited content variations.
- Template variations can either be offered by the template creator or saved by the user who generated it.

### Predictability

- Templates should behave consistently regardless of generated content.

### Extensibility

- New placeholder types and content blocks should be added without redesigning the system.

## Template Lifecycle

### Contributors

1. Contributor Creates PPTX
2. Upload Template
3. Template Validation
4. Placeholder Extraction
4. Metadata Storage
5. Template Published

### Teachers

1. Teacher Selects Template
2. Content Generated
3. Placeholder Injection
4. Worksheet Generated
5. PDF Export

## Content Injection Process

During worksheet generation:

1. Teacher selects a template.
2. Teacher provides lesson requirements.
3. AI generates educational content.
4. Content is mapped to placeholders.
5. Placeholders are replaced.
6. Final PPTX is generated.