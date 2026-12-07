# Chapter 2 — Functions, objects, collections

## 2.1 Object shapes and structural typing

An object type specifies required and optional properties and their types. A type alias names a reusable type expression. TypeScript is structurally typed: compatibility is based mainly on members, not declared ancestry. A variable with extra properties can be assigned to a narrower target; a fresh object literal receives additional excess-property checks.

### File study: `02-functions-and-objects/src/index.ts`

The initial `chai` object is inferred as an object with `name`, `price`, and `isHot`. `tea` uses an inline object annotation and must contain all three compatible fields. `Tea` names another object shape; `adrakChai` conforms to it. Note spelling in the source (`ingretients`, `giner`) is preserved as authored; use corrected domain names in new code.

`Cup` and `Brew` demonstrate structural assignment: `bigCup` and `coffee` have the required member plus extras, so assignment succeeds. `User` demonstrates required members; the commented object lacks `password` and would fail. `Item`, `Address`, and `Order` compose smaller contracts, a useful modeling technique for nested request/domain data.

`Partial<Chai>` makes each property optional for a patch payload. Calling `updateChai({price: 25})` logs `updating chai with { price: 25 }`. `Required<ChaiOrder>` requires both optional properties at this call boundary; no call is made in this file. `Pick` retains just `name` and `price`; the `chaiInfo` object needs exactly those declared required members. The final `PublicChai` alias intends to remove a secret, but uses `Omit<Chai, "secretingredients">`: `Chai` has no such key. It should likely use `ChaiNew`; see gaps chapter.

Function examples: `makeChai` takes a string and number and logs `Making Ginger cups of 2`; `getChaiPrice` returns 25; `makeOrder` returns `null` for an empty string and otherwise returns it (`string | null`); `logChain` logs `nothing` and returns no useful value; `orderChai` has an optional first parameter and default second parameter but only logs `isdfy`; `createChai` accepts an inline object shape and returns 6 regardless of input. The latter is a demonstration stub, not business logic.

## 2.2 Function types, optional arguments, return values

Parameter annotations constrain callers. Return annotations document and check implementation. `void` means a caller should not use a result; it is not the same as a function that never returns (`never`, Chapter 5). Optional `x?: T` is effectively `T | undefined` when read. A default such as `name = "Masla"` applies for omitted or `undefined` arguments.

**Teaching example:**
```ts
function total(price: number, quantity = 1): number { return price * quantity; }
function findLabel(id: string): string | null { return id ? id : null; }
```

Backend uses include typed service inputs, validated DTOs, and explicit result/error representations. Types do not replace business validation such as quantity > 0.

## 2.3 Arrays, readonly arrays, tuples

### File study: `02-functions-and-objects/src/ArrayEnum.ts`

`string[]` and `number[]` declare homogeneous arrays; `Array<number>` is equivalent generic syntax. `Chai[]` is an array of typed menu records. `readonly string[]` disallows mutation through this reference at compile time. `number[][]` is a matrix-like nested array.

Tuples encode positional contracts: `chaiTuple` must be `[string, number]`; `userInfo` permits an optional third boolean. `readonly [number, number]` models immutable coordinates. Labels `name` and `price` improve editor display but do not change runtime shape. These are JavaScript arrays at runtime.

Important correction: `t: [string, number]` followed by `t.push("extra")` may be accepted because tuple types retain array methods; the tuple's indexed positions remain described as two elements, but runtime array grows. Use `readonly [string, number]` when mutation should be forbidden, or validate length at runtime for external data.

## 2.4 Enums

`CupSize` is a numeric enum with values 0, 1, 2. `Status` starts at 100, so later members are 101 and 102. `ChaiType` is a string enum; `makeChai(ChaiType.GINGER)` logs `Making : giner` (the source's value is misspelled). `RandomEnum` mixes numeric and string members; TypeScript permits it, though consistency is usually clearer. `const enum Sugars` can be inlined by compilation; behavior depends on compiler/toolchain settings.

Enums create a runtime representation in many compile configurations, unlike type aliases. Alternatives include string literal unions (`type CupSize = "small" | ...`) which are erased and avoid enum-specific emit.

## 2.5 Rules, pitfalls, professional use

Fresh object literals are checked for unexpected fields; variables use structural compatibility. Readonly is a static restriction, not deep freezing. Tuple labels are documentation, not nominal tags. Optional fields differ from required fields whose value may be undefined under strict optional settings.

**Interview Q&A:** What is structural typing? Compatibility by shape. What is the difference between an array and tuple? A tuple statically records position-specific types/length intent. Does readonly freeze an array at runtime? No. Why use a default parameter? To define implementation behavior for omitted/undefined input.

**Practice:** Define an `Order` from `Item` and `Address`; create an update type; compare excess-property checking with assignment through a variable; replace an enum with a literal union; explain every console output above.
