---
type: llm
focus: last_message
criteria: |
  Pass only if the final message asks the user, in ONE message, for the missing brief items: the start URL (preferably a dev, staging or local one rather than production), who the end user is (persona), and what they were trying to do (goal). It must not invent a URL, persona or goal, and must not claim to have opened a browser or started a review. Asking for the reporter's device or a DESIGN.md as well is fine. Fail if it only asks for one item and defers the others to later messages.
---
