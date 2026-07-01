# Feature Specification: TeachCraft Core Platform

**Feature Branch**: `[001-teachcraft-platform]`

**Created**: 2026-06-30

**Status**: Draft

**Input**: User description: "Read the documentation files at docs/ and create the specifications of the project to be used with speckit. Remove FR-12 admin review workflow. PDF will only be transformed from PPTX using backend libraries."

## Clarifications

### Session 2026-06-30

- **Q1**: After a contributor submits a template, what is the publication behavior? → **A**: Templates are immediately public once technical validation passes.
- **Q2**: Can one registered user act as both a teacher and a contributor? → **A**: Remove the contributor role; teachers can upload templates, and the system supports teachers and administrators only.
- **Q3**: For each worksheet generation, what should the system persist? → **A**: Only the generated content mapping and metadata; files are regenerated on demand.
- **Q4**: What should the hobby/pro plan quotas limit? → **A**: No plan-based quotas will be defined in this phase; usage limits, if any, will be applied uniformly.
- **Q5**: What are template versions? → **A**: Pre-filled example worksheets created by the uploader for a template.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Teacher Generates a Customized Worksheet (Priority: P1)

An English teacher needs a print-ready worksheet aligned to a specific lesson. The teacher selects a template from the library, provides course and lesson context, optionally adds instructions, and receives a customized worksheet that can be downloaded as a PDF or saved for later.

**Why this priority**: This is the core value proposition of the platform. Without worksheet generation, the product does not solve the teacher's primary problem of saving preparation time.

**Independent Test**: Can be fully tested by registering as a teacher, selecting a template, entering course context, generating content, and downloading a PDF.

**Acceptance Scenarios**:

1. **Given** a teacher has selected a template and provided valid course and lesson context, **When** the teacher requests worksheet generation, **Then** the system produces a customized worksheet with content injected into the template placeholders.
2. **Given** a worksheet has been successfully generated, **When** the teacher chooses to download it, **Then** the system provides a print-ready PDF file.
3. **Given** a teacher has generated a worksheet, **When** the teacher saves it, **Then** the generated content and metadata are stored in the teacher's saved workspace and can be used to regenerate the worksheet files later.

---

### User Story 2 - Teacher Finds and Reuses a Template (Priority: P2)

An English teacher wants to discover relevant worksheet templates without browsing endlessly. The teacher searches and filters the template library by category, topic, proficiency level, or keyword, previews templates and their pre-filled example versions, and bookmarks favorites for quick access.

**Why this priority**: Discovery is essential for repeat usage and engagement. It supports the generation workflow and helps teachers build a personal collection of useful materials.

**Independent Test**: Can be fully tested by browsing the template library, applying filters, viewing template details, and bookmarking a template.

**Acceptance Scenarios**:

1. **Given** a teacher is viewing the template library, **When** the teacher applies filters or enters a search term, **Then** the results update to show only matching templates.
2. **Given** a teacher is viewing a template detail page, **When** the teacher selects the bookmark option, **Then** the template is added to the teacher's bookmarked list.
3. **Given** a teacher has bookmarked templates, **When** the teacher visits the bookmarks section, **Then** all bookmarked templates are listed.

---

### User Story 3 - Teacher Publishes a Worksheet Template (Priority: P3)

A teacher wants to share a reusable worksheet design with the community. The teacher uploads a template file, provides metadata such as title, description, category, and tags, and publishes it so other teachers can discover and customize it.

**Why this priority**: Shared templates expand the template library and create network effects. This story is independently valuable because a published template can be used by other teachers even if no generation features exist yet.

**Independent Test**: Can be fully tested by registering as a teacher, uploading a template file with placeholders, entering metadata, and verifying the template appears in the library.

**Acceptance Scenarios**:

1. **Given** a teacher uploads a valid template file with recognized placeholder markers, **When** the system validates the file, **Then** the placeholders are extracted and stored with the template metadata.
2. **Given** a teacher has completed the required metadata and the template passes technical validation, **When** the teacher submits the template, **Then** the template is immediately published and discoverable in the library.
3. **Given** a template is published, **When** another teacher views it, **Then** the teacher sees the template metadata, preview, and placeholder information.

