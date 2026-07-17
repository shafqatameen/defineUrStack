/**
 * Environment variable validation.
 * Import this at the top of any server-side module that needs env vars.
 * The app will fail fast with a clear error if required vars are missing.
 */

function getRequiredEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(
      `❌ Missing required environment variable: ${name}. ` +
      `Please add it to your .env file.`
    )
  }
  return value
}

export const env = {
  DATABASE_URL: getRequiredEnv('DATABASE_URL'),
  OPENROUTER_API_KEY: getRequiredEnv('OPENROUTER_API_KEY'),
}
