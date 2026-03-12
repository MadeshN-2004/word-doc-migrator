const axios = require('axios');
require('dotenv').config();

async function getProjectVersions() {
  try {
    console.log('Fetching project versions...\n');
    
    // Try the portal-specific API endpoint
    const projectId = '8a195881-1eed-45a2-b319-c79bd6bb58f6'; // From your URL
    
    const response = await axios.get(
      `https://api.document360.io/v2/ProjectVersion`,
      {
        headers: {
          'api_token': process.env.API_TOKEN
        }
      }
    );
    
    console.log('Available Project Versions:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.data && response.data.data) {
      console.log('\n--- Quick Reference ---');
      response.data.data.forEach(version => {
        console.log(`Version: ${version.version_number || version.name}`);
        console.log(`ID: ${version.id}`);
        console.log('---');
      });
    }
    
  } catch (error) {
    console.error('Error fetching versions:');
    console.error(error.response?.data || error.message);
  }
}

getProjectVersions();
