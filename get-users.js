const axios = require('axios');
require('dotenv').config();

async function getUsers() {
  try {
    const response = await axios.get(
      'https://apihub.document360.io/v2/Teams',
      {
        headers: {
          'api_token': process.env.API_TOKEN
        }
      }
    );
    
    console.log('Users in your project:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

getUsers();
