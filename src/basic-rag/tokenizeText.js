export function tokenizeText(text) {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}
