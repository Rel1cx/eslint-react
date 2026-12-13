# immutability IMPL–SPEC Diff Report

## Verification metadata

- **IMPL**: `immutability.ts` + `collect.ts` + `effects.ts` + `origins.ts` + `helpers.ts` (ESLint AST rule)
- **SPEC**: `immutability.spec.md` (React Compiler `ValidateNoFreezingKnownMutableFunctions`)
- **Implementation commit**: `e7654667e1026fafe4cc7fd8ff8e50b0b3d8e043`
- **React commit**: `7c6ac13e19fef500b7f669a16bbd01ecc95965ca`
- **Last verified**: `2026-10-12`
- **React package**: `compiler/packages/babel-plugin-react-compiler`
- **Implementation sources/tests**:
  - `immutability.ts` (rule orchestration and reporting)
  - `collect.ts` (AST fact collection for mutations and freeze sinks)
  - `effects.ts` (mutable-function inference, direct-mutation inference, mutable-hook exemption)
  - `origins.ts` (variable origin resolution, frozen-origin classification, ref-like chain detection, function-node resolution)
  - `helpers.ts` (constants and naming heuristics)
  - `immutability.spec.ts`
- **React sources/fixtures**:
  - `src/Validation/ValidateNoFreezingKnownMutableFunctions.ts`
  - `src/Entrypoint/Pipeline.ts`
  - `src/HIR/Environment.ts`
  - `src/__tests__/fixtures/compiler/error.invalid-pass-mutable-function-as-prop.{js,expect.md}`
  - `src/__tests__/fixtures/compiler/error.invalid-hook-function-argument-mutates-local-variable.{js,expect.md}`
  - `src/__tests__/fixtures/compiler/error.invalid-return-mutable-function-from-hook.{js,expect.md}`
  - `src/__tests__/fixtures/compiler/error.invalid-update-expression-context-variable-in-effect.{js,expect.md}`

> Scope: this report compares the validation behavior implemented by this rule with the compiler pass described by the local SPEC. The compiler pass consumes HIR operands that have already been assigned `Freeze` effects; it does not itself decide which JSX or hook syntax receives those effects. Therefore, syntax-specific sink omissions below are confirmed IMPL boundaries, but their exact compiler behavior also depends on upstream HIR/effect inference.

> Upstream configuration note: `Environment.ts` defines `validateNoFreezingKnownMutableFunctions` with a default of `false`, but at the verified commit `Pipeline.ts` invokes `validateNoFreezingKnownMutableFunctions(hir)` unconditionally whenever `env.enableValidations` is active. No other source read of that configuration field was found. This records the current source wiring only; it does not infer historical intent or broader user-visible behavior.

## 1. Summary

| Area                         | Alignment                       | Main difference                                                                                         |
| ---------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Mutable-function model       | Same goal                       | SPEC consumes inferred aliasing effects; IMPL infers from selected AST mutation syntax                  |
| Captured variables           | Aligned for resolvable bindings | IMPL excludes unresolved globals and global/module-scope bindings                                       |
| Transitive nested closures   | Covered                         | IMPL walks lexical ancestors; SPEC propagates mutation effects                                          |
| Function aliases             | Partial                         | IMPL follows variable-declarator initializer chains only                                                |
| Mutation targets             | Partial                         | IMPL follows identifier initializer aliases, but not assignments or member storage                      |
| Freeze sinks                 | Core forms covered              | IMPL collects only direct JSX attributes, non-spread hook arguments, and direct hook return expressions |
| Ref exception                | Heuristic approximation         | Names and aliased `useRef()` initializers replace the SPEC's type-based check                           |
| Diagnostics                  | Same two locations              | IMPL emits two ESLint problems instead of one diagnostic with two details                               |
| Direct props/state mutations | Not covered by SPEC             | IMPL deliberately extends the SPEC with a direct-mutation layer; see §7                                 |

Overall, the IMPL matches the SPEC's three principal use cases, but it is a syntax- and naming-based approximation rather than an effect-equivalent implementation. It additionally implements a direct props/state mutation layer that is a deliberate extension beyond the SPEC (see §7).

## 2. Detection model

### SPEC

The compiler pass operates on HIR after aliasing-effect inference:

