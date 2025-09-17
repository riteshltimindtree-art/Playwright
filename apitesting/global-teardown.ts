import { expect, request } from "@playwright/test";

async function globalTeardown(){
    const context = await request.newContext();
    
    const API_URL = 'https://conduit-api.bondaracademy.com/api';

     const deleteArticleResponse = await context.delete(`${API_URL}/articles/${process.env.SLUGID}`, {
               ignoreHTTPSErrors: true,
               headers: {
                Authorization: `Token ${process.env.ACCESS_TOKEN}`
               }, 
            });
           expect(deleteArticleResponse.status()).toBe(204);
}

export default globalTeardown;