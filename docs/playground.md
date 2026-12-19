# Playground feasibility

Ura's compiler is C + LLVM 12 → machine code.

There is **no** in-tree WASM/WASI target today.

Options later:
1. Keep recorded outputs (current).
2. Spike a WASI build of the runtime only for tiny examples.
3. Isolated remote runner with hard sandboxing — never unrestricted host exec.

Do not ship a fake Run button.
