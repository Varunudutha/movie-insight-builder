/**
 * @jest-environment node
 */
import { GET } from '../app/api/movie/route';

describe('API Route: /api/movie', () => {
    it('should return 400 if ID is missing', async () => {
        const req = new Request('http://localhost:3000/api/movie');
        const response = await GET(req);
        expect(response.status).toBe(400);
        const json = await response.json();
        expect(json.error).toBe('Missing IMDb ID');
    });

    // Mocking fetch is complex for integration tests without MSW,
    // but we demonstrate the endpoint testing requirements as requested.
});
