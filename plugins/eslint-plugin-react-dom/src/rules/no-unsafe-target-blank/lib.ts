import { isString } from "@local/eff";

/**
 * Check if a value appears to be an external link.
 * Any absolute URL with a scheme (ex: 'https://', 'mailto:') or a protocol-relative
 * URL (ex: '//example.com') is considered external.
 * @param value The value to check
 * @returns Whether the value represents an external link
 */
export function isExternalLinkLike(value: unknown): boolean {
  if (!isString(value)) return false;

  return value.startsWith("https://") || /^(?:\w+:|\/\/)/u.test(value);
}

/**
 * Check if a target prop value is the `_blank` keyword.
 * Browsers match the keyword ASCII case-insensitively, so `_BLANK` also opens a new tab.
 * @param value The target prop value to check
 * @returns Whether the target value opens the link in a new browsing context
 */
export function isTargetBlank(value: unknown): boolean {
  return isString(value) && value.toLowerCase() === "_blank";
}

/**
 * Check if a rel prop value contains the necessary security attributes.
 * At minimum, it should contain "noreferrer", or "noopener" when `allowReferrer` is enabled.
 * Like browsers, the value is read as ASCII case-insensitive link types separated by whitespace.
 * @param value The rel prop value to check
 * @param allowReferrer Whether "noopener" alone is considered secure
 * @returns Whether the rel value is considered secure
 */
export function isSafeRel(value: unknown, allowReferrer: boolean): boolean {
  if (!isString(value)) return false;

  const linkTypes = new Set(value.toLowerCase().split(/[\t\n\f\r ]+/u));
  if (linkTypes.has("noreferrer")) return true;

  return allowReferrer && linkTypes.has("noopener");
}
