# @slashforms/embed

Put a published [SlashForms](https://slashforms.ai) form on your own site: in the page, as a popup, as a side drawer or behind a floating button. This package is a small typed wrapper around the SlashForms embed script.

SlashForms turns one sentence into a landing page, a form and the follow-up. Build and publish the form there first. Its slug is the last part of its address: `form.slashforms.ai/your-slug`. Embeds are on every plan, including Free.

## Install

```bash
npm install @slashforms/embed
```

## Popup, drawer and floating button

```ts
import { floatingButton, loadSlashForms, on, openPopup } from "@slashforms/embed";

loadSlashForms().then(() => {
  on("submit", (payload) => console.log("submitted", payload));
  floatingButton({ form: "your-slug", text: "Book a place" });

  document.querySelector("#contact")?.addEventListener("click", () => {
    openPopup({ form: "your-slug" });
  });
});
```

Call `loadSlashForms()` before the other functions. Until you do, they do nothing. `openDrawer` works like `openPopup` and slides the form in from the side. `closePopup()` closes whichever is on top.

## In the page

Put this where the form should appear:

```html
<div data-slashforms-form="your-slug"></div>
```

`loadSlashForms()` fills every element that has this attribute. If you add one later, call `scan()`. In React, use [`@slashforms/react`](https://www.npmjs.com/package/@slashforms/react) instead.

If your forms are on your own form domain, pass it: `loadSlashForms("https://forms.example.com")`.

For a form with the Card layout, add `data-mode="card"` and give the element a height. On phones it shows an **Open form** button instead of the form.

## Options

`openPopup`, `openDrawer` and `floatingButton` take these:

| Option | What it does |
| --- | --- |
| `form` | The form's slug. Required. |
| `params` | Sets the form's language or prefills a question by its URL prefill key: `{ lang: "es-ES", email: "name@example.com" }`. |
| `autoClose` | Closes it this many milliseconds after the form is submitted. |
| `keepSession` | Hides the form instead of closing it, so answers are still there if it is opened again. |
| `title` | The frame's title for screen readers. |
| `dataLayer` | Pushes the embed's events to `window.dataLayer`. |
| `origin` | Your form domain, if you didn't give it to `loadSlashForms`. |
| `side` | `"left"` or `"right"`, for a drawer. |
| `variant` | `floatingButton` only: `"drawer"` opens a drawer instead of a popup. |
| `open`, `openValue` | `openPopup` and `openDrawer` only. Opens on its own: `"load"`, `"time"` (seconds, 5 by default), `"scroll"` (percent of the page, 50 by default) or `"exit"`. |
| `showOnce` | With `open`, does that only once per browser. |
| `text`, `color`, `position` | `floatingButton` only. `position` is `"bottom-right"` (default) or `"bottom-left"`. |

## Events

`on(event, callback)` listens for `ready`, `pageChange`, `submit`, `close` and `error`. `error` fires when a form can't load. The `submit` payload has `formId`, `submissionId` and, where the form has them, `referralCode` and `statusUrl`. To stop listening, call `window.SlashForms?.("off", event, callback)`.

## What the embed script reads and keeps

By default it passes the form your page's address, any UTM values and ad click ids in it, and the Google Analytics, Meta and TikTok cookie values on your site. It also keeps, in your site's localStorage for up to 90 days, how a visitor who came from a campaign or another site first and last arrived, and passes that to the form too. A browser that sends Global Privacy Control or Do Not Track gets neither.

To turn this off for every visitor, add the script tag to your HTML yourself. The package finds it and doesn't add a second one. If your forms are on your own domain, use that domain in the `src` and pass it to `loadSlashForms`.

```html
<script async src="https://form.slashforms.ai/embed.js" data-sf-no-store></script>
```

## If the form doesn't show

- **This form can't be embedded here:** add your site under Allowed embed domains, in the form's Access & security settings. Once that list has an entry, only `https` pages can embed the form.
- **Open this form to continue:** the form requires sign-in, which isn't available inside an embed.

## More

- [Embed guide](https://slashforms.ai/docs/platform/embeds)
- Questions: hello@slashforms.ai

MIT licence.
