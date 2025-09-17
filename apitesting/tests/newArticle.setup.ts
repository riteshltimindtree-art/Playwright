import { test as setup, expect } from '@playwright/test';

const API_URL = 'https://conduit-api.bondaracademy.com/api';

setup('create new article', async({ request}) =>{
    const articleData = {
        article: {
            title: "This is article 2",
            description: "This is article 2",
            body: "Article 2",
            tagList: []
        }
    };

    // Create a new article via API
    const articleResponse = await request.post(`${API_URL}/articles/`, {
        data: articleData,
        ignoreHTTPSErrors: true, // Bypass SSL errors
    });

    expect(articleResponse.status()).toEqual(201)
    const response = await articleResponse.json();
    const slugId = response.article.slugl
    process.env['SLUGID'] = slugId
})