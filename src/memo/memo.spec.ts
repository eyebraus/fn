import { memoize, memoizeAsync } from './memo';

describe('memoize', () => {
    it("should execute the wrapped function the first time it's called", () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => a + b + c);

        // Act
        const memoized = memoize(fn);
        const actual = memoized(1, 2, 3);

        // Assert
        expect(actual).toBe(6);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it("should execute the wrapped function exactly once if it's never called with different arguments", () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => a + b + c);

        // Act
        const memoized = memoize(fn);
        const actual1 = memoized(1, 2, 3);
        const actual2 = memoized(1, 2, 3);
        const actual3 = memoized(1, 2, 3);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(6);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it("should execute the wrapped function again if it's never called with different arguments", () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => a + b + c);

        // Act
        const memoized = memoize(fn);
        const actual1 = memoized(1, 2, 3);
        const actual2 = memoized(1, 2, 3);
        const actual3 = memoized(1, 2, 3);
        const actual4 = memoized(1, 3, 3);
        const actual5 = memoized(1, 3, 3);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(6);
        expect(actual4).toBe(7);
        expect(actual5).toBe(7);
        expect(fn.mock.calls).toHaveLength(2);
    });

    it('should re-execute the wrapped function when newly submitted parameters is a subsequence or supersequence of the previous one', () => {
        // Arrange
        const fn = jest.fn((...nums: number[]) => nums.reduce((sum, num) => sum + num, 0));

        // Act
        const memoized = memoize(fn);
        const actual1 = memoized(1, 2, 3);
        const actual2 = memoized(1, 2, 3);
        const actual3 = memoized(1, 2);
        const actual4 = memoized(1, 2, 4, 8);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(3);
        expect(actual4).toBe(15);
        expect(fn.mock.calls).toHaveLength(3);
    });
});

describe('memoizeAsync', () => {
    it("should execute the wrapped function the first time it's called", async () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => Promise.resolve(a + b + c));

        // Act
        const memoized = memoizeAsync(fn);
        const actual = await memoized(1, 2, 3);

        // Assert
        expect(actual).toBe(6);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it("should execute the wrapped function exactly once if it's never called with different arguments", async () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => Promise.resolve(a + b + c));

        // Act
        const memoized = memoizeAsync(fn);
        const actual1 = await memoized(1, 2, 3);
        const actual2 = await memoized(1, 2, 3);
        const actual3 = await memoized(1, 2, 3);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(6);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it("should execute the wrapped function again if it's never called with different arguments", async () => {
        // Arrange
        const fn = jest.fn((a: number, b: number, c: number) => Promise.resolve(a + b + c));

        // Act
        const memoized = memoizeAsync(fn);
        const actual1 = await memoized(1, 2, 3);
        const actual2 = await memoized(1, 2, 3);
        const actual3 = await memoized(1, 2, 3);
        const actual4 = await memoized(1, 3, 3);
        const actual5 = await memoized(1, 3, 3);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(6);
        expect(actual4).toBe(7);
        expect(actual5).toBe(7);
        expect(fn.mock.calls).toHaveLength(2);
    });

    it('should re-execute the wrapped function when newly submitted parameters is a subsequence or supersequence of the previous one', async () => {
        // Arrange
        const fn = jest.fn((...nums: number[]) => Promise.resolve(nums.reduce((sum, num) => sum + num, 0)));

        // Act
        const memoized = memoizeAsync(fn);
        const actual1 = await memoized(1, 2, 3);
        const actual2 = await memoized(1, 2, 3);
        const actual3 = await memoized(1, 2);
        const actual4 = await memoized(1, 2, 4, 8);

        // Assert
        expect(actual1).toBe(6);
        expect(actual2).toBe(6);
        expect(actual3).toBe(3);
        expect(actual4).toBe(15);
        expect(fn.mock.calls).toHaveLength(3);
    });
});
