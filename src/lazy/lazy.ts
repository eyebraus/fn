import { type Defined, isNothing, type Maybe, Nothing, Something, unwrap } from '@eyebraus/core';

import { type Deferred } from '../defer';

/**
 * A lazily-evaluated asynchronous calculation.
 */
export type AsyncLazy<TValue extends Defined> = Deferred<TValue>;

/**
 * A lazily-evaluated calculation.
 */
export type Lazy<TValue extends Defined> = () => TValue;

/**
 * Creates a lazily-evaluated calculation. The logic passed to the function won't be executed until the first time
 * something attempts to reference the value. Future attempts to reference the value then rely on a cached value. These
 * characteristics can be valuable for computationally expensive synchronous expressions, where we want to decouple
 * describing the logic from invoking it.
 * @param fn An argumentless function.
 * @returns A "value" which can be evaluated lazily and doesn't need to be reevaluated on each subsequent call.
 */
export const lazy = <TValue extends Defined>(fn: () => TValue): Lazy<TValue> => {
    let cached: Maybe<TValue> = Nothing();

    return () => {
        if (isNothing(cached)) {
            cached = Something(fn());
        }

        return unwrap(cached);
    };
};

/**
 * Creates a lazily-evaluated asynchronous calculation. The logic passed to the function won't be executed until the
 * first time something attempts to reference the value. Future attempts to reference the value then rely on a cached
 * value. These characteristics can be valuable for many sorts of asynchronous expressions, where we want to decouple
 * describing the logic from invoking it or are perhaps even operating in a synchronous context.
 * @param fn An argumentless function.
 * @returns A "value" which can be evaluated lazily and doesn't need to be reevaluated on each subsequent call.
 */
export const lazyAsync = <TValue extends Defined>(fn: () => Promise<TValue>): AsyncLazy<TValue> => {
    let cached: Maybe<TValue> = Nothing();

    return async () => {
        if (isNothing(cached)) {
            cached = Something(await fn());
        }

        return unwrap(cached);
    };
};
