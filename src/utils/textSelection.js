/**
 * Utility functions for handling text selection
 */

// Get the currently selected text on the page
export const getSelectedText = () => {
  return window.getSelection ? window.getSelection().toString().trim() : '';
};

// Get the element containing the selection
export const getSelectionContainer = () => {
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    return selection.getRangeAt(0).commonAncestorContainer;
  }
  return null;
};

// Highlight selected text (for visual feedback)
export const highlightSelection = () => {
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const span = document.createElement('span');
    span.style.backgroundColor = 'yellow';
    span.style.padding = '1px';
    
    // Surround the selected content with the highlight span
    range.surroundContents(span);
  }
};

// Remove highlights
export const removeHighlights = () => {
  const highlightedSpans = document.querySelectorAll('span[style*="background-color: yellow"]');
  highlightedSpans.forEach(span => {
    // Extract the content and remove the span element
    const content = span.innerHTML;
    const parent = span.parentNode;
    parent.replaceChild(document.createTextNode(content), span);
  });
};

// Get context around the selected text (for better retrieval)
export const getContextAroundSelection = (contextLength = 100) => {
  const selectedText = getSelectedText();
  if (!selectedText) return null;

  // Get the range of the selection
  const selection = window.getSelection();
  if (selection.rangeCount === 0) return null;

  const range = selection.getRangeAt(0);
  const startContainer = range.startContainer;
  const startOffset = range.startOffset;
  const endContainer = range.endContainer;
  const endOffset = range.endOffset;

  // Get text before the selection
  const beforeRange = document.createRange();
  beforeRange.setStart(startContainer, Math.max(0, startOffset - contextLength));
  beforeRange.setEnd(startContainer, startOffset);
  const beforeText = beforeRange.toString();

  // Get text after the selection
  const afterRange = document.createRange();
  afterRange.setStart(endContainer, endOffset);
  afterRange.setEnd(endContainer, Math.min(endContainer.textContent.length, endOffset + contextLength));
  const afterText = afterRange.toString();

  return {
    before: beforeText,
    selected: selectedText,
    after: afterText,
    fullContext: beforeText + selectedText + afterText
  };
};