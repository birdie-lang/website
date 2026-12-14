---
title: Roadmap
description: What works in the Birdie interpreter and playground, and what’s planned next.
navTitle: Roadmap
section: project
order: 1
---

The [Rust interpreter](https://github.com/birdie-lang/birdie) powers both the terminal REPL and the browser playground.

## Available

- [x] Indentation-aware lexer
- [x] Parser and AST for basic expressions and assignments
- [x] Lists and indexing
- [x] Run `.bd` files and stdin from the command line
- [x] Interactive REPL with source diagnostics
- [x] Integer arithmetic, floor division, and comparisons
- [x] Boolean literals and equality
- [x] Variable assignment and lookup
- [x] Conditional branches
- [x] Function declarations, calls, returns, and recursion
- [x] [Browser playground](/playground) with WebAssembly and clickable source diagnostics

## Next

- [ ] `while` loops
- [ ] `for` loops and indexed iteration
- [ ] Maps and key lookup
- [ ] Static type checking and inference

## Later

- [ ] Strings and characters
- [ ] Stacks
- [ ] Queues
- [ ] Sets
- [ ] Counters
- [ ] Records
- [ ] Optional values
- [ ] Deterministic operation counts
- [ ] Bytecode compiler and VM
- [ ] Language server and editor integration
