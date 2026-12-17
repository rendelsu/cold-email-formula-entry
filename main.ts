import { mkdirSync, writeFileSync } from "node:fs";

const text = `COLD EMAIL FORMULA (copy, swap brackets, send)

Subjects (pick 1):
1. {{firstName}}, quick idea for {{company}}?
2. Saw {{trigger}} — worth a look?
3. {{peerCompany}} cut {{pain}} by {{result}}
4. 2-min teardown for {{company}}?

Hi {{firstName}},

Saw {{trigger: e.g. you hired 3 reps / launched X}}. Teams like yours usually hit {{pain: e.g. replies stall after touch 1}}, which costs {{cost: e.g. pipeline each week}}.

{{product}} helps {{peerType}} get {{result: e.g. 30% more replies}} without {{hassle: e.g. new tools or extra headcount}}. Proof: {{proof: e.g. one-line case result}}.

Open to a 2-minute teardown of one email you send now? Reply "send" and I'll return it rewritten — no call, no deck.

— {{yourName}}, {{company}}

Follow-up Day 3: {{firstName}}, floating this up — want the teardown, or should I close the loop?
Breakup Day 7: I'll assume timing's off. Reply "later" and I'll check back next quarter; no reply = no more emails.
`;

if (text.length < 1 || text.length > 1000) {
  throw new Error("entry.txt must be 1-1000 characters, got " + text.length);
}

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, { mode: 0o644 });
