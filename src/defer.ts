import { type Defined } from '@eyebraus/core';

/**
 * An asynchronous calculation whose execution is deferred to a later time.
 */
export type Deferred<TValue extends Defined> = () => Promise<TValue>;

/**
 * Wrapper around {@link Promise.all} for {@link Deferred}s.
 * @param deferreds An array of {@link Deferred}s.
 * @returns A promise executing {@link Promise.all} on all the {@link Deferred}s.
 */
export const all = async <TValue extends Defined>(...deferreds: Deferred<TValue>[]): Promise<TValue[]> =>
    await Promise.all(deferreds.map((deferred) => deferred()));

/**
 * Wrapper around {@link Promise.allSettled} for {@link Deferred}s.
 * @param deferreds An array of {@link Deferred}s.
 * @returns A promise executing {@link Promise.allSettled} on all the {@link Deferred}s.
 */
export const allSettled = async <TValue extends Defined>(
    ...deferreds: Deferred<TValue>[]
): Promise<PromiseSettledResult<TValue>[]> => await Promise.allSettled(deferreds.map((deferred) => deferred()));

/**
 * Wrapper around {@link Promise.any} for {@link Deferred}s.
 * @param deferreds An array of {@link Deferred}s.
 * @returns A promise executing {@link Promise.any} on all the {@link Deferred}s.
 */
export const any = async <TValue extends Defined>(...deferreds: Deferred<TValue>[]): Promise<TValue> =>
    await Promise.any(deferreds.map((deferred) => deferred()));

/**
 * Wrapper around {@link Promise.race} for {@link Deferred}s.
 * @param deferreds An array of {@link Deferred}s.
 * @returns A promise executing {@link Promise.race} on all the {@link Deferred}s.
 */
export const race = async <TValue extends Defined>(...deferreds: Deferred<TValue>[]): Promise<TValue> =>
    await Promise.race(deferreds.map((deferred) => deferred()));
