const axios = require("axios");

const API_URL = "https://apihub.document360.io/v2/Articles";
const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";

async function createDistinctiveArticle() {
    console.log("Creating distinctive test article...");
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    const payload = {
        title: `🚀 MIGRATION-TEST-SUCCESS-${timestamp}`,
        content: `<h1>Migration Test Success!</h1>
                 <p>This article was created on ${new Date().toLocaleString()} to verify the migration tool works.</p>
                 <p><strong>Article ID will be displayed in console.</strong></p>
                 <p>If you can see this article in your Document360 portal, the migration is working correctly!</p>`,
        user_id: USER_ID,
        project_version_id: PROJECT_VERSION_ID
    };
    
    try {
        const response = await axios.post(API_URL, payload, {
            headers: {
                "Content-Type": "application/json",
                "api_token": API_TOKEN
            },
            timeout: 30000
        });
        
        console.log("✅ Distinctive article created successfully!");
        console.log("🎯 LOOK FOR THIS TITLE IN YOUR PORTAL:");
        console.log(`   "${payload.title}"`);
        console.log("");
        console.log("Article Details:");
        console.log("- ID:", response.data.data.id);
        console.log("- Status:", response.data.data.status === 0 ? "Draft" : "Published");
        console.log("- Created:", new Date().toLocaleString());
        
        console.log("\n🔍 Search for this title in your Document360 portal!");
        
    } catch (error) {
        console.error("❌ Error creating article:", error.message);
        if (error.response) {
            console.error("Response:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

createDistinctiveArticle();