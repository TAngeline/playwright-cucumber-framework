import { BrowserContext, Page } from "playwright";

export const pageFixture = {
    page: undefined as unknown as Page,
    context: undefined as unknown as BrowserContext
}