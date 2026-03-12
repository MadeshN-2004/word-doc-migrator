const axios = require("axios");

const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";
const ARTICLE_ID = "2ae6cff8-4fcf-4ebb-83a9-bfc3ca12df5b";

async function checkArticle() {
    try {
        // Try to get the specific article
        const response = await axios.get(`https://apihub.document360.io/v2/Articles/${ARTICLE_ID}`, {
            headers: {
                "api_token": API_TOKEN
            }
        });
        
        console.log("✅ Article found!");
        console.log("Full response data:");
        console.log(JSON.stringify(response.data, null, 2));
        
    } catch (error) {
        console.error("❌ Article not found:", error.response?.data || error.message);
    }
}

checkArticle();