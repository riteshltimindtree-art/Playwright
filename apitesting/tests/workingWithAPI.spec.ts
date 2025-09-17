import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json';

const BASE_URL = 'https://conduit.bondaracademy.com';
const API_URL = 'https://conduit-api.bondaracademy.com/api';

// Mock API responses before each test
test.beforeEach(async ({ page }) => {
    await page.route(`${API_URL}/tags`, async route => {
        await route.fulfill({ body: JSON.stringify(tags) });
    });

    await page.goto(BASE_URL);
});

test('Post and delete the article', async ({ page, request }) => {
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

    expect(articleResponse.status()).toBe(201);

    // Verify the article appears in Global Feed
    await page.getByText('Global Feed').click();
    await page.locator('app-article-list h1').first().click();
    await page.getByRole('button').click();
    await page.getByText('Global Feed').click();

    await expect(page.locator('app-article-list h1').first()).not.toContainText(articleData.article.title);
});

test('Has conduit with mocked article data', async ({ page }) => {
    await page.route(`${API_URL}/articles*`, async route => {
        const response = await route.fetch(); // Bypass SSL errors
        const responseBody = await response.json();

        responseBody.articles[0].title = 'Mock Test Title';
        responseBody.articles[0].description = 'Mock Test Description';

        await route.fulfill({ body: JSON.stringify(responseBody) });
    });

    await page.getByText('Global Feed').click();
    await expect(page.locator('.navbar-brand')).toHaveText('conduit');
    await expect(page.locator('app-article-list h1').first()).toContainText('Mock Test Title');
    await expect(page.locator('app-article-list p').first()).toContainText('Mock Test Description');
});

test('Create and delete a new article', async ({ page, request }) => {
    await page.getByText('New Article').click();
    await page.getByPlaceholder('Article Title').fill('Playwright');
    await page.getByPlaceholder("What's this article about?").fill('About Playwright');
    await page.getByPlaceholder('Write your article (in markdown)').fill('Playwright is supereasy and lightweight');
    await page.getByRole('button', { name: 'Publish Article' }).click();

    const articleResponse = await page.waitForResponse(`${API_URL}/articles/`);
    const articleBody = await articleResponse.json();
    const slugId = articleBody.article.slug;

    await expect(page.locator('app-article-page h1')).toContainText('Playwright');
    await page.getByText('Home').click();
    await page.getByText('Global Feed').click();
    await expect(page.locator('app-article-list p').first()).toContainText('Playwright');

    // Delete the created article via API
    const deleteArticleResponse = await request.delete(`${API_URL}/articles/${slugId}`, {
        ignoreHTTPSErrors: true, // Bypass SSL errors
    });
    expect(deleteArticleResponse.status()).toBe(204);
});