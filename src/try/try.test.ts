import { Nothing, Something } from '@eyebraus/core';

import { tryOrNothing, tryOrNothingAsync } from './try';

const impl = (a: number, b: number, c: number) => {
    if (a < 1 || b < 1 || c < 1) {
        throw new Error('Uh oh');
    }

    return a + b + c;
};

const implAsync = (a: number, b: number, c: number) => {
    if (a < 1 || b < 1 || c < 1) {
        return Promise.reject(new Error('Uh oh'));
    }

    return Promise.resolve(a + b + c);
};

describe('try.ts', () => {
    describe('tryOrNothing', () => {
        it('should return a Something when the function does not throw', () => {
            // Arrange
            const fn = jest.fn(impl);

            // Act
            const tryFn = tryOrNothing(fn);
            const actual = tryFn(1, 2, 3);

            // Assert
            expect(actual).toEqual(Something(6));
        });

        it('should return a Nothing when the function throws', () => {
            // Arrange
            const fn = jest.fn(impl);

            // Act
            const tryFn = tryOrNothing(fn);
            const actual = tryFn(1, 2, 0);

            // Assert
            expect(actual).toEqual(Nothing());
        });
    });

    describe('tryOrNothingAsync', () => {
        it('should return a Something when the promise is resolved', async () => {
            // Arrange
            const fn = jest.fn(implAsync);

            // Act
            const tryFn = tryOrNothingAsync(fn);
            const actual = await tryFn(1, 2, 3);

            // Assert
            expect(actual).toEqual(Something(6));
        });

        it('should return a Nothing when the promise is rejected', async () => {
            // Arrange
            const fn = jest.fn(implAsync);

            // Act
            const tryFn = tryOrNothingAsync(fn);
            const actual = await tryFn(1, 2, 0);

            // Assert
            expect(actual).toEqual(Nothing());
        });
    });
});
