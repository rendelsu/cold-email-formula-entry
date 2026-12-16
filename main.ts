process.umask(0o022);
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Fill the blanks, delete the brackets, send:
SUBJECT — pick one:
1. {{firstName}}, one idea for {{company}}
2. {{company}} + {{result in 3-5 words}}?
3. Saw {{trigger}} — quick thought
4. How {{similarCompany}} fixed {{pain}}

Hi {{firstName}},

Saw {{trigger: new hire, launch, expansion}}. Teams at that stage usually hit {{pain: the costly problem}}, and it quietly eats {{cost: hours, deals, budget}} every week.

{{product}} helps {{similarCompany}} {{result: e.g. cut follow-up time 40% in 30 days}} without {{hassle they fear: new hires, migration, long setup}}. Same play could work at {{company}}.

Open to it? Reply "send" and I'll share a 2-minute teardown of exactly how — no call needed.

{{yourName}}
{{role}}, {{product}}

FOLLOW-UP (send day 3):
Hi {{firstName}} — floating this back up. If {{pain}} is on your plate this quarter, the 2-minute teardown shows the fix step by step. Reply "send" and it's yours; reply "no" and I'll close the loop.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, { mode: 0o644 });
