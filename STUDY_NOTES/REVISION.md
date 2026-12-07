# Revision guide and interview questions

## Fast recall

- Annotation: static constraint; inference: compiler derives type from expression.
- Union `A | B`: either; intersection `A & B`: both.
- Structural typing: members determine compatibility; fresh literals also get excess-property checks.
- `unknown` requires narrowing; `any` opts out.
- `void` means no useful result; `never` means no possible completion/value.
- Interfaces describe structural contracts; type aliases can name any type expression.
- Generic parameters preserve relationships; they do not validate at runtime.
- `Partial`, `Required`, `Pick`, `Omit` transform static types only.
- Assertions change checker assumptions, not runtime values.
- Async functions return promises; `await` unwraps fulfillment and propagates rejection.

## Interview questions with answers

1. **How does TypeScript relate to JavaScript at runtime?** TypeScript is checked/transformed into JavaScript; most type syntax is erased, leaving JavaScript behavior.
2. **When should `unknown` replace `any`?** At untrusted boundaries where the value's shape is not established; narrow or validate before use.
3. **What is a discriminated union?** A union whose members share a literal-valued tag used to identify and narrow each variant.
4. **Why is a type predicate safety-sensitive?** Its `value is T` declaration instructs the checker to trust its boolean result; incorrect logic creates unsound code.
5. **Interface or type alias?** Interfaces are useful for extendable/mergeable object contracts; aliases support unions, intersections, primitives, tuples, and mapped forms.
6. **`private` versus `#private`?** TS private is generally compile-time only; hash fields have JavaScript runtime privacy.
7. **What does `implements` do?** Checks class instance shape; it does not create methods or runtime validation.
8. **Why use generics?** To write reusable logic while retaining specific input/output types.
9. **Does `Partial<T>` deep-partialize nested values?** No, it is shallow unless recursively defined.
10. **Does `readonly` freeze a value?** No; it restricts assignments through a type view.
11. **How make a switch exhaustive?** Route the default branch to a helper accepting `never`.
12. **Does a type assertion validate JSON?** No; perform runtime validation.
13. **Does `async` create a new thread?** No. It provides promise-based asynchronous control flow.
14. **`Promise.all` versus `allSettled`?** `all` fails fast on rejection; `allSettled` reports each outcome.
15. **Where do the source notes demonstrate async?** They do not: the async index file is empty; Chapter 7 is explicitly supplemental.

## Source-specific corrections worth remembering

`unionAny.ts` prints `undefined`. The object lesson's `PublicChai` uses the wrong base type. `ModernChai` accessor recurses and setter ignores its value. `ChaiMaker` does not invoke `heat()`. `constractor` is not a constructor. The custom chai guard omits the tag check; `brew` checks a property no order contains. The async file is empty. Details and improved examples are in chapters 1–7.
