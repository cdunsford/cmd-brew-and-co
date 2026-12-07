"use client";

import { useEffect } from "react";
import "@n8n/chat/style.css";

const WEBHOOK_URL =
  process.env.NEXT_PUBLIC_N8N_CHAT_WEBHOOK_URL ??
  "https://n8n.srv2246125.hstgr.cloud/webhook/21d7bf2d-b79e-49ca-8e50-70ff3ead4eb7/chat";

/**
 * Floating n8n chat window (bottom right). The widget touches `window`,
 * so it is loaded in the browser only, after the page has hydrated.
 */
export function ChatWidget() {
  useEffect(() => {
    let app: { unmount: () => void } | undefined;
    let cancelled = false;

    import("@n8n/chat").then(({ createChat }) => {
      if (cancelled) return;
      app = createChat({
        webhookUrl: WEBHOOK_URL,
        // The widget sends GET by default; the n8n Chat Trigger only answers POST,
        // and if the first (session) request fails the input box never appears.
        webhookConfig: { method: "POST" },
        target: "#n8n-chat",
        mode: "window",
        loadPreviousSession: true,
        showWelcomeScreen: false,
        initialMessages: [
          "Hi, welcome to Brew & Co.",
          "Ask about the menu, opening hours or events.",
        ],
        i18n: {
          en: {
            title: "Brew & Co",
            subtitle: "Questions about the café? Ask here.",
            footer: "",
            getStarted: "New conversation",
            inputPlaceholder: "Type your question",
            closeButtonTooltip: "Close chat",
          },
        },
      });
    });

    return () => {
      cancelled = true;
      app?.unmount();
    };
  }, []);

  return <div id="n8n-chat" />;
}
