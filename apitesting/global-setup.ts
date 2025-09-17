import { request } from "playwright";
import user from './.auth/user.json'
import fs, { glob } from 'fs'

async function globalSetup(){
    const API_URL = 'https://conduit-api.bondaracademy.com/api';
    const authFile = '.auth/user.json'
    
    const context = await request.newContext();

    const response = await context.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: { "user": { "email": "ritesh@gmail.com", "password": "ritesh123" } },
        ignoreHTTPSErrors: true,
    });
    const responseBody = await response.json();
    const accessToken = responseBody.user.token;
    user.origins[0].localStorage[0].value =  accessToken;
    fs.writeFileSync(authFile, JSON.stringify(user));

    process.env['ACCESS_TOKEN'] = accessToken;

    const articleData = {
        article: {
            title: "This is article 2",
            description: "This is article 2",
            body: "Article 2",
            tagList: []
        }
    };
    const articleResponse = await context.post(`${API_URL}/articles/`, {
        data: articleData,
        headers: {
            Authorization: `Token ${process.env.ACCESS_TOKEN}`
        },
        ignoreHTTPSErrors: true, 
    });
}

export default globalSetup;