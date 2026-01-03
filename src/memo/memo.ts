import { type Defined, first, isNothing, type Maybe, Nothing, Pair, second, Something, unwrap } from '@eyebraus/core';

const areParametersEquivalent = <TArgs extends unknown[]>(paramsA: TArgs, paramsB: TArgs) => {
    // Immediate exit if lengths aren't the same
    if (paramsA.length !== paramsB.length) {
        return false;
    }

    // Otherwise, they should be parallel-equivalent arrays
    return paramsA.every((param, index) => param === paramsB[index]);
};

/**
 * Memoizes a function to avoid unnecessary repeated calculations. Each time the function is executed, its parameters
 * and return value are cached. If the same parameters are submitted afterward, rather than re-executing the function,
 * the cached value is returned. If different parameters are submitted, the function is re-executed.
 * @param fn The function to memoize.
 * @returns A memoized version of the given function.
 */
export const memoize = <TArgs extends unknown[], TReturn extends Defined>(
    fn: (...params: TArgs) => TReturn,
): ((...params: TArgs) => TReturn) => {
    let cached: Maybe<Pair<TArgs, TReturn>> = Nothing();

    return (...params) => {
        // If a value hasn't already been calculated, recalculate
        if (isNothing(cached)) {
            const value = fn(...params);
            cached = Something(Pair(params, value));
            return value;
        }

        const memoized = unwrap(cached);
        const previousParams = first(memoized);
        let value = second(memoized);

        // If the arguments changed, recalculate
        if (!areParametersEquivalent(params, previousParams)) {
            value = fn(...params);
            cached = Something(Pair(params, value));
        }

        return value;
    };
};

/**
 * Memoizes an asynchronous function to avoid unnecessary repeated calculations. Each time the function is executed,
 * its parameters and return value are cached. If the same parameters are submitted afterward, rather than re-executing
 * the function, the cached value is returned. If different parameters are submitted, the function is re-executed.
 * @param fn The asynchronous function to memoize.
 * @returns A memoized version of the given asynchronous function.
 */
export const memoizeAsync = <TArgs extends unknown[], TReturn extends Defined>(
    fn: (...params: TArgs) => Promise<TReturn>,
): ((...params: TArgs) => Promise<TReturn>) => {
    let cached: Maybe<Pair<TArgs, TReturn>> = Nothing();

    return async (...params) => {
        // If a value hasn't already been calculated, recalculate
        if (isNothing(cached)) {
            const value = await fn(...params);
            cached = Something(Pair(params, value));
            return value;
        }

        const memoized = unwrap(cached);
        const previousParams = first(memoized);
        let value = second(memoized);

        // If the arguments changed, recalculate
        if (!areParametersEquivalent(params, previousParams)) {
            value = await fn(...params);
            cached = Something(Pair(params, value));
        }

        return value;
    };
};
