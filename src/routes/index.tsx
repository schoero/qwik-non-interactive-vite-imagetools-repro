import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";

import QwikLogo from "./qwik.png?jsx";

export default component$(() => {
  return (
    <>
      <QwikLogo onClick$={() => alert("Welcome to Qwik!")} />
      <div>
        Try clicking on the Qwik logo to see a message.
      </div>
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
