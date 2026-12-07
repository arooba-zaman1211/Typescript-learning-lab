# TypeScript Learning Repository: Study Textbook

This textbook follows the repository's seven numbered lessons. Read chapters in order, then use the revision guide and exercises. Code marked **Repository original** is quoted or explained from your lesson files; **Teaching example** is additional; **Improved example** corrects a demonstrated pattern without changing your source.

## Contents

1. [Fundamentals](01-FUNDAMENTALS.md) — [01-fundamentals/src/index.ts](../01-fundamentals/src/index.ts), [unionAny.ts](../01-fundamentals/src/unionAny.ts)
2. [Functions, objects, arrays, tuples, enums](02-FUNCTIONS-OBJECTS.md) — [02-functions-and-objects/src/index.ts](../02-functions-and-objects/src/index.ts), [ArrayEnum.ts](../02-functions-and-objects/src/ArrayEnum.ts)
3. [OOP, interfaces, and type operations](03-OOP-INTERFACES.md) — [03-oop-and-interfaces/src/index.ts](../03-oop-and-interfaces/src/index.ts), [interfaces.ts](../03-oop-and-interfaces/src/interfaces.ts), [oop.ts](../03-oop-and-interfaces/src/oop.ts), [operations.ts](../03-oop-and-interfaces/src/operations.ts)
4. [Generics](04-GENERICS.md) — [04-generics/src/index.ts](../04-generics/src/index.ts)
5. [Advanced types and narrowing](05-ADVANCED-TYPES.md) — [05-advances-types/src/index.ts](../05-advances-types/src/index.ts), [typeGuard.ts](../05-advances-types/src/typeGuard.ts)
6. [Utility types](06-UTILITY-TYPES.md) — [06-utility-types/src/index.ts](../06-utility-types/src/index.ts)
7. [Asynchronous TypeScript](07-ASYNC.md) — [07-asynchronous-types/src/index.ts](../07-asynchronous-types/src/index.ts)
8. [Revision and interview questions](REVISION.md)
9. [Practice exercises](PRACTICE_EXERCISES.md)
10. [Gaps and improvements](GAPS_AND_IMPROVEMENTS.md)
11. [Complete source inventory](SOURCE_INVENTORY.md)

## Learning map

Values and object shapes underpin functions and collections. Classes and interfaces model behavior and contracts. Generics preserve types across reusable abstractions. Narrowing makes unions safe at runtime boundaries. Utility types derive related contracts. Async code composes these ideas around promises and external data.

### Compile-time versus runtime

TypeScript checks source types before JavaScript runs; most annotations, interfaces, aliases, and generic parameters are erased during compilation. Runtime behavior comes from JavaScript statements. Assertions do not validate data, `private` is generally a TypeScript restriction, and `#private` is enforced by JavaScript. Always validate untrusted JSON at runtime.

### Environment note

The lesson folders use strict TypeScript settings. Files in separate folders are separate lessons and reuse identifiers; compiling all files as one global script may cause name collisions. Treat each folder as its own module/project unless configured otherwise.
