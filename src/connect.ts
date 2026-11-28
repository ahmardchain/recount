import { getHealth, type Health } from "./api"

export function mountConnect(): void {
  const app = document.querySelector("#app")
  if (!app) throw new Error("Missing #app")
  app.innerHTML = `
    <header class="top">
      <div>
        <p class="eyebrow">Even G2 · shop setup</p>
        <h1>Connect this shop</h1>
      </div>
      <p class="mode"><a href="./">Back to the shop</a></p>
    </header>
    <p class="lede">Tokens stay on the Recount server. This page never asks for one, and the glasses never see one.</p>
    <section>
      <h2>Status of this server</h2>
      <p class="fine" id="connect-status">Checking the server.</p>
      <dl class="status-list">
        <div>
          <dt>Mode</dt>
          <dd id="status-mode">…</dd>
        </div>
        <div>
          <dt>Notion</dt>
          <dd id="status-notion">…</dd>
        </div>
        <div>
          <dt>Telegram</dt>
          <dd id="status-telegram">…</dd>
        </div>
        <div>
          <dt>Speech parser</dt>
          <dd id="status-parser">…</dd>
        </div>
      </dl>
    </section>
    <section>
      <h2>How to connect</h2>
      <p class="fine">Do this once for the shop. Paste values into the server environment, not into this page. Start with a copy of <code>.env.example</code>.</p>
      <ol class="steps">
        <li>
          <h3>Create a Notion integration</h3>
          <p>In Notion, open <a href="https://www.notion.so/my-integrations" rel="noreferrer">My integrations</a> and create an internal integration. Copy the secret. That value is <code>NOTION_TOKEN</code>. Do not use Google (or other) OAuth. The Even Hub WebView cannot complete it.</p>
        </li>
        <li>
          <h3>Share one parent page</h3>
          <p>Share a Notion page with that integration. The page id is <code>NOTION_PARENT_PAGE_ID</code>.</p>
        </li>
        <li>
          <h3>Create the inventory database</h3>
          <p>Put those two values on the server and run <code>npm run seed</code>, or start with <code>RECOUNT_MODE=live</code>. Seed creates a <strong>Shop Inventory</strong> database and prints <code>NOTION_DATABASE_ID</code>. Paste that id into the server environment before the next start, so a restart does not create a second database. If the database already exists, set <code>NOTION_DATABASE_ID</code> directly and you can skip the parent page.</p>
        </li>
        <li>
          <h3>Create a Telegram bot</h3>
          <p>In Telegram, message <a href="https://t.me/BotFather" rel="noreferrer">@BotFather</a>, create a bot, and copy the token. That value is <code>TELEGRAM_BOT_TOKEN</code>.</p>
        </li>
        <li>
          <h3>Use the owner’s chat</h3>
          <p>Start a chat with the bot, or add it to the owner’s chat. That chat id is <code>TELEGRAM_CHAT_ID</code>. A live aisle report is one <code>sendMessage</code>, then one <code>.xlsx</code> via <code>sendDocument</code>, to this chat only.</p>
        </li>
        <li>
          <h3>Turn live mode on</h3>
          <p>Set <code>RECOUNT_MODE=live</code> and restart the server. When the status above reads Notion live and Telegram live, the shop is connected. Confirmed counts write to the Notion row. The aisle report goes to Telegram. Nothing is written or sent without a confirm tap on the glasses.</p>
        </li>
      </ol>
    </section>
    <section>
      <h2>Optional speech model</h2>
      <p class="fine">Leave these unset and the server parses transcripts itself (whole numbers, “twelve”, “two boxes of six”). A model key is only needed for a provider-shaped parse, or for speech-to-text on a WAV.</p>
      <ul class="plain">
        <li><code>LLM_API_KEY</code></li>
        <li><code>LLM_BASE_URL</code> (default <code>https://api.openai.com/v1</code>)</li>
        <li><code>LLM_MODEL</code> (default <code>gpt-4o-mini</code>)</li>
        <li><code>LLM_STT_MODEL</code> (default <code>whisper-1</code>)</li>
      </ul>
    </section>
  `

  void refresh()
  setInterval(() => {
    void refresh()
  }, 2000)
}

async function refresh(): Promise<void> {
  const note = document.querySelector("#connect-status")
  try {
    const health = await getHealth()
    if (note) note.textContent = "This is the server this page is talking to. It does not list secrets."
    setText("#status-mode", health.mode === "live" ? "Live" : "Mock")
    setText("#status-notion", health.notion === "notion" ? "Live" : "Not connected (sample shop)")
    setText("#status-telegram", health.telegram === "telegram" ? "Live" : "Not connected (local outbox)")
    setText("#status-parser", parserLabel(health))
  } catch {
    if (note) note.textContent = "Could not reach the Recount server."
    setText("#status-mode", "Unreachable")
    setText("#status-notion", "Unreachable")
    setText("#status-telegram", "Unreachable")
    setText("#status-parser", "Unreachable")
  }
}

function parserLabel(health: Health): string {
  if (health.parser === "llm") return "Model"
  if (health.stt === "whisper") return "Built-in, with speech-to-text"
  return "Built-in regex"
}

function setText(selector: string, text: string): void {
  const node = document.querySelector(selector)
  if (node) node.textContent = text
}