1. A `FunctionExpression` becomes known-mutable when its inferred `Mutate` or `MutateTransitive` effect targets a function-context value that is not ref-like.
2. Known mutation effects propagate through `LoadLocal`, `StoreLocal`, and nested function effects.
3. A diagnostic is produced when a known-mutable function reaches an operand with `Effect.Freeze`.
4. Standalone conditional effects (`MutateConditionally` and `MutateTransitiveConditionally`) do not create known-mutable functions, although they can propagate an already-known mutation.
5. Since React commit `d0a776cde3fc` (2026-09-11), update expressions (`x++`, `--x`) on captured (context) values also produce a `Mutate` effect, so a function whose only context mutation is an update expression is now known-mutable. Previously update expressions produced only a `Create` effect and this pass could not flag them.

### IMPL

The ESLint rule performs one AST traversal and defers correlation until `Program:exit`:

1. It collects selected syntactic mutation sites and direct sink expressions.
2. For each mutation, it resolves the root identifier through variable-declarator initializer aliases and walks outward through enclosing functions.
3. Global/module origins are discarded. Each function before a local origin's declaring function is marked as mutating a capture. This naturally marks outer functions when the mutation is nested inside arbitrarily deep inline closures.
4. Each sink is resolved to a function and checked against the mutable-function map.

The mutable-function map stores one representative mutation per function. In the IMPL this is the first collected mutation in source traversal order; later captured-variable mutations in the same function do not produce additional diagnostics for that sink. The compiler pass likewise associates a known function value with one representative mutation effect, though the selected effect is determined by effect-inference order rather than ESLint AST traversal.

## 3. Mutation recognition

| Mutation form                                             | IMPL behavior                                                                                            |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Captured identifier assignment (`x = value`, `x += 1`)    | Detected                                                                                                 |
| Captured identifier update (`x++`, `--x`)                 | Detected                                                                                                 |
| Member assignment/update (`x.foo = value`, `x[0]++`)      | Detected from the root identifier                                                                        |
| Member deletion (`delete x.foo`)                          | Detected from the root identifier                                                                        |
| Receiver method (`push`, `set`, `add`, etc.)              | Detected when in `KNOWN_MUTATING_METHODS`, unless the receiver originates from a recognized mutable hook |
| Write through an external mutable store                   | Ignored when the root originates from a recognized store hook                                            |
| Computed property (`cache["set"](...)`)                   | Ignored; computed member callees are not statically resolved                                             |
| Optional-chain receiver (`cache?.set(...)`)               | Detected                                                                                                 |
| Conditional syntactic mutation (`if (cond) x++`)          | Treated as definite                                                                                      |
| Ordinary function call (`mutate(x)`, `fn()`)              | Not treated as a mutation                                                                                |
| Receiver without a root identifier (`getItems().push(1)`) | Ignored                                                                                                  |
| Unresolvable/implicit-global root                         | Ignored                                                                                                  |

Important precision differences:

- **No type-driven method effects**: matching method names are treated as mutating regardless of receiver type, so a custom `obj.push()` is a false positive. A name- and initializer-provenance-based exception treats every write through a value — mutating-method call, member assignment, update, and deletion — as non-mutating when the receiver originates from `useHistory()`, `useNavigate()`, `useNavigation()`, `useRouter()`, `useWorld()` (the `KNOWN_MUTATING_HOOKS` set), or a hook matching the `additionalMutableHooks` setting; variable-declarator aliases are followed. Reassignment of the binding itself remains a mutation. Hook recognition is textual rather than import-aware, so same-named custom hooks can cause false negatives, and the exception covers every binding declared from such a call, including sibling elements of a destructuring pattern. Mutators absent from `KNOWN_MUTATING_METHODS` are missed.
- **Initializer-only mutation-target alias propagation**: identifier aliases declared with an initializer are traced to their origin, including aliases created inside the callback. Assignment aliases (`let alias; alias = cache`), destructuring, member storage, and subsequent writes to an initialized alias are not modeled.
- **No call-effect propagation**: a wrapper such as `() => fn()` is not marked mutable merely because `fn` is known-mutable. The SPEC can represent this through inferred transitive effects.
- **Conditional over-approximation**: the IMPL has no equivalent of conditional aliasing effects, so any recognized mutation syntax is considered definite even when control-flow conditional.
- **Global/context boundary**: unresolved globals and bindings whose origin is declared in global/module scope are ignored, matching the SPEC's function-context boundary.

## 4. Function resolution and freeze sinks

### Function resolution

`resolveToFunctionNode()` accepts:

- inline function expressions;
- function declarations referenced by identifier;
- recursive chains of variable-declarator initializers, including `const`, `let`, or `var` aliases;
- expressions wrapped by supported TypeScript/chain wrappers through `Extract.unwrap()`.

It does not resolve:

