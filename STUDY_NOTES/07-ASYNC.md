# Chapter 7 — Asynchronous TypeScript

## Source status

`07-asynchronous-types/src/index.ts` is empty: it contains no implementation, comments, or demonstrated concept. It was read and inventoried; the material below is additional teaching content, not a claim about the learner's original implementation.

## Promise and async/await

`Promise<T>` describes a result available later, or a rejection. An `async` function always returns a promise; `await` pauses that function's continuation while other JavaScript work can proceed. A promise is a runtime value, unlike the lesson's `ApiPromise<T>` interface from Chapter 4.

**Teaching example:**
```ts
type Tea = { flavor: string };
async function fetchTea(): Promise<Tea> {
  return { flavor: "ginger" };
}
async function handler() {
  try {
    const tea = await fetchTea();
    return { status: 200, body: tea };
  } catch (error: unknown) {
    return { status: 500, message: error instanceof Error ? error.message : "Unknown error" };
  }
}
```

Returning a value from async wraps it in a fulfilled Promise. Throwing rejects the Promise. `await` unwraps fulfillment and throws rejection at that point. TypeScript does not generally encode a particular rejection type in `Promise<T>`; use `unknown` handling.

## Concurrency and sequencing

Independent work can run concurrently with `Promise.all`; it rejects if one member rejects. Sequential awaits are appropriate when the second operation depends on the first. `Promise.allSettled` collects every outcome.

```ts
const [menu, stock] = await Promise.all([loadMenu(), loadStock()]);
const order = await createOrder();
await charge(order); // depends on order
```

Backend applications include database calls, HTTP clients, queues, and file operations. Set timeouts, cancellation, and retry policy at operational boundaries; a type annotation cannot guarantee a service responds.

**Interview Q&A:** Does async make CPU work parallel? No, not by itself. What does `Promise.all` do? Waits for all fulfillments and rejects on a rejection. How to represent unknown rejection? Catch as unknown and narrow.

**Practice:** Add a typed `fetchOrder(): Promise<Order>`; compare sequential and concurrent reads; handle one failed request with `allSettled`; distinguish a promise-returning object interface from JavaScript `Promise`.
