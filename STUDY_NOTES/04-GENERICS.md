# Chapter 4 — Generics

## Definition and purpose

A generic is a type parameter that lets a function, interface, or class operate on multiple types while preserving the input/output relationship. It solves the choice between duplicated per-type implementations and unsafe `any`.

### File study: `04-generics/src/index.ts`

`wrapInArray<T>(item: T): T[]` takes one `T` and returns an array of that same `T`. Calls infer `T` as string, number, or the object shape; logs are `['masla']`, `[42]`, and `[{ flavor: 'Ginger' }]`. `pair<A, B>` uses independent parameters and returns a fixed tuple `[A, B]`; calls log `['masla','test']` and `[23,54]`. `Box<T>` has a content of type T; both `Box<string>` and `Box<number>` instances demonstrate specialization. `ApiPromise<T>` names status plus payload; `res` has a response payload `{flavor: string}`. The name `ApiPromise` is only an interface name: it is not a JavaScript `Promise` and has no asynchronous behavior.

## Syntax, inference, constraints

```ts
function identity<T>(value: T): T { return value; }
const n = identity(4); // T inferred as number
interface Envelope<T> { data: T }
```

Callers can specify a type explicitly (`identity<string>("x")`) or allow inference. Constraints restrict valid T: `T extends { id: string }`. `keyof T` and indexed access types can express relationships between object keys and values. Type parameters exist at compile time and are generally erased; they do not inspect runtime data.

**Intermediate teaching example:**
```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

## Backend applications

Generic API envelopes, repository interfaces, pagination (`Page<T>`), typed caches, event handlers, and result wrappers. Keep generics focused: a type parameter should describe a real relationship. Avoid making a simple type unnecessarily abstract.

## Common mistakes and comparisons

- `any[]` discards element type; `T[]` preserves it.
- A generic is not a runtime validator.
- `Promise<T>` is an actual asynchronous contract; the lesson's `ApiPromise<T>` interface is an ordinary object contract.
- Inference follows arguments; explicit type arguments can help when there is not enough information.
- `T` is convention only; meaningful names such as `TEntity` are valid.

**Interview Q&A:** Why generics instead of `any`? They preserve relationships and checking. What does `K extends keyof T` mean? K must be a valid key of T. Are generic parameters available at runtime? Usually no; they are erased.

**Practice:** Create `Page<T>`; write `first<T>(items: readonly T[]): T | undefined`; constrain a repository to records with `id`; explain inferred T for each original call.
