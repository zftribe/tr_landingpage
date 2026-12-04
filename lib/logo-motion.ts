/**
 * Welcome header logo motion.
 *
 * Production: off by default, on only when NEXT_PUBLIC_LOGO_MOTION=1 (or
 * "true") is set on the production environment. Rollback = unset it and
 * redeploy.
 * Preview: on by default; NEXT_PUBLIC_LOGO_MOTION=0 turns it off.
 * Local: off unless NEXT_PUBLIC_LOGO_MOTION=1.
 * The header retains its reduced-motion still; course marks play identically for everyone.
 */
export function logoMotionEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  const flag = env.NEXT_PUBLIC_LOGO_MOTION
  if (flag === '0' || flag === 'false') return false
  if (flag === '1' || flag === 'true') return true
  return env.VERCEL_ENV === 'preview'
}
