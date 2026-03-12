const mammoth = require('mammoth');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function uploadArticle(title, htmlContent) {
  const payload = {
    category_id: process.env.CATEGORY_ID,
    project_version_id: process.env.PROJECT_VERSION_ID,
    title: title,
    content: htmlContent,
    status: 1
  };
  
  const response = await axios.post(
    'https://api.document360.io/v1/articles',
    payload,
    {
      headers: {
        'api_token': process.env.API_TOKEN,
        'Content-Type': 'application/json'
      }
    }
  );
  
  return response.data;
}

async function processDocument(docxPath) {
  const fileName = path.basename(docxPath, '.docx');
  console.log(`\nProcessing: ${fileName}`);
  
  const result = await mammoth.convertToHtml({ path: docxPath });
  const htmlContent = result.value;
  
  fs.writeFileSync(`output_${fileName}.html`, htmlContent);
  console.log(`  ✓ HTML generated`);
  
  const articleData = await uploadArticle(fileName, htmlContent);
  console.log(`  ✓ Uploaded to Document360`);
  
  return { fileName, success: true, articleId: articleData.id };
}

async function batchMigrate(folderPath) {
  if (!fs.existsSync(folderPath)) {
    console.error(`Error: Folder not found: ${folderPath}`);
    console.log('Usage: npm run batch [folder_path]');
    process.exit(1);
  }
  
  if (!process.env.API_TOKEN || !process.env.CATEGORY_ID || !process.env.PROJECT_VERSION_ID) {
    console.error('Error: Missing required environment variables in .env file');
    console.log('Required: API_TOKEN, CATEGORY_ID, PROJECT_VERSION_ID');
    process.exit(1);
  }
  
  const files = fs.readdirSync(folderPath)
    .filter(file => file.endsWith('.docx'));
  
  console.log(`Found ${files.length} Word documents\n`);
  
  const results = [];
  
  for (const file of files) {
    try {
      const result = await processDocument(path.join(folderPath, file));
      results.push(result);
    } catch (error) {
      console.error(`  ✗ Failed: ${error.response?.data?.message || error.message}`);
      results.push({ fileName: file, success: false, error: error.message });
    }
  }
  
  console.log('\n--- Summary ---');
  console.log(`Total: ${results.length}`);
  console.log(`Success: ${results.filter(r => r.success).length}`);
  console.log(`Failed: ${results.filter(r => !r.success).length}`);
  
  return results;
}

const folderPath = process.argv[2] || '.';
batchMigrate(folderPath);
