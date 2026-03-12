# Word Document to Document360 Migration Tool

## Overview
This application reads Microsoft Word documents (.docx), converts them to HTML, and uploads the content to Document360 via API.

## Author
Madesh N - Migration Intern Assessment - Kovai.co

## Setup

### Prerequisites
- Node.js 14+ 
- Document360 account with API access

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/word-document360-migration.git
cd word-document360-migration
```

2. Install dependencies:
```bash
npm install mammoth axios
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Add your Document360 API token to `.env`:
```
DOCUMENT360_API_TOKEN=your_api_token_here
```

### Configuration

Update the following variables in your script:
- `USER_ID`: Your Document360 user ID
- `PROJECT_VERSION_ID`: Your project version ID

## Usage

### Migrate Word Document
```bash
node migrate-cleaned.js
```

### Create Custom Article
```bash
node create-article.js
```

### Test API Connection
```bash
node test-token.js
```

## Features

- ✅ Word document parsing (.docx)
- ✅ HTML conversion with formatting
- ✅ Large content handling (removes base64 images)
- ✅ Document360 API integration
- ✅ Interactive article creation
- ✅ Error handling and validation

## Supported Elements
- Headings (H1-H6)
- Paragraphs with formatting
- Lists (bullet and numbered)
- Tables
- Hyperlinks
- Bold/Italic text

## Files

- `migrate-cleaned.js` - Main migration script
- `create-article.js` - Interactive article creator
- `test-token.js` - API token validator
- `docx_migration_test_file.docx` - Sample document

## Security

- API tokens are stored in environment variables
- Sensitive data excluded from version control
- `.env` file is gitignored

## Author
Madesh N - Migration Intern Assessment - Kovai.co
