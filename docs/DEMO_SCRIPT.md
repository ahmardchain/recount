# Demo script

Under two minutes. AI voiceover is fine. Point-of-view can stay on the official Even Hub simulator plus the shop page, then cut to the live Notion row and the owner’s Telegram. Say on camera that this is the simulator, not a G2 headset. Do not type tokens or open `.env` on camera.

Target length: about 1 minute 50 seconds. Speak at a steady pace; trim a pause rather than a step.

## 0:00 – 0:12 · Problem and pitch

Wide shot of a short aisle, or the shop page beside a case of bottles. A clipboard is in the way.

Voice: “A worker still counts with a clipboard. Both hands leave the box, and the owner hears about the shortage late. Recount puts the aisle on the glasses, writes each confirmed count to Notion, and sends the owner a Telegram report.”

## 0:12 – 0:40 · Connect the shop

Open the shop page, click **Connect this shop**, or go to `?connect=1`. Hold on the status row, then scroll the six steps. Do not paste secrets on this page. If live mode is already on, the status should read Notion live and Telegram live.

Voice: “The shop connects once, on the server. This screen never holds a token. First, create a Notion internal integration and share one page with it. Those values go on the server as NOTION_TOKEN and NOTION_PARENT_PAGE_ID. Seed creates the Shop Inventory database. Then create a Telegram bot with BotFather, and take the owner’s chat id: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID. Set RECOUNT_MODE=live and restart. When this screen says Notion live and Telegram live, the shop is connected.”

## 0:40 – 1:05 · Ring count, then confirm

Cut to the official Even Hub simulator, already on Aisle B. The card shows shelf B3, Coke 50cl, expected 24, count 24.

Voice: “This is the official simulator, not a headset. The ring stays on my hand. I don’t put the box down.”

Scroll the ring down three times: 23, 22, 21. Tap. The confirm card reads `21 (-3 SHORT)`. Tap again. Let the three-second undo pass.

Voice: “Twenty-one. I’m short three. Tap to look, tap to save.”

## 1:05 – 1:22 · Say the next one

Next card: Water 75cl, expected 40. Hold the ring and say “thirty-eight, one damaged.” If the live microphone is unreliable, queue that transcript from the shop page and hold the ring to pull it; say so if you do. The confirm card shows 38, −2 short, 1 damaged. Tap to save.

Voice: “Or I just say it. The count still waits for a tap before it is written.”

## 1:22 – 1:32 · Match, skip, send

Milk is correct. Tap, tap, let the undo pass. Oats: double-tap to skip. The summary reads 3 counted, variance −5. Tap once.

Voice: “Milk matches. I’ll come back to the oats. One tap sends the aisle.”

## 1:32 – 1:45 · The Notion row and the owner’s phone

Cut to the Shop Inventory database in Notion. The Coke row shows Actual 21 and Variance −3, with the time and the counter’s name. Then cut to the owner’s Telegram: a shortage-first alert, then the aisle `.xlsx`.

Voice: “The Coke row in Notion already shows twenty-one, short three. On her phone, the shortage arrives first, then the aisle spreadsheet.”

End on the glasses card: `REPORT SENT`.

## 1:45 – 1:55 · Close

Voice: “Even AI can talk on the glasses. It cannot write this count back to the shop’s Notion row, or send the owner the shortage and the aisle spreadsheet on Telegram.”

Hold the last frame on the Telegram message or the Notion row.
