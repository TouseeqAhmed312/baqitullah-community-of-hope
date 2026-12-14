// DEMO admin access only. This check runs in the browser and is NOT secure.
// Override with VITE_ADMIN_DEMO_USER / VITE_ADMIN_DEMO_PASSWORD. Replace with real sign-in before handling real donor data.
export const adminDemo = {
  username: import.meta.env["VITE_ADMIN_DEMO_USER"] || "demo-admin",
  password: import.meta.env["VITE_ADMIN_DEMO_PASSWORD"] || "demo-1234",
};
