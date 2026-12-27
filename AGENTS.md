# AGENTS.md

## Project
[1 บรรทัด: ระบบนี้ทำอะไร ให้ใคร] — รายละเอียดดู PROJECT.md

## Commands
- install: `npm ci`
- dev: `npm run dev`
- lint: `npm run lint`
- build: `npm run build`

## Conventions
- ภาษา: TypeScript strict
- ทำงานบน branch แยก แล้วเปิด PR เข้า `main`
- ข้อความ commit ตาม Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`)

## Rules
- ต้องรัน lint และ test ให้ผ่านก่อนเสนอการแก้ไข
- หาก test ไม่ผ่าน ให้แก้ code ห้ามแก้หรือลบ test เพื่อให้ผ่าน
- ห้ามใส่ค่าที่เป็นความลับลงในไฟล์ใด ๆ ให้ใช้ environment variable
- หากการแก้ไขมีขนาดเกินประมาณ 200 บรรทัด ให้หยุดและสอบถามก่อน
- ก่อนเขียน code ของ feature ให้อ่าน `docs/features/[feature]/spec.md`
- หาก code ต้องทำงานต่างจาก spec ให้หยุดและเสนอการแก้ spec ก่อน ห้ามเขียน code ที่ต่างจาก spec โดยไม่แจ้ง
- ห้ามแก้ไฟล์ใน `docs/adr/` หากต้องเปลี่ยนการตัดสินใจ ให้เขียน ADR ฉบับใหม่

## Known mistakes
- (เพิ่มเมื่อ AI ทำผิดเรื่องเดิมซ้ำ 2 ครั้ง)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
