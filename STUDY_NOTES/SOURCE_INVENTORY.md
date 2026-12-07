# Source inventory and analysis status

Discovery method: recursive traversal of every directory named `src`, followed by a complete read of every discovered `.ts` file. All discovered files are covered below; none were unreadable or skipped. The asynchronous entry file is empty, which is explicitly recorded.

| Lesson folder | Source file | Concepts demonstrated | Analyzed? |
|---|---|---|---|
| 01-fundamentals | `01-fundamentals/src/index.ts` | Function parameter types, inferred return, template strings, `const`/`let`, annotations, assignment checking | Yes — Chapter 1 |
| 01-fundamentals | `01-fundamentals/src/unionAny.ts` | Union types, literal unions, `any` rationale, possible absence with `undefined`, loop, console output | Yes — Chapter 1 |
| 02-functions-and-objects | `02-functions-and-objects/src/index.ts` | Object shapes, aliases, structural typing, nested types, `Partial`, `Required`, `Pick`, `Omit`, parameters, return types, `void`, optional/default parameters | Yes — Chapter 2 |
| 02-functions-and-objects | `02-functions-and-objects/src/ArrayEnum.ts` | Arrays, readonly arrays, nested arrays, tuples, optional/named tuple elements, enums, numeric auto-increment, string/heterogeneous/const enums, tuple mutation | Yes — Chapter 2 |
| 03-oop-and-interfaces | `03-oop-and-interfaces/src/index.ts` | Reusable aliases, class `implements`, interface literals, constructors/methods, private state, basic bank-account logic | Yes — Chapter 3 |
| 03-oop-and-interfaces | `03-oop-and-interfaces/src/interfaces.ts` | Interface object/call signatures, readonly, methods, index signatures, declaration merging, interface extension | Yes — Chapter 3 |
| 03-oop-and-interfaces | `03-oop-and-interfaces/src/oop.ts` | Classes, constructors, visibility, inheritance, JS private fields, readonly, accessors, static, abstract class, composition | Yes — Chapter 3 |
| 03-oop-and-interfaces | `03-oop-and-interfaces/src/operations.ts` | String literal union, intersection, optional/readonly properties | Yes — Chapter 3 |
| 04-generics | `04-generics/src/index.ts` | Generic functions, inference, multiple type parameters, tuples, generic interfaces, typed API payload | Yes — Chapter 4 |
| 05-advances-types | `05-advances-types/src/index.ts` | `any`, assertions, JSON parse, `unknown` narrowing, catch variable checks, `void`, `never`, literal union | Yes — Chapter 5 |
| 05-advances-types | `05-advances-types/src/typeGuard.ts` | `typeof`, optional values, `instanceof`, predicates, discriminated unions, switch narrowing, `in` operator | Yes — Chapter 5 |
| 06-utility-types | `06-utility-types/src/index.ts` | `Partial`, `Required`, `Pick`, `Omit` | Yes — Chapter 6 |
| 07-asynchronous-types | `07-asynchronous-types/src/index.ts` | No implementation; file is empty | Yes — Chapter 7 documents absence and supplies clearly labeled teaching material |

## Verification

Recursive discovery found **13 `.ts` source files** across `src` directories. All 13 have an analysis status of Yes. No source files were modified as part of producing these notes. See [Gaps and improvements](GAPS_AND_IMPROVEMENTS.md) for issues observed in the original examples.