- assignment aliases created after declaration (`let fn2; fn2 = fn;`);
- member storage (`obj.fn`, including `{ fn }`);
- functions returned by calls (`makeFn()`);
- functions wrapped in arrays, objects, or other expressions.

Resolution routes through `@eslint-react/var`'s `resolveOrigin`; destructured bindings resolve to their declarator's initializer.

Nested-closure propagation is separate from alias resolution: a syntactic mutation in a nested function marks each lexical ancestor up to the function that declares the mutated root.

### Sink collection

| Sink          | IMPL collection boundary                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| JSX prop      | Every `JSXAttribute` whose value is a non-empty `JSXExpressionContainer`; host and custom elements are treated alike |
| Hook argument | Every non-spread argument of a call matched by `core.isHookCall`                                                     |
| Hook return   | Each direct explicit or implicit return expression collected for a hook definition                                   |

Hook names follow `isHookName`: exactly `use`, or `use` followed by an uppercase letter or digit. Member calls such as `React.useEffect(fn)` are included; names such as `useful` are not.

Hook return collection is naming-based. It covers named function declarations and function expressions/arrows whose resolved function ID is hook-like. Returns from nested non-hook functions are associated with those nested functions, not with the outer hook.

Confirmed IMPL sink omissions:

- JSX spread attributes (`<Foo {...{ fn }} />`);
- JSX children expression containers (`<Foo>{fn}</Foo>`);
- spread hook arguments (`useHook(...fns)`);
- returned wrappers (`return { fn }`, `return [fn]`, and similar forms).

The local SPEC describes JSX props, hook arguments, and hook returns at a semantic level. Whether each omitted syntax shape receives a `Freeze` effect in the compiler is determined before `ValidateNoFreezingKnownMutableFunctions` and is not established by this validation pass alone.

## 5. Ref exception

The SPEC exempts mutations using `isRefOrRefLikeMutableType`, which is type-based.

The IMPL uses two non-type-based checks:

1. **Name heuristic**: `ref` or any case-sensitive name ending in `Ref`, at any identifier/property segment in a member chain.
2. **Initializer provenance check**: for member-based mutations, follow identifier-only variable-declarator aliases and exempt the root when the chain originates from a bare or namespaced `useRef()` call.

Consequences:

- `props.myRef.current = value` is exempt by name.
- `const mounted = useRef(false); mounted.current = true` is exempt by initializer.
- `const timerRef = { current: 0 }` is also exempt, causing a deliberate false negative.
- `myref.current = value` is not exempt because matching is case-sensitive.
- `const alias = mounted; alias.current = true` is exempt when `mounted` originates from `useRef()`.
- Hooks listed in the `additionalRefHooks` shared setting are honored by the initializer provenance check.
- Assignment aliases, subsequent writes, destructured refs, and unnamed ref-like props are not modeled unless the naming heuristic happens to match.
- Direct identifier assignment/update uses only the name heuristic; the `useRef()` initializer check is applied to member-chain mutation paths.

## 6. Diagnostics

The SPEC emits one compiler diagnostic per frozen usage, with:

- the top-level reason and description;
- one detail at the freeze/usage location;
- one detail at the representative mutation location.

The IMPL emits two independent ESLint reports per sink:

- `indirect-mutation` at the sink expression;
- `mutation-site` at the representative mutation expression.

Identical sink expression nodes are deduplicated, so the same sink node never produces duplicate usage reports.

This preserves both locations but changes problem counts and grouping. If the same mutable function is used at two sinks, the IMPL emits four reports: two usage reports and two mutation reports at the same mutation location. The SPEC's reason (`Cannot modify local variables after render completes`) is not emitted as an ESLint message; `meta.docs.description` only provides a general rule description.

## 7. Deliberate extensions beyond the SPEC

Since 2026-09, the IMPL includes a second detection layer (`inferDirectMutations` in `effects.ts`, with origin classification in `origins.ts`) that has no counterpart in `ValidateNoFreezingKnownMutableFunctions`. It was added for <https://github.com/Rel1cx/eslint-react/issues/1941> to cover mutation shapes the compiler pass deliberately leaves to other validations:

