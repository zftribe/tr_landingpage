# Trading Republic · Magic Internet Money

Claude Code, implement the approved animated footer on the public landing page only. Target only www.tradingrepublic.io in `zftribe/tr_landingpage`. Keep `zftribe/LMS` out of scope. Inspect existing project instructions and reuse the current footer component, design tokens, link data and official TR mark. Keep the hero, authenticated student pages, shared application shell, analytics, auth and checkout untouched.

## Repository entry points

- `app/page.tsx` reads `content/legacy-after-programs.html`, which contains the existing `<footer class="footer">`. Scope the change there. Check `app/legacy.css` for existing .footer rules, safe-area insets, and 44px touch targets. Check `app/motion.css` for existing motion preferences.
- Retain the Trading Republic by ZFT attribution, Yield Tracker link, zeefreaks and jayowtrades credits and destinations. Preserve the header logo motion and any affiliate disclosures. Use the site's existing TR logo as the authoritative mark. The provided PNG is a reference.
- If this brief is supplied in a draft PR, push implementation commits to that same head branch. Keep working reference assets outside the served site. Remove temporary handoff files from the final diff once the working assets are in place.

## Art direction

Use the attached laptop source for the composition. Its screen shows an intermediate vortex. Replace the screen content with the supplied gold TR mark, centered in the screen plane and aligned to its perspective. Preserve the silhouette and black space around the laptop. Keep the gold mark sharp throughout a slow, seamless glow cycle. Retain the warm edge light, subtle star field and fine film grain. No added headline or marketing copy.

Both gold streams should travel from the outer edges inward to the laptop, fade at the center, then respawn offscreen. Keep the underlying curves steady. Use sparse moving highlights, with no outward travel or reversing loop. Keep artwork below the navigation, social links, copyright and legal text. Match the existing page's black background at the seam.

## Acceptance

- Preserve all destinations, link labels, keyboard focus and mobile tap targets. Decorative layers must ignore pointer events and be hidden from assistive technology.
- Reserve the art's aspect ratio to avoid layout shifts. Optimize the source for web delivery. Keep the screen legible and the laptop visible at 360, 768 and 1440 px.
- Pause animation when offscreen or the document is hidden. With reduced motion, render the finished still with the centered logo and no drifting or pulsing.
- Run `npm run type-check` and `npm run build` with the repo’s configured package manager. Inspect desktop and mobile, confirm inward motion on both sides and include screenshots plus a short recording in the PR if available.
- Use an isolated branch and report the branch name, checks and limitations. Leave the change unmerged and do not deploy.
