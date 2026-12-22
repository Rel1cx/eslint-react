export const baseUrl = process.env.NODE_ENV === "development"
  ? new URL("http://localhost:3000")
  : new URL(process.env["SITE_URL"] ?? "https://eslint-react.xyz");
