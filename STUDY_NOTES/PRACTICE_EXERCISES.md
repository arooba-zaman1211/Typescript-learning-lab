# Practice exercises

Work in scratch files; these exercises do not require edits to the original lessons.

## Beginner

1. Add a typed `greet` return annotation and describe inferred versus declared type.
2. Create `PaymentStatus = "new" | "paid" | "failed"` and reject an unsupported value at compile time.
3. Model `Product` and an array of products; create a readonly coordinates tuple.
4. Write a function with an optional note and default quantity. Explain omitted vs empty string.
5. Predict every console line in `02-functions-and-objects/src/index.ts` and `ArrayEnum.ts`.

## Intermediate

6. Build a discriminated union for bank transfer and card payment. Narrow by `kind`.
7. Write `isOrder(value: unknown): value is Order` with runtime checks.
8. Replace the source's enum with a string literal union and compare emitted/runtime behavior conceptually.
9. Build `Page<T>` with items and total, then return it from a generic repository method.
10. Correct `ModernChai`, `ChaiMaker`, `BankAccount`, and the `PublicChai` alias in a scratch copy.
11. Use `Pick` and `Omit` for a safe API projection, then explicitly construct the response object.
12. Add exhaustive handling for a third order type and use `never` to detect omissions.

## Advanced/backend

13. Parse an arbitrary request body as unknown, validate a create-order DTO, and return field-specific errors.
14. Design `Repository<TEntity, TId>` with a type constraint, then implement an in-memory adapter.
15. Add a `Result<T, E>` discriminated union for service outcomes. Explain why throwing and returning errors differ.
16. Fetch two independent resources concurrently; handle partial failure with `Promise.allSettled`.
17. Define a patch type that permits changing only safe fields; merge it without allowing an invalid entity state.
18. Demonstrate why a custom type guard that checks only common properties can misclassify a union member. Repair it with a tag.

## Answer-check prompts

- Which examples are compile-time only, and which execute at runtime?
- Which of these source defects would cause a compiler error, and which fail only at runtime?
- Why does a type assertion on `JSON.parse` not protect a backend endpoint?
- What does each original source file log, or why does it log nothing?
- How do interface, generic, and utility-type concepts combine in a typed repository API?
