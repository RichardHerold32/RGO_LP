const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Address of the home page, for links from other pages. */
export const homeHref = `${basePath}/`;

/**
 * Link attributes shared by every Register Now button, so they all lead to the same place:
 * the "How to register" section of the home page (the fee is collected at school).
 */
export const registerLinkProps: { href: string } = { href: "#register" };
