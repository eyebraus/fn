import { lazy, lazyAsync } from './lazy';

describe('lazy', () => {
    it('should not execute if the lazy value is not invoked', () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => returned);

        // Act
        lazy(fn);

        // Assert
        expect(fn.mock.calls).toHaveLength(0);
    });

    it('should execute if the lazy value is invoked', () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => returned);

        // Act
        const lazyFn = lazy(fn);
        const actual = lazyFn();

        // Assert
        expect(actual).toBe(returned);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it('should execute exactly once if the lazy value is invoked multiple times', () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => returned);

        // Act
        const lazyFn = lazy(fn);
        const actual1 = lazyFn();
        const actual2 = lazyFn();
        const actual3 = lazyFn();

        // Assert
        expect(actual1).toBe(returned);
        expect(actual2).toBe(returned);
        expect(actual3).toBe(returned);
        expect(fn.mock.calls).toHaveLength(1);
    });
});

describe('lazyAsync', () => {
    it('should not execute if the lazy value is not invoked', () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => Promise.resolve(returned));

        // Act
        lazyAsync(fn);

        // Assert
        expect(fn.mock.calls).toHaveLength(0);
    });

    it('should execute if the lazy value is invoked', async () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => Promise.resolve(returned));

        // Act
        const lazyFn = lazyAsync(fn);
        const actual = await lazyFn();

        // Assert
        expect(actual).toBe(returned);
        expect(fn.mock.calls).toHaveLength(1);
    });

    it('should execute exactly once if the lazy value is invoked multiple times', async () => {
        // Arrange
        const returned = { foo: 'bar' };
        const fn = jest.fn(() => Promise.resolve(returned));

        // Act
        const lazyFn = lazyAsync(fn);
        const actual1 = await lazyFn();
        const actual2 = await lazyFn();
        const actual3 = await lazyFn();

        // Assert
        expect(actual1).toBe(returned);
        expect(actual2).toBe(returned);
        expect(actual3).toBe(returned);
        expect(fn.mock.calls).toHaveLength(1);
    });
});
