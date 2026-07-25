import db from './db'

interface BetaSignupInput {
  name: string
  email: string
  apps: string[]
  message?: string
}

const insertStmt = db.prepare(`
  INSERT OR IGNORE INTO beta_signups (name, email, apps, message)
  VALUES (@name, @email, @apps, @message)
`)

export function saveBetaSignup(data: BetaSignupInput): void {
  insertStmt.run({
    name: data.name,
    email: data.email,
    apps: JSON.stringify(data.apps),
    message: data.message ?? null,
  })
}
