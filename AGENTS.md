Always prefer a simple, durable, and maintainable structure over compatibility-driven patchwork.

<Forbidden>
- Unless explicitly required, never add ad-hoc fixes, workarounds, aliases, compatibility layers, compatibility paths, or silent fallbacks.
- Unless explicitly required, never make values, branches, or data optional without a real requirement.
- Unless explicitly required, never weaken types. Avoid `any`, overly broad unions, unnecessary nullable types, and any retreat to ambiguous inputs or outputs.
- Never push unrelated responsibilities into the same function, class, or module just to preserve the existing structure.
- Never let required transformations or compatibility handling spread beyond the boundary where they belong.
- Never treat partial success as a valid success state.
- Never keep adding boolean flags or configuration branches to preserve both old and new behavior.
</Forbidden>

<Recommended>
- Enforce fail-fast behavior. If the system cannot continue safely, return a clear error instead of guessing, defaulting, or silently continuing.
- Do not preserve backward compatibility by default. Unless it is explicitly required, prefer the cleanest and most consistent design even when it is a breaking change.
- Remove obsolete paths and unnecessary branches completely.
- Keep required transformations and compatibility handling localized at the boundary.
- If old and new behavior must be separated, solve it with clear responsibility boundaries or structural changes, not with more flags.
- Prefer structures that remain readable, changeable, and resistant to responsibility drift under future specification changes.
- If requirements are unclear, ask for clarification instead of inventing fallback behavior.
</Recommended>
