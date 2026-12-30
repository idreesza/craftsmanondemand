// The group chat pages, as plain HTML in the Crafty design. public/crafty-groups.js fills them in.
import { shell, esc } from "@/lib/reviews/page";
import { GROUP_LIST, RULES, RULES_AFTER } from "./rooms";

const rules = (open: boolean) =>
  `<details class="gc-rules"${open ? " open" : ""}><summary>Chat rules</summary><ol>${RULES.map(
    ([head, body]) => `<li><b>${esc(head)}.</b> ${esc(body)}</li>`,
  ).join("")}</ol><p class="help">${esc(RULES_AFTER)}</p></details>`;

const roomBox = `<p class="rv-progress" data-room-note></p>
  <ul class="rv-chat" data-messages aria-live="polite"></ul>
  <form class="rv-send" data-send>
    <label class="sr" for="gc-text">Your message</label>
    <textarea id="gc-text" name="text" rows="2" maxlength="600" required placeholder="Write to the group"></textarea>
    <button class="btn btn-orange" type="submit">Send</button>
  </form>
  <p class="help">By posting you agree to follow the chat rules.</p>`;

const script = `<script src="/crafty-groups.js" defer></script>`;

/** A worker's chats, and the one they open. */
export function groupsPage(preview: boolean): Response {
  return shell(
    "Group chats",
    `<section class="wrap narrow rv-own" data-groups>
  ${preview ? '<p class="note">This is the preview. Real chats open after publishing. <a href="/groups/example">Try the example</a>.</p>' : ""}
  <h1 class="serif" data-title>Group chats</h1>
  <p class="help" data-intro>Talk with workers in your trade and area. For signed-up Crafty workers only.</p>
  <ul class="rv-list" data-list></ul>
  <div data-room hidden>
    <p><a href="#">← All your group chats</a></p>
    ${roomBox}
  </div>
  <p class="rv-out" data-out aria-live="polite">One moment…</p>
  ${rules(false)}
</section>${script}`,
  );
}

/** Everything typed here stays in the browser tab: nothing is saved or sent. */
export function examplePage(): Response {
  return shell(
    "Example group chat",
    `<section class="wrap narrow page-head"><p class="note">Example. The messages are made up, and nothing you type is saved or sent.</p></section>
<section class="wrap narrow rv-own" data-groups data-demo="1">
  <h2 class="serif">Which chat would a worker get?</h2>
  <form class="form card-form" data-where>
    <div class="two">
      <label>ZIP code<input name="zip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" value="75201" required></label>
      <label>Trade group<select name="group">${GROUP_LIST.map(
        (g) => `<option value="${g.key}"${g.key === "movers" ? " selected" : ""}>${esc(g.name)}</option>`,
      ).join("")}</select></label>
    </div>
    <button class="btn btn-ghost" type="submit">Show the chat</button>
  </form>
  <h1 class="serif" data-title>Movers, Dallas–Fort Worth</h1>
  <div data-room>${roomBox}</div>
  <p class="rv-out" data-out aria-live="polite"></p>
  <div class="card-form" data-owner hidden>
    <h2 class="serif">What you’d get as the owner</h2>
    <p data-owner-text></p>
    <p class="p-actions"><button type="button" class="btn btn-ghost btn-sm" data-owner-remove>Remove the message</button><button type="button" class="btn btn-orange btn-sm" data-owner-lock>Lock this worker out</button></p>
  </div>
  ${rules(true)}
</section>${script}`,
  );
}
