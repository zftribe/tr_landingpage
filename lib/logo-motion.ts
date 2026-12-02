/**
 * Welcome header logo motion. Preview only.
 *
 * On for a Vercel preview build, and for a local build that sets
 * NEXT_PUBLIC_LOGO_MOTION=1. A production build stays still even if that
 * variable is set, until George turns this on himself.
 */
export function logoMotionEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  if (env.VERCEL_ENV === 'production') return false
  const flag = env.NEXT_PUBLIC_LOGO_MOTION
  if (flag === '0' || flag === 'false') return false
  if (flag === '1' || flag === 'true') return true
  return env.VERCEL_ENV === 'preview'
}