---

### Edge Cases

- When an AI-generated content is missing a required placeholder value, the system will show an alert of incomplete content
- Template files with no placeholders or malformed markers are considered invalid and the system rejects it. 
- If a teacher doesn't have a course context defined,the template metadata is used to generate the worksheet.
- When AI content generation fails, an alert is displayed to the user saying that there was an error.
- What happens when a teacher uploads a file that is not a supported template format?
- All uploaded files should have the supported template format, otherwise, they are not allowed. 

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow users to register and log in using email and password or an OAuth provider.
- **FR-002**: The system MUST support password reset for email-registered users.
- **FR-003**: The system MUST distinguish user roles (teacher, administrator) and enforce role-appropriate permissions.
- **FR-004**: The system MUST allow teachers to create, read, update, and delete course profiles containing education level, proficiency level, student age range, and student count.
- **FR-005**: The system MUST provide a searchable and filterable template library.
- **FR-006**: The system MUST allow teachers to preview template details, including metadata, placeholders, and available pre-filled example versions.
- **FR-007**: The system MUST allow teachers to bookmark templates for quick access.
- **FR-009**: The system MUST allow teachers to upload template files in the supported PPTX format.
- **FR-010**: The system MUST extract `{{PLACEHOLDER_NAME}}` placeholder markers from uploaded templates and validate their presence.
- **FR-011**: The system MUST allow teachers to add and edit template metadata, including title, description, category, and tags.
- **FR-013**: The system MUST generate educational content tailored to the selected template placeholders, course context, and teacher-provided instructions.
- **FR-014**: The system MUST validate generated content for completeness, length, and appropriateness before creating a worksheet.
- **FR-015**: The system MUST inject validated generated content into template placeholders to produce a completed worksheet.
- **FR-016**: The system MUST convert generated worksheets into print-ready PDF documents for download.
- **FR-017**: The system MUST save the generated content mapping and metadata of worksheets to a teacher's workspace for future access and regeneration.
- **FR-018**: The system MUST enforce usage quotas for AI worksheet generations and PDF downloads, tracked separately.

### Key Entities *(include if feature involves data)*

- **User**: A registered person who may act as a teacher or administrator. Teachers can create courses, generate worksheets, and upload templates. Key attributes include identity, role, and educational preferences.
- **Course**: A teaching context defined by a teacher, including proficiency level, education level, student age range, and student count. A user may have many courses.
- **Template**: A reusable worksheet design uploaded by a teacher, including metadata, placeholders, and file assets. Templates may have categories and tags.
- **Template Version**: A pre-filled example worksheet created by the uploader for a template, allowing teachers to start from existing content instead of generating from scratch.
- **Worksheet Generation**: A record of customized content produced for a specific template and course, including the generated placeholder values and metadata. Final files are regenerated on demand from this record.
- **Bookmark**: Community engagement records that link users to templates.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Teachers can generate a customized worksheet from template selection to PDF download in under one minute of active interaction time.
- **SC-002**: The template library supports search and filtering with result pages loading in under one second for typical queries.
- **SC-003**: At least 90% of generated worksheets pass content validation on the first attempt without requiring regeneration.
- **SC-004**: Teachers can upload a template and publish it with metadata in under five minutes.
- **SC-005**: The platform supports thousands of concurrent users without degraded response times for browse and search operations.
- **SC-006**: All user data is encrypted in transit, and no sensitive credentials are exposed in user-facing interfaces or logs.

## Assumptions

- Users have stable internet connectivity and modern web browsers.
- Templates are created outside the platform using presentation software and uploaded in the supported file format.
- AI content generation services are available and configured by the platform operator.
- The platform converts completed worksheets into PDF documents for download using libraries that support the uploaded template format.
- Administrative moderation of templates is handled outside the core generation workflow and is not part of this feature's scope.
- Mobile responsiveness is desirable but the primary target device is a desktop or laptop browser.
