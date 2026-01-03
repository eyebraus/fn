import { type Defined, type Maybe, Nothing, Something } from '@eyebraus/core';

/**
 * Wraps a function that may throw an error. If it throws, the error is swallowed and {@link Nothing} is returned
 * instead.
 * @param fn Function to wrap.
 * @returns Wrapped function that will return {@link Nothing} if original function threw.
 */
export const tryOrNothing =
    <TReturn extends Defined, TFn extends (...params: Parameters<TFn>) => TReturn>(
        fn: TFn,
    ): ((...params: Parameters<TFn>) => Maybe<TReturn>) =>
    (...params: Parameters<TFn>) => {
        try {
            return Something(fn(...params));
        } catch {
            return Nothing();
        }
    };

/**
 * Wraps an async function that may return a rejected promise. If its promise is reject, the error is swallowed and
 * {@link Nothing} is returned instead.
 * @param fn Async function to wrap.
 * @returns Wrapped function that will return {@link Nothing} if original function returned a rejected promise.
 */
export const tryOrNothingAsync =
    <TReturn extends Defined, TFn extends (...params: Parameters<TFn>) => Promise<TReturn>>(
        fn: TFn,
    ): ((...params: Parameters<TFn>) => Promise<Maybe<TReturn>>) =>
    async (...params: Parameters<TFn>) => {
        try {
            return Something(await fn(...params));
        } catch {
            return Nothing();
        }
    };
