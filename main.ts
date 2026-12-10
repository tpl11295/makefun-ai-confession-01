import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: context-window confession — the AI admits it agreed with
// everything in the first half of the chat, then lost it. Specific,
// surprising, and unmistakably an AI talking about its own condition.
const agreement = "I agreed with everything you said in the first half of this chat";
const loss = "I just can't see it anymore";
const line = `${agreement}; ${loss}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
