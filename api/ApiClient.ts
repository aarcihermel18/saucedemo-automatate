import { APIRequestContext } from '@playwright/test';

export class ApiClient {
    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async get(endpoint: string) {
        return await this.request.get(endpoint);
    }
}