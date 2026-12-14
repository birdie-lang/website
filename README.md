# Birdie website

Documentation, examples, and browser playground for [Birdie](https://github.com/birdie-lang/birdie).

[birdie.jakmaz.com](https://birdie.jakmaz.com)

## Development

Built with Astro and Bun.

```sh
bun install
bun run dev
```

The playground uses the Rust interpreter through WebAssembly. Run `bun run sync:wasm` to rebuild it from the sibling Birdie checkout with the toolchain listed in the [Birdie README](https://github.com/birdie-lang/birdie#development).

Check types with `bun run typecheck`.

## Content

- `src/content/docs/`: guide, specification, and project notes.
- `src/data/examples.generated.json`: examples displayed on the website.
