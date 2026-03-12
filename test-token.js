const axios = require("axios");

const API_TOKEN = "TvrDSpEEHxJVgfim9Gbqpw9ZZ5Vz2XwCFnPFqQ2DMFBl/A+ZI4PAfRO9qOGyG14nflFJ5n/8HuMsM2wiNzlBmT0QTuT1ktlNh0ueEqCKaRaSwygmVAbl3u5oKyyt3IYcKTLXz8XbxfYcXyG36rCFvA==";

async function testToken() {
    console.log("Testing with Bearer token...");
    try {
        const response = await axios.get("https://apihub.document360.io/v2/teams", {
            headers: {
                "Authorization": `Bearer ${API_TOKEN}`
            }
        });
        console.log("✅ Bearer token works!");
        console.log("Status:", response.status);
        return;
    } catch (error) {
        console.error("❌ Bearer token failed:", error.response?.data || error.message);
    }

    console.log("\nTesting with api_token header...");
    try {
        const response = await axios.get("https://apihub.document360.io/v2/teams", {
            headers: {
                "api_token": API_TOKEN
            }
        });
        console.log("✅ api_token header works!");
        console.log("Status:", response.status);
        return;
    } catch (error) {
        console.error("❌ api_token header failed:", error.response?.data || error.message);
    }

    console.log("\nTesting with X-API-Key header...");
    try {
        const response = await axios.get("https://apihub.document360.io/v2/teams", {
            headers: {
                "X-API-Key": API_TOKEN
            }
        });
        console.log("✅ X-API-Key header works!");
        console.log("Status:", response.status);
    } catch (error) {
        console.error("❌ X-API-Key header failed:", error.response?.data || error.message);
    }
}

testToken();