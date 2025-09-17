import { test as setup, expect } from '@playwright/test';

const API_URL = 'https://conduit-api.bondaracademy.com/api';

setup('Delete article', async({ request}) =>{
   const deleteArticleResponse = await request.delete(`${API_URL}/articles/${process.env.SLUGID}`, {
           ignoreHTTPSErrors: true, // Bypass SSL errors
       });
       expect(deleteArticleResponse.status()).toBe(204);
})