- **Direct mutation of props/state**: a member assignment, destructuring assignment target (`({ a: props.x } = value)`), `for...in`/`for...of` loop target without a declaration, update, deletion, or mutating method call is reported at the mutation site (messageId `direct-mutation`) when the mutated root identifier resolves — through the same identifier-initializer alias tracing used for mutation targets — to a component's first parameter (props, including destructured bindings) or to element 0 of a `useState`-like/`useReducer` array-pattern destructuring. Plain rebinding of such a frozen binding (`x = v`, `x++`, `for (x of ...)`) is reported as well; rebinding an iterator or shallow-copy binding stays allowed, since it discards no shared value. Since <https://github.com/Rel1cx/eslint-react/issues/1995>, rebinding classification folds identifier-initializer aliases only through destructured bindings (`const { error } = props`): rebinding a plain alias (`let current = error; current = ...`, including `for`/`while` loop forms) discards only the local alias and stays allowed, matching upstream `react-hooks/immutability`, while member writes through an alias (`current.message = ...`) keep folding to the frozen origin. This applies regardless of whether the mutation sits inside a function that reaches a freeze sink; mutation nodes already reported through a sink are not reported twice.
- **Shallow copies**: a variable initialized by an object/array literal that spreads a props/state value (`const copy = { ...state }`, `const copy = [...state]`) is classified as a shallow copy. Mutations through it are only reported when the mutated object lies at least one member access below the copy's root (`copy[k].x = v`, `copy.x.push(1)`), because the copy's own top-level slots (`copy.x = v`, `copy.push(1)`) are new values. Spread arguments that are not plain identifiers are not traced.
- **`for...of` iterator variables**: added for <https://github.com/Rel1cx/eslint-react/issues/1764>. A variable declared on the left side of a `for...of` statement (`for (const item of items)`), including bindings inside a destructured pattern, is bound to each element of the iterated collection, so when the right side resolves through its root identifier to a frozen origin (props, state, or a shallow copy of either), the iterator variable is treated as immutable. Member-expression collections (`for (const item of props.items)`) are traced to their root (`props`). Unlike a shallow copy's top-level slots, the iterator _is_ the shared element, so every member mutation through it is reported. Nested iterators classify recursively: `for (const sub of item.children)` is covered when `item` is itself a frozen iterator. `for...in` loops, right sides without a root identifier (`for (const x of getItems())`), and reassignment of the iterator binding (`item = ...`) are not covered.

The upstream compiler has the same shallow-copy blind spot in its mutation validation (reported as <https://github.com/react/react/issues/37316>); this layer closes the gap locally rather than mirroring it.

Known boundaries of this extension:

- ~~Binding reassignments (`x = v`) are not treated as direct mutations of props/state.~~ Fixed: rebinding a props/state binding is now reported; iterator and shallow-copy rebinding remains allowed.
- State is recognized only at index 0 of an array-pattern destructuring; a binding of the whole tuple is not classified.
- Ref exemptions (naming heuristic and `useRef()` provenance) apply to this layer exactly as to the sink-based one.
- Component detection for props parameters is heuristic (`isFunctionComponentDefinition`); parameters of hooks and non-component functions are not treated as props.

## 8. Test coverage notes

`immutability.spec.ts` pins the IMPL behavior for:

- the three core sink categories;
- assignment, update, delete, member, optional-chain, and allow-listed method mutations, plus the computed-property non-resolution boundary;
- recursive function initializer aliases and nested lexical closures;
- conditional mutations, module-scope exclusion, initializer mutation aliases, and first-mutation selection;
- ref naming, aliased `useRef()` initializer behavior, and the `additionalRefHooks` shared setting;
- external-store write exemptions for values initialized by `useHistory()`, `useNavigate()`, `useNavigation()`, `useRouter()`, `useWorld()`, or a hook matching `additionalMutableHooks`, including variable-declarator alias coverage and the destructuring-position boundary;
- unsupported assignment aliases, member/call wrappers, indirect calls, non-identifier roots, unresolved globals, and omitted sink shapes;
- direct mutations of props (plain and destructured parameters), `useState`/`useReducer` state values, namespaced and settings-configured state hooks, identifier aliases of state, and nested mutations through object/array shallow copies, including the copy's own top-level writes, setter-index, shadowing, deep-copy, and non-component-parameter exclusions;
- mutations on `for...of` iterator variables whose iterated collection is props, state, a declarator alias of either, a member expression rooted in either, or a shallow copy of either, including destructured iterator bindings, nested iterators (`for (const sub of item.children)`), and mutating method calls on the iterator, plus the `for...in`, root-identifier-less right side, iterator-binding reassignment, local collection, and non-component-parameter exclusions.

The sink-related tests establish ESLint-rule boundaries only. They do not independently prove how the compiler frontend assigns aliasing or `Freeze` effects to every corresponding JavaScript syntax shape.
