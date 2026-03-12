const mammoth = require("mammoth");
const axios = require("axios");
const fs = require("fs");
require('dotenv').config();

// Configuration
const API_URL = "https://apihub.document360.io/v2/Articles";
const API_TOKEN = process.env.DOCUMENT360_API_TOKEN || "YOUR_API_TOKEN_HERE";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";
const DOCX_FILE = "docx_migration_test_file (1).docx";

// Clean and simplify HTML content
function cleanHtml(html) {
    // Remove base64 images (they're too large)
    let cleaned = html.replace(/<img[^>]*src="data:image[^"]*"[^>]*>/gi, '<p>[Image removed for upload]</p>');
    
    // Limit content length if too large
    if (cleaned.length > 50000) {
        cleaned = cleaned.substring(0, 50000) + "\n<p><em>Content truncated for upload...</em></p>";
    }
    
    return cleaned;
}

async function convertAndUpload() {
    console.log("Reading Word document...");
    
    const result = await mammoth.convertToHtml({ path: DOCX_FILE });
    let htmlContent = result.value;
    
    console.log("Original HTML length:", htmlContent.length);
    
    // Clean the HTML
    htmlContent = cleanHtml(htmlContent);
    console.log("Cleaned HTML length:", htmlContent.length);
    
    // Save cleaned HTML
    fs.writeFileSync("output-cleaned.html", htmlContent, "utf-8");
    console.log("Cleaned HTML file created");
    
    console.log("\nUploading article to Document360...");
    
    const payload = {
        title: "Word Document Migration - Cleaned",
        content: htmlContent,
        user_id: USER_ID,
        project_version_id: PROJECT_VERSION_ID
    };
    
    try {
        const response = await axios.post(API_URL, payload, {
            headers: {
                "Content-Type": "application/json",
                "api_token": API_TOKEN
            },
            timeout: 60000  // 60 second timeout
        });
        
        console.log("✅ Article created successfully!");
        console.log("Article ID:", response.data.data.id);
        console.log("Title:", response.data.data.title);
        console.log("Status:", response.data.data.status === 0 ? "Draft" : "Published");
        
    } catch (error) {
        console.error("❌ Error uploading article:", error.message);
        if (error.response) {
            console.error("Response:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

convertAndUpload();