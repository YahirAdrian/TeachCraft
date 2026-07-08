# Contracts: UI Redesign

This directory contains the contracts introduced by the UI Redesign feature. Because the redesign is a presentation-layer change, the contracts here describe the **visual and behavior contracts** for shared design-system components, the new layouts, and the asset import contract.

The existing API contracts from the project foundation (`/specs/001-project-foundation/contracts/`) are **unchanged** and remain authoritative for backend interactions.

## Files

- `design-system.md` — Visual and behavior contracts for the design-system primitives (Button, Input, Card, Pill, etc.).
- `layouts.md` — Contracts for the new layouts (`PublicLayout`, `AuthLayout`, `DashboardLayout`).
- `assets.md` — Asset import contract describing how every icon and brand asset is referenced from its own file.
