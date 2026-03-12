const mammoth = require("mammoth");
const axios = require("axios");
const fs = require("fs");

// Configuration
const API_URL = "https://apihub.document360.io/v2/Articles/bulkcreate";
const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";
const DOCX_FILE = "docx_migration_test_file.docx";

// Convert DOCX to HTML
async function convertDocxToHtml() {
    console.log("Reading Word document...");
    
    const result = await mammoth.convertToHtml({ path: DOCX_FILE });
    const htmlContent = result.value;
    
    // Save HTML output
    fs.writeFileSync("output.html", htmlContent, "utf-8");
    console.log("HTML file created successfully");
    
    return htmlContent;
}

// Upload to Document360 API
async function uploadToDocument360(htmlContent) {
    console.log("\nUploading article to Document360...");
    
    const payload = [
        {
            title: "Migration Test Article",
            content: htmlContent,
            user_id: USER_ID,
            project_version_id: PROJECT_VERSION_ID
        }
    ];
    
    try {
        const response = await axios.post(API_URL, payload, {
            headers: {
                "Content-Type": "application/json",
                "api_token": API_TOKEN
            }
        });
        
        console.log("Status Code:", response.status);
        
        if (response.data.data[0].success) {
            console.log("\n✅ Article successfully created!");
            console.log("Article ID:", response.data.data[0].article_id);
            console.log("Message:", response.data.data[0].details);
        } else {
            console.log("\n❌ Article creation failed");
            console.log(response.data);
        }
        
    } catch (error) {
        console.error("Error uploading article:", error.message);
        if (error.response) {
            console.error("Response:", error.response.data);
        }
    }
}

// Main function
async function main() {
    try {
        const htmlContent = await convertDocxToHtml();
        await uploadToDocument360(htmlContent);
    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Run the migration
main();
