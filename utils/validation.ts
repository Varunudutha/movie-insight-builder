/**
 * Validates whether a given string is a valid IMDb ID.
 * Must match: ^tt\d{7,8}$
 */
export const isValidImdbId = (id: string): boolean => {
    const regex = /^tt\d{7,8}$/;
    return regex.test(id.trim());
};
