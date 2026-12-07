# TypeScript Study Notes

These notes follow the seven lesson folders in this repository. The examples are small, corrected teaching examples based on concepts in the source files.

## 1. Fundamentals (`01-fundamentals`)

### Type annotations and inference
TypeScript checks values while you write code. It often infers a variable's type from its initial value; add annotations when they clarify intent or define a boundary.

```ts
let flavor: string = "chocolate";
flavor = "vanilla";
// flavor = 3; // Type error
const greeting = `Hello, ${flavor}`; // inferred string
```

### Union and literal types
A union allows one of a finite set of types. Literal unions restrict a value to specific strings or numbers.

```ts
let orderId: string | number;
orderId = "A-12";
orderId = 12;
type Permission = "allow" | "deny";
const access: Permission = "allow";
```

Prefer `unknown` or a precise union over `any`; `any` disables useful checking.

### Object types, aliases, and structural typing
Object types describe required properties. Type aliases give reusable names. TypeScript is structurally typed: an object with the required shape can be assigned, even if it has extra fields.

```ts
type Cup = { size: string };
const steelCup = { size: "500ml", material: "steel" };
const cup: Cup = steelCup;
```

### Optional and readonly properties
Use `?` for a property that may be absent, and `readonly` for a property that cannot be reassigned through that type.

```ts
type User = { username: string; bio?: string };
type Config = { readonly appName: string; version: number };
```

### Intersections
An intersection combines requirements; an object must satisfy both sides.

```ts
type Tea = { leaves: number } & { spice: number };
const masala: Tea = { leaves: 4, spice: 1 };
```

## 2. Functions and objects (`02-functions-and-objects`)

### Parameter and return types
Annotate parameters. Return types can be inferred, but explicit types document public function behavior. `void` means the caller should not expect a useful return value.

```ts
function priceFor(cups: number, unitPrice: number): number {
  return cups * unitPrice;
}
function logOrder(name: string): void { console.log(name); }
```

### Optional and default parameters
Optional parameters may be omitted and therefore include `undefined`. A default parameter is used when the argument is omitted or `undefined`.

```ts
function makeChai(kind: string = "masala", cups?: number): string {
  return `${cups ?? 1} ${kind} chai`;
}
```

### Arrays
Use `T[]` or `Array<T>`. `readonly` prevents mutation through that reference. Nested arrays use `T[][]`.

```ts
const prices: number[] = [10, 20];
const grid: number[][] = [[1, 2], [3, 4]];
const cities: readonly string[] = ["Lahore", "Chakwal"];
```

### Tuples
Tuples describe arrays with known positions and types. Optional tuple slots and labels are supported. A tuple remains a JavaScript array, so some mutating array methods can still be surprising; use readonly tuples for immutable data.

```ts
const item: [name: string, price: number] = ["Ginger", 30];
const coordinates: readonly [number, number] = [29.4, 63];
```

### Enums
Enums provide named constants. Numeric enums auto-increment from the previous value; string enums need explicit string values.

```ts
enum CupSize { Small, Medium, Large }
enum State { Pending = 100, Served, Cancelled }
enum TeaType { Masala = "masala", Ginger = "ginger" }
```

## 3. OOP and interfaces (`03-oop-and-interfaces`)

### Classes, constructors, and methods
Classes define object shape and behavior. Constructors initialize instances; parameter properties can declare and assign a field in one step.

```ts
class Book {
  constructor(public title: string, private price: number) {}
  describe(): string { return `${this.title}: ${this.price}`; }
}
```

### Access control and inheritance
`public` is generally accessible, `private` is restricted to the class, and `protected` is available to subclasses. JavaScript `#field` is runtime-private. `extends` inherits behavior; `super()` calls the parent constructor.

```ts
class Shop { protected name = "Chai Corner"; }
class Branch extends Shop { getName() { return this.name; } }
```

### Getters, setters, static, and readonly
Getters/setters expose property-like access with logic; static members belong to the class; readonly fields are assigned during initialization/constructor.

```ts
class Counter {
  static shopName = "Tea Shop";
  readonly createdAt = new Date();
  private _sugar = 2;
  get sugar() { return this._sugar; }
  set sugar(value: number) { if (value > 5) throw new Error("Too sweet"); this._sugar = value; }
}
```

### Abstract classes and composition
Abstract classes cannot be instantiated directly and can require subclasses to implement methods. Composition means passing a collaborator into another class.

