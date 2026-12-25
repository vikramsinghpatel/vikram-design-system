/**
 * Scroll only the popup's own scroll container to reveal an active option.
 * Browser-managed scrolling may also move the document or unrelated ancestors.
 */
export function scrollWithinContainer(container: HTMLElement | null, target: HTMLElement | null) {
  if (!container || !target) return;

  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();

  if (targetRect.top < containerRect.top) {
    container.scrollTop -= containerRect.top - targetRect.top;
  } else if (targetRect.bottom > containerRect.bottom) {
    container.scrollTop += targetRect.bottom - containerRect.bottom;
  }
}
