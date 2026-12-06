/** Keeps a drag tracking outside the element; harmless to skip if the browser refuses. */
export function capturePointer(element: Element, pointerId: number) {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // Pointer already released; the drag still works while it stays over the element.
  }
}
