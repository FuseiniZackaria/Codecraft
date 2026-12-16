// Lets any button on the page open the quote form with a service already
// chosen. The Contact form listens for this event.
export const QUOTE_EVENT = "codecraft:quote";

export function openQuoteForm(service) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: { service } }));
  const form = document.getElementById("contact");
  if (form) form.scrollIntoView({ behavior: "smooth" });
}
