const axios = require('axios');
require('dotenv').config();

async function testAuth() {
  try {
    console.log('Testing API authentication...\n');
    
    // Try different API endpoints
    const endpoints = [
      'https://apihub.document360.io/v2/teams',
      'https://apihub.us.document360.io/v2/teams',
      'https://apihub.eu.document360.io/v2/teams'
    ];
    
    for (const endpoint of endpoints) {
      console.log(`Trying: ${endpoint}`);
      try {
        const response = await axios.get(endpoint, {
          headers: {
            'Authorization': `Bearer ${process.env.API_TOKEN}`
          }
        });
        
        console.log('✓ Authentication successful!\n');
        console.log('Correct endpoint:', endpoint);
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return;
      } catch (err) {
        console.log(`  ✗ Failed: ${err.response?.status} - ${err.response?.data || err.message}\n`);
      }
    }
    
  } catch (error) {
    console.error('✗ Authentication failed');
    console.error('Status:', error.response?.status);
    console.error('Message:', error.response?.data || error.message);
  }
}

testAuth();
