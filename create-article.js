const axios = require("axios");
const readline = require("readline");

const API_URL = "https://apihub.document360.io/v2/Articles";
const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const USER_ID = "9bc90a13-4c7a-45e6-b51d-839bc3a5a209";
const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function createCustomArticle() {
    try {
        console.log("=== Document360 Article Creator ===\n");
        
        const title = await askQuestion("Enter article title: ");
        const content = await askQuestion("Enter article content (HTML allowed): ");
        
        console.log("\nCreating article...");
        
        const payload = {
            title: title,
            content: content,
            user_id: USER_ID,
            project_version_id: PROJECT_VERSION_ID
        };
        
        const response = await axios.post(API_URL, payload, {
            headers: {
                "Content-Type": "application/json",
                "api_token": API_TOKEN
            },
            timeout: 30000
        });
        
        console.log("\n✅ Article created successfully!");
        console.log("📝 Title:", title);
        console.log("🆔 Article ID:", response.data.data.id);
        console.log("📊 Status:", response.data.data.status === 0 ? "Draft" : "Published");
        console.log("🔗 Slug:", response.data.data.slug);
        
        console.log("\n🎯 Check your Document360 portal to see the new article!");
        
    } catch (error) {
        console.error("\n❌ Error creating article:", error.message);
        if (error.response) {
            console.error("Response:", JSON.stringify(error.response.data, null, 2));
        }
    } finally {
        rl.close();
    }
}

createCustomArticle();