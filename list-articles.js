const axios = require("axios");

const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";

async function listAllArticles() {
    try {
        console.log("Trying to get articles by project version...");
        
        const PROJECT_VERSION_ID = "8de99e99-94af-4315-9047-8fd5f90b2f8d";
        
        const response = await axios.get(`https://apihub.document360.io/v2/ProjectVersions/${PROJECT_VERSION_ID}/articles`, {
            headers: {
                "api_token": API_TOKEN
            }
        });
        
        console.log("Full API response:");
        console.log(JSON.stringify(response.data, null, 2));
        
        // Check if response has data
        if (response.data && response.data.data) {
            console.log(`\nFound ${response.data.data.length} articles in this project version:\n`);
            
            response.data.data.forEach((article, index) => {
                console.log(`${index + 1}. Title: "${article.title}"`);
                console.log(`   ID: ${article.id}`);
                console.log(`   Status: ${article.status === 0 ? 'Draft' : 'Published'}`);
                console.log('');
            });
        } else {
            console.log("No articles found or unexpected response format");
        }
        
    } catch (error) {
        console.error("Error listing articles:");
        console.error("Status:", error.response?.status);
        console.error("Data:", JSON.stringify(error.response?.data, null, 2));
        console.error("Message:", error.message);
    }
}

listAllArticles();