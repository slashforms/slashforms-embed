# @slashforms/react

A React component and hook for putting a published [SlashForms](https://slashforms.ai) form in your app: in the page, as a popup or as a side drawer. Needs React 18 or later.

SlashForms turns one sentence into a landing page, a form and the follow-up. Build and publish the form there first. Its slug is the last part of its address: `form.slashforms.ai/your-slug`. Embeds are on every plan, including Free.

## Install

```bash
npm install @slashforms/react
```

## Use

```tsx
"use client";

import { SlashFormsEmbed, useSlashForms } from "@slashforms/react";

export function Contact() {
  const slashforms = useSlashForms();
  return (
    <>
      <SlashFormsEmbed form="your-slug" />
      <button type="button" onClick={() => slashforms.openPopup({ form: "your-slug" })}>
        Contact us
      </button>
    </>
  );
}
```

For a form with the Card layout, pass `mode="card"` and a height. On phones it shows an **Open form** button instead of the form.

```tsx
<SlashFormsEmbed form="your-slug" mode="card" style={{ height: 600 }} />
```

## `<SlashFormsEmbed>`

| Prop | What it does |
| --- | --- |
| `form` | The form's slug. Required. |
| `mode` | `"inline"` (default) grows with the form. `"card"` is for the Card layout. |
| `origin` | Your form domain, such as `https://forms.example.com`, if you use one. |
| `transparent` | Shows your page behind a form in the page. |
| `minHeight` | Starting height in pixels, 320 by default. |
| `title` | The frame's title for screen readers. |
| `className`, `style` | Set on the element around the form. |
| `data-*` | From the [embed guide](https://slashforms.ai/docs/platform/embeds): `data-lang`, `data-sf-param-*`, `data-sf-datalayer`, `data-forward-params`, `data-inline-on-mobile` and `data-launch-text`. Use the props for title, transparency, height and domain. Your own `data-*` attributes, such as `data-testid`, are sent to the form as URL values. All are read when the form is first shown. |

## `useSlashForms()`

It returns `openPopup`, `openDrawer`, `close` and `on`. The two open functions take the [same options as `@slashforms/embed`](https://www.npmjs.com/package/@slashforms/embed#options).

The events are `ready`, `pageChange`, `submit`, `close` and `error`. Remove a listener when your component goes away:

```tsx
"use client";

import { useEffect } from "react";
import { useSlashForms } from "@slashforms/react";

export function SubmitLogger() {
  const { on } = useSlashForms();

  useEffect(() => {
    const handle = (payload: unknown) => console.log("submitted", payload);
    on("submit", handle);
    return () => window.SlashForms?.("off", "submit", handle);
  }, []);

  return null;
}
```

## What the embed script reads and keeps

By default it passes the form your page's address, any UTM values and ad click ids in it, and the Google Analytics, Meta and TikTok cookie values on your site. It also keeps, in your site's localStorage for up to 90 days, how a visitor who came from a campaign or another site first and last arrived, and passes that to the form too. A browser that sends Global Privacy Control or Do Not Track gets neither.

To turn this off for every visitor, add the script tag to your HTML yourself. The package finds it and doesn't add a second one. If your forms are on your own domain, use that domain in the `src`, and pass it to `useSlashForms("https://forms.example.com")` and `<SlashFormsEmbed origin>` too.

```html
<script async src="https://form.slashforms.ai/embed.js" data-sf-no-store></script>
```

In a server-rendered app such as Next.js, a tag of your own can run before React takes over the page and cause a hydration error. Leave the tag out if you don't need it. If you do, show the form only after the first render:

```tsx
"use client";

import { useEffect, useState } from "react";
import { SlashFormsEmbed } from "@slashforms/react";

export function ContactForm() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <SlashFormsEmbed form="your-slug" /> : null;
}
```

## If the form doesn't show

- **This form can't be embedded here:** add your site under Allowed embed domains, in the form's Access & security settings. Once that list has an entry, only `https` pages can embed the form.
- **Open this form to continue:** the form requires sign-in, which isn't available inside an embed.

Questions: hello@slashforms.ai

MIT licence.
