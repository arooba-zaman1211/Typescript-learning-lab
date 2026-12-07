# Chapter 5 — Advanced types, narrowing, guards

## 5.1 Assertions, `any`, `unknown`, JSON

### File study: `05-advances-types/src/index.ts`

`response: any = 2` disables checking. `response as number` is an assertion, not a conversion or check; `numericlength` receives 2. `Book` describes an object with a string `name`. `JSON.parse` returns an unchecked value (commonly typed `any` in standard typings); `as Book` merely tells the checker to trust the programmer. `console.log(bookObject)` prints `{ name: 'DDIA' }` in typical Node output. `document.getElementById(...) as HTMLInputElement` similarly trusts the DOM lookup; it may actually return null or a different element.

`value: any` can hold an array and potentially allow unsafe operations. `newValue: unknown` is assigned an array and then a string; `typeof` narrows it to string, so `toUpperCase()` logs `CHAI`. Else branch would log the current non-string value. In catch handling, `error instanceof Error` narrows before reading `message`; empty try means no output. `data as string` is redundant because data already has type string.

**Improved boundary:** parse into `unknown`, validate object and fields, then return a trusted domain value. A production validator may use a schema library, but the runtime check must actually execute.

## 5.2 Narrowing and discriminated unions

### File study: `05-advances-types/src/typeGuard.ts`

`getCake` receives string or number; `typeof` narrows and returns the corresponding message. `getCake2` accepts omitted string and uses a truthiness check; this treats empty string like no order. `getCake3` checks both members of `string | number`; its final `else` is unreachable under current static type, so it does not meaningfully handle an absent cake. Console outputs: `I have a chocolate cake`, `Cake order : 10`, then `I have a chocolate cake`.

`Cake` and lowercase `chocolateCake` have compatible `serve` methods (structural typing). `serveCake` can call method without narrowing because both union members support it. `servercake2` uses `instanceof Cake`; it serves only the Cake branch, and currently called only with `new Cake()`. Outputs are `Serving cake`, `Serving chocolate cake`, and `Serving cake`.

`chaiOrder` and `coffeeOrder` use literal `type` tags and form `Drink`. `orderDrink(obj: any): obj is chaiOrder` is a user-defined type predicate, but checks name/quantity/price and does not check `type === "chai"`; a coffee object can incorrectly pass as chai. It accepts any, so malformed values need defensive checks. `serveOrder` calls it twice and logs `serving chai` for supplied object; invalid string would log `wrong input`. Make the guard accept `unknown` and check the tag.

`orderNew` switches on discriminant `order.type`; supplied chai logs `chai`. `brew` checks `"coffee" in order`, but neither order type has a `coffee` property, so it always logs `not avaiable`. The discriminant check should be `order.type === "coffee"`. This is a key reason tagged unions are preferable to guessing by property.

**Improved predicate:**
```ts
function isChaiOrder(value: unknown): value is chaiOrder {
  if (typeof value !== "object" || value === null) return false;
  const x = value as Record<string, unknown>;
  return x.type === "chai" && typeof x.name === "string" &&
    typeof x.quantity === "number" && typeof x.price === "number";
}
```

## 5.3 `void`, `never`, exhaustive handling

The `Role` union is currently admin/user. `redirectBasedOnRole` returns `void` and logs one of two messages. The trailing `role;` does not establish exhaustiveness. `neverReturn(): never` loops forever and never completes; calling it blocks forever. In application code, `never` also represents throwing functions and impossible switch branches.

**Exhaustive teaching example:**
```ts
type Role = "admin" | "user";
function assertNever(x: never): never { throw new Error(`Unhandled ${x}`); }
function route(role: Role): string {
  switch (role) {
    case "admin": return "/admin";
    case "user": return "/home";
    default: return assertNever(role);
  }
}
```

## Rules, backend applications, interview

`typeof` narrows primitive types; `instanceof` checks runtime prototype identity; `in` checks property existence; literal discriminants narrow tagged union members; predicates promise the checker a true branch and must be honest. Assertions are erased and cannot sanitize API requests.

Backend applications: validate request bodies, decode database rows, narrow domain event variants, handle errors typed as unknown, ensure all states are covered.

**Interview Q&A:** Assertion vs validation? Assertion changes static belief only; validation checks runtime data. Why discriminant? Reliable explicit variant field. What is `never`? Uninhabited/impossible type, useful for exhaustiveness. `instanceof` works across separate realms? Not always; structurally checking a tag may be better.

**Practice:** Fix the predicate and `brew`; add a third order kind and let the compiler reveal missing switch handling; safely validate arbitrary JSON; distinguish empty string from absent optional string.
