# Claude Code review · Trading Republic welcome footer

Review the implementation in a separate Claude session. Compare the draft branch with its base in zftribe/tr_landingpage. Report findings in severity order with file and line references. Do not merge or deploy.

1. Verify the diff only affects the welcome footer, its local motion and required assets. Check for duplicate footers or changes to header animation, tracking, prices, links, attribution or disclosures.
2. Compare desktop and mobile screenshots. Verify the TR mark sits on the laptop screen in perspective with no visible vortex. Check the loop boundary and watch highlights from both edges converge on the laptop.
3. Check keyboard traversal, focus visibility, link hit areas, screen reader output, safe areas, reduced motion, background tabs and offscreen rendering.
4. Confirm the type check and production build. Record any missing evidence and residual risk. Request fixes for blockers, then recheck those changes.