```ts
abstract class Drink { abstract make(): void; }
class Chai extends Drink { make() { console.log("Brewing"); } }
class Heater { heat() {} }
class ChaiMaker { constructor(private heater: Heater) {} make() { this.heater.heat(); } }
```

### Interfaces
Interfaces describe object and callable shapes. They can extend other interfaces, merge declarations with the same name, and define index signatures. A class can `implements` an interface.

```ts
interface Tea { flavor: string; price: number }
interface Priced { (price: number): number }
interface Ratings { [flavor: string]: number }
const discount: Priced = price => price * 0.5;
```

Use interfaces and type aliases to describe shapes; interfaces are extendable/mergeable, while aliases can also express unions, intersections, and utility transformations.

## 4. Generics (`04-generics`)

Generics preserve the relationship between input and output types, making reusable functions and containers type-safe.

```ts
function wrap<T>(item: T): T[] { return [item]; }
function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }
interface Box<T> { content: T }
const numberBox: Box<number> = { content: 364 };
```

For APIs, parameterize the response payload instead of using `any`:

```ts
interface ApiResponse<T> { status: number; data: T }
const response: ApiResponse<{ flavor: string }> = {
  status: 200, data: { flavor: "masala" }
};
```

## 5. Advanced types (`05-advances-types`)

### `any`, `unknown`, and assertions
`any` permits unchecked operations. `unknown` requires checking before use. An assertion tells the compiler to treat a value as a type; it does not validate data at runtime. Validate parsed JSON before trusting it.

```ts
const raw: unknown = JSON.parse('{"name":"DDIA"}');
if (typeof raw === "object" && raw !== null && "name" in raw) {
  console.log(raw.name);
}
```

### Narrowing and type guards
`typeof`, `instanceof`, the `in` operator, and discriminant fields can narrow unions. A user-defined predicate has the form `value is SomeType`.

```ts
type ChaiOrder = { type: "chai"; name: string; quantity: number };
type CoffeeOrder = { type: "coffee"; name: string; quantity: number };
type DrinkOrder = ChaiOrder | CoffeeOrder;
function serve(order: DrinkOrder) {
  if (order.type === "chai") return `Serving ${order.quantity} chai`;
  return `Serving ${order.quantity} coffee`;
}
```

### `never` and exhaustive checks
`never` represents a value that cannot occur, useful for impossible paths and exhaustiveness checks.

```ts
function assertNever(value: never): never { throw new Error(`Unexpected: ${value}`); }
function label(order: DrinkOrder): string {
  switch (order.type) {
    case "chai": return "Chai";
    case "coffee": return "Coffee";
    default: return assertNever(order);
  }
}
```

`void` describes functions whose result is unused; `never` describes functions that do not complete normally.

## 6. Utility types (`06-utility-types`)

Utility types transform existing types. They are useful for update payloads, public views, and narrowed selections.

```ts
type Chai = { name: string; price: number; isHot: boolean; secret: string };
type ChaiUpdate = Partial<Chai>; // all fields optional
type CompleteOrder = Required<{ name?: string; quantity?: number }>;
type BasicChai = Pick<Chai, "name" | "price">;
type PublicChai = Omit<Chai, "secret">;
```

`Partial<T>` makes properties optional; `Required<T>` makes them required; `Pick<T, K>` selects keys; `Omit<T, K>` removes keys. `Required` only affects compile-time checking; it does not fill in missing runtime properties.

## 7. Asynchronous TypeScript (`07-asynchronous-types`)

The folder currently contains a `tsconfig.json` but no TypeScript source example. Core async patterns are still important: `Promise<T>` describes the eventual result, and `async` functions always return a promise.

```ts
type Tea = { flavor: string };
async function fetchTea(): Promise<Tea> {
  return { flavor: "ginger" };
}

async function showTea() {
  try {
    const tea = await fetchTea();
    console.log(tea.flavor);
  } catch (error: unknown) {
    if (error instanceof Error) console.error(error.message);
  }
}
```

Use `Promise.all` when independent async operations can run concurrently:

```ts
const [menu, stock] = await Promise.all([fetchMenu(), fetchStock()]);
```

## Repository notes to keep in mind

- The shared `tsconfig.json` pattern enables `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`, so values and optional fields may need explicit checks.
- The source contains a few teaching mistakes: for example, the `PublicChai` alias omits a key from a different type than the one being declared; a setter reads itself instead of its backing field; and one async lesson has no source file yet. Treat the corrected examples above as the intended patterns.
- Some examples redeclare names such as `Chai`, `User`, and `makeChai`. They are in separate lesson files/contexts; avoid combining them into one module without renaming.
