# Chapter 1 — Fundamentals

## 1.1 Types describe values

**Definition.** A type is a compile-time description of the values and operations that are valid. TypeScript infers many types and also accepts explicit annotations.

**Why/problem.** Checks catch incompatible assignments and calls before runtime, and communicate intended use to editors and maintainers. Types do not normally add runtime validation.

**Syntax:** `let count: number = 3`; `const label = "tea"` (inferred). `let` can be reassigned; `const` prevents rebinding, not mutation of an object it references.

### File study: `01-fundamentals/src/index.ts`

**Repository original:** `greet(name: string)` returns a template string. The parameter annotation rejects non-strings. Its return type is inferred as `string`. Calls with `"John"` and `name` log `Hello, John!` and `Hello, Sarah!`. `flavor` is explicitly a string and changes from chocolate to vanilla; the commented number assignment would be a compile-time error. The type annotation itself is erased in JavaScript.

There are no further runtime effects in the file. Whitespace around `:` is stylistic. For exported/public functions, an explicit return type can serve as a stable contract.

**Teaching example:**
```ts
function greet(name: string): string { return `Hello, ${name}!`; }
```

## 1.2 Union and literal types

A union `A | B` means a value may be either member; code can only use operations safe for the current possibilities until it narrows the type. A literal type is one exact value. `'allow' | 'deny'` models a small state domain and prevents invalid strings.

### File study: `01-fundamentals/src/unionAny.ts`

**Repository original:** `value: string | number` is assigned first a string and then a number. `allow` accepts only the two listed literals. `orders` is inferred as `number[]`. `currentorder` is declared `string | number | undefined`, correctly representing that no match may be found.

The loop compares each order with `28`; none of `[100, 200, 300]` match. The variable remains `undefined`, so `console.log` prints `undefined`. The comparison uses `==`; prefer `===` to avoid coercion. The variable could be expressed as `const currentOrder = orders.find(order => order === 28)`, whose result includes `undefined`.

**Improved example:**
```ts
const currentOrder = orders.find(order => order === 28);
// number | undefined; currentOrder is undefined for these values
```

## 1.3 Runtime boundary and `any`

`any` opts out of checking and propagates unchecked assumptions. A union is appropriate when possibilities are known; `unknown` is preferable when input is not yet validated. At a backend boundary, parse request data as unknown, validate fields, then use a domain type.

### Compare

| Type | Assignable operations | Recommended use |
|---|---|---|
| `any` | Nearly anything; checking is bypassed | Rarely, legacy boundary only |
| `unknown` | Must narrow before use | Untrusted values |
| `string \| number` | Operations valid for both, or narrow first | Known finite alternatives |

**Internal behavior:** annotations are removed during emit. Type errors do not by themselves prevent JavaScript execution unless the build is configured to stop on errors.

**Backend example:** represent status as `"pending" | "paid" | "cancelled"`, then switch on it when processing an order. This makes unsupported states visible during development.

**Common mistakes:** assuming an annotation validates HTTP/JSON input; widening a literal unintentionally; forgetting `undefined`; using `any` to silence an error instead of narrowing.

**Interview Q&A:**
- *Does `string | number` mean both at once?* No, it means one value conforming to either type.
- *Why is `unknown` safer than `any`?* Operations require evidence from a narrowing check.
- *Does `const` make an object immutable?* No; it prevents rebinding the variable, not property mutation.

**Practice:** Create `OrderStatus` as a literal union; write a function that accepts only it. Find an order safely and handle the not-found case. Explain the printed value in `unionAny.ts`.
