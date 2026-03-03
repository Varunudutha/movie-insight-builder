import { isValidImdbId } from '../utils/validation';

describe('IMDb ID Validation', () => {
    it('should return true for valid IMDb IDs', () => {
        expect(isValidImdbId('tt0133093')).toBe(true);  // 7 digits
        expect(isValidImdbId('tt11000000')).toBe(true); // 8 digits
    });

    it('should return false for invalid IMDb IDs', () => {
        expect(isValidImdbId('t0133093')).toBe(false);  // Missing second 't'
        expect(isValidImdbId('tt013309')).toBe(false);  // Length too short
        expect(isValidImdbId('tt013309300')).toBe(false); // Length too long
        expect(isValidImdbId('abcd')).toBe(false);      // Random string
        expect(isValidImdbId('')).toBe(false);          // Empty string
    });
});
