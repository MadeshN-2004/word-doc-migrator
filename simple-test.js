const axios = require("axios");

// Configuration
const API_URL = "https://apihub.document360.io/v2/Articles";
const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";

async function createSimpleArticle() {
    console.log("Creating simple test article...");
    
    const payload = {
        title: "Simple Test Article",
        content: "<h1>Test Article</h1><p>This is a simple test article to verify the API works.</p>",
        user_id: USER_ID,
        project_version_id: PROJECT_VERSION_ID
    };
    
    try {
        const response = await axios.post(API_URL, payload, {
            headers: {
                "Content-Type": "application/json",
                "api_token": API_TOKEN
            },
            timeout: 30000  // 30 second timeout
        });
        
        console.log("✅ Article created successfully!");
        console.log("Status Code:", response.status);
        console.log("Response:", JSON.stringify(response.data, null, 2));
        
    } catch (error) {
        console.error("❌ Error creating article:", error.message);
        if (error.response) {
            console.error("Response data:", JSON.stringify(error.response.data, null, 2));
            console.error("Response status:", error.response.status);
        }
        if (error.code) {
            console.error("Error code:", error.code);
        }
    }
}

createSimpleArticle();