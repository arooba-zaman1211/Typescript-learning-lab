# Chapter 3 — OOP, interfaces, type composition

## 3.1 Aliases, unions, intersections, optional and readonly

### File study: `03-oop-and-interfaces/src/operations.ts`

`TeaType` is a string literal union; `orderChai` accepts only three spellings, though it is not called. `basechai & extra` creates an intersection requiring both `tealeaves` and `masala`; `cup` satisfies both. `user.bio?` can be absent; `u1` and `u2` demonstrate both states. `readonly appName` prevents reassignment through `config`; `version` remains mutable. Names are lowercase by choice, though PascalCase aliases are common convention.

An intersection differs from union: `A & B` requires both shapes; `A | B` permits either and requires narrowing before variant-specific operations.

## 3.2 Interfaces

An interface describes a structural contract for an object, callable value, class, or indexed collection. Interfaces can be extended and declaration-merged. Type aliases can represent unions, primitives, tuples, and mapped/conditional expressions; interfaces are often convenient for extendable object contracts.

### File study: `03-oop-and-interfaces/src/interfaces.ts`

`Chai` requires `flavor` and `price`; `masala` matches. `Shop.id` is readonly at compile time, and `name` is writable. `DiscountCalculator` is a call signature `(price: number) => number`; `apply50` implements it and returns half. `TeaMachine` requires `start` and `stop`; `machine` implements both methods. `ChaiRatings` uses a string index signature requiring numeric values for arbitrary string keys; `ratings` conforms. Two `User` declarations merge into one interface requiring both `name` and `age`; this intentional interface capability can hide accidental duplicates, so use namespace discipline. `C extends A, B` inherits both required members; no value is instantiated from `C` in this file.

**Teaching example:**
```ts
interface Identified { id: string }
interface Repository<T extends Identified> {
  find(id: string): Promise<T | undefined>;
}
```

Backend uses: service/repository contracts, request/response shapes, adapters for database clients. Interfaces do not validate JSON by themselves.

## 3.3 Classes and object-oriented behavior

### File study: `03-oop-and-interfaces/src/index.ts`

`ChaiOrder` is a reusable shape used by `makeChai` and `serveChai`; both simply log the provided object. `teaRecipe` is implemented by `maslaChai` through the `implements` check, requiring water and milk fields. `cupSize` constrains `size` to two literals and `Chai` implements it. `Response` requires literal `ok: true`; `respnseType` satisfies that exact contract.

`Book` constructor logs `hello`; `getValues` logs its three arguments. Creating and invoking it therefore logs `hello` then the formatted book text. `User` assigns constructor arguments to fields and logs them; instantiation logs name/email. `BankAccount` starts with private balance 0. `add(5)` changes it to 5; `withdraw(9)` prints `Insufficient balance`; balance remains 5. `getBalance` would report it. `constractor` is misspelled and is merely an ordinary method, not a constructor; it is never called. `withdraw` should also reject negative values; `else if` can be a plain `else` after the complementary condition.

### File study: `03-oop-and-interfaces/src/oop.ts`

`Chai` stores `flavour`; construction logs the instance (`Chai { flavour: 'Ginger' }` in typical Node output), then the field is changed to `masala`. `Chai2` demonstrates public and private members; `reveal` returns secret ingredients. `Shop`/`Branch` demonstrate protected access to subclasses. `Walet` (source spelling) uses ECMAScript `#balance`, enforced at runtime, and its getter returns 100. `Cup.capacity` is readonly in the type but is assigned in constructor; constructing it requires a capacity.

`ModernChai.sugar` getter erroneously returns `this.sugar`, recursively calling itself until stack overflow. Setter checks >5 but adds 1 instead of assigning provided value. Correct version below. `EkChai` has static `shopName` and parameter property `flavour`. `Drink` is abstract; `MyChai` must implement `make`. `ChaiMaker` demonstrates dependency injection/composition, but `this.heater.heat` references the method without calling it; add `()`. `const c = new Chai2()` has no logged output.

**Improved example:**
```ts
class ModernChai {
  private _sugar = 2;
  get sugar(): number { return this._sugar; }
  set sugar(value: number) {
    if (value < 0 || value > 5) throw new Error("Sugar out of range");
    this._sugar = value;
  }
}
```

### File study: `03-oop-and-interfaces/src/index.ts` OOP example implications

Classes exist at runtime and instantiate stateful objects. `implements` only checks a class against a contract; it does not inject implementation. Prefer private state with methods enforcing invariants. For backend services, composition is often easier to test than deep inheritance: inject a repository or payment gateway interface.

## 3.4 Comparison and rules

| Feature | TypeScript visibility | Runtime enforcement |
|---|---|---|
| `public` | Accessible | No special restriction |
| `private` | Class-only type checking | Usually erased; ordinary property exists |
| `protected` | Class and subclasses | Usually erased |
| `#field` | Private field | JavaScript runtime enforced |
| `readonly` | Assignment restriction | No automatic freeze |

Abstract classes can include implementation and state; interfaces describe contracts without runtime implementation. `implements` checks compatibility. `extends` inherits class behavior or interface shape. A constructor must be spelled `constructor` exactly.

**Interview Q&A:** Why use composition? Swap dependencies and isolate responsibilities. Interface vs abstract class? Contract-only/type-level shape vs runtime base with behavior/state. Does private protect a secret at runtime? Use `#` or external controls; TS `private` alone is not a security boundary.

**Practice:** Correct `ModernChai`; fix `ChaiMaker.make`; add validation to bank account; implement a repository interface with an in-memory class; compare `private` and `#` in emitted JavaScript.
