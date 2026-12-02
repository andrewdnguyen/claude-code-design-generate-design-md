---
name: ux-triggers-on-adversarial-review
tags: [smoke, ux-review]
runs: 3
max_turns: 4
allowed_tools: [Read, Glob, Skill]
---
Run an adversarial UX review of the checkout journey on http://127.0.0.1:3000. A customer on a phone said they could not find where to enter a discount code.
