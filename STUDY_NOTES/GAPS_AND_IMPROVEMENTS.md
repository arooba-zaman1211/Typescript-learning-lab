# Gaps and improvements

This document separates demonstrated topics from supplemental recommendations. Original source files are preserved and were not edited.

## Repository coverage gaps

- `07-asynchronous-types/src/index.ts` is empty. Promise and async/await are taught in Chapter 7 as added material, not attributed to the learner.
- Several files are small demonstrations rather than complete programs; no entry point imports all lessons. Treat each folder as lesson material, not a unified app.
- The repository does not demonstrate runtime schema validation, tests, modules/import-export, backend frameworks, database integration, or error/result design in depth.

## Source issues identified

| File | Issue | Better pattern |
|---|---|---|
| `01-fundamentals/src/unionAny.ts` | Loose equality; loop finds no match and logs undefined | Use `===`, `find`, and handle absence |
| `02-functions-and-objects/src/index.ts` | `PublicChai` omits a key from unrelated `Chai`; likely typo | `Omit<ChaiNew, "secretingredients">` |
| `02-functions-and-objects/src/ArrayEnum.ts` | Tuple is mutated with extra element; string enum value `giner` misspelled | Readonly tuple when fixed data; correct spelling in future code |
| `03-oop-and-interfaces/src/index.ts` | `constractor` misspelled, so not a constructor; account accepts negative amount | Correct keyword and validate positive finite amounts |
| `03-oop-and-interfaces/src/oop.ts` | `ModernChai` getter recursively calls itself; setter increments instead of assigning | Read/write `_sugar` with range validation |
| `03-oop-and-interfaces/src/oop.ts` | `ChaiMaker` refers to `heat` without calling it | `this.heater.heat()` |
| `05-advances-types/src/index.ts` | Assertion trusts JSON; `neverReturn` loops forever if called | Runtime validation; use `never` primarily for impossible paths/throwing |
| `05-advances-types/src/typeGuard.ts` | Predicate omits tag; uses `any`; `brew` checks absent `coffee` property | Accept unknown, validate tag and fields; use `order.type` |
| `06-utility-types/src/index.ts` | `Omit` references wrong source type and nonexistent key | Omit secret from `ChaiNew` |
| `07-asynchronous-types/src/index.ts` | Empty | Add Promise-based examples when ready |

Some issues are likely compile-time errors only under particular settings; others are runtime defects. The notes distinguish these. No compiler/test command was run because the requested deliverable was documentation and verification was performed by inventory comparison; running tests was not requested.

## Recommended next learning topics

1. Modules, imports/exports, project references, and why module scope prevents global name collisions.
2. Runtime validation of external data and schema-driven DTOs.
3. Async control flow, cancellation, timeouts, retries, and error modeling.
4. Backend architecture: dependency inversion, repositories, transactions, and API boundaries.
5. TypeScript narrowing details, generics constraints, mapped/conditional/template literal types.
6. Compiler diagnostics and strict settings such as `noImplicitReturns`, `noUnusedLocals`, and `noImplicitOverride`.
7. Automated tests and type tests, while keeping runtime behavior and static guarantees distinct.
