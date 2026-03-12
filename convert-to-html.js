const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');

async function convertWordToHtml(docxPath) {
  try {
    console.log(`Converting: ${docxPath}`);
    
    // Convert Word document to HTML
    const result = await mammoth.convertToHtml({ path: docxPath });
    const htmlContent = result.value;
    
    // Generate output filename
    const fileName = path.basename(docxPath, '.docx');
    const outputPath = `${fileName}.html`;
    
    // Save HTML file
    fs.writeFileSync(outputPath, htmlContent);
    console.log(`✓ HTML saved to: ${outputPath}`);
    
    return outputPath;
  } catch (error) {
    console.error(`✗ Error converting ${docxPath}:`, error.message);
    throw error;
  }
}

// Run conversion
const docxFile = process.argv[2] || 'docx_migration_test_file.docx';

if (!fs.existsSync(docxFile)) {
  console.error(`Error: File not found: ${docxFile}`);
  process.exit(1);
}

convertWordToHtml(docxFile);
