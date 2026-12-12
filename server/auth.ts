import crypto from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

export const ADMIN_COOKIE_NAME = 'vss_admin_token'

function getJwtSecret(): string {
  return process.env.JWT_SECRET || 'vss-kassanda-dev-jwt-secret-change-in-production'
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'victory-admin-2027'
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword()
  const hashA = crypto.createHash('sha256').update(candidate).digest()
  const hashB = crypto.createHash('sha256').update(expected).digest()
  return crypto.timingSafeEqual(hashA, hashB)
}

export function signAdminToken(): string {
  return jwt.sign({ role: 'admin', school: 'victory-ss-kassanda' }, getJwtSecret(), {
    algorithm: 'HS256',
    expiresIn: '12h'
  })
}

export function verifyAdminToken(token: string): boolean {
  try {
    const decoded = jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] }) as { role?: string }
    return decoded?.role === 'admin'
  } catch {
    return false
  }
}

export function setAdminCookie(res: Response, token: string): void {
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 12 * 60 * 60 * 1000,
    path: '/'
  })
}

export function clearAdminCookie(res: Response): void {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  })
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined
  const authHeader = req.headers.authorization
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined
  const token = cookieToken || bearerToken

  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ success: false, message: 'Unauthorized. Please sign in as administrator.' })
    return
  }

  next()
}
