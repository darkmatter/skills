---
name: storybook
description: Use when setting up Storybook or writing and verifying mock-driven stories.
---

# Storybook previews

Reuse existing Storybook configuration and nearby story patterns. If Storybook is missing, report the gap without installing anything unless setup is requested. For new setups, use minimal configuration for the project stack and preview a real component story.

- Name stories after situations reviewers need to see. For a search picker, show matching results, no matches, or a failed search with retry when those states exist.
- Render the real component. Supply realistic, repeatable data and mock actions through story args, decorators, or request handlers. Keep mocks out of production code and reset state between stories.
- Expose controls for choices reviewers can explore, such as label length or selection. Restrict options to valid values. Keep callbacks and complex fixtures out of the controls panel.
- Make important transitions easy to replay. For example, have Retry return results after an initial failure. Where supported, use a `play` function to exercise the action and assert what appears.

Open the preview and try the controls and main interaction. Check accessible names, keyboard navigation, and visible focus. Report what worked and what you could not verify.

Follow the existing visual system. Use `darkmatter-design-system` only if none exists. Where applicable, consult `ui-component-architecture` for component boundaries and `shadcn-registry-first` for sourcing.
