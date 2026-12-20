# Community motion preview

This is a separate landing page study for Steph. The supplied patch targets main at a985751. The screenshots were captured on top of #69. Only the community changes belong here. Leave the video, grain, footer and Yield Tracker as they are on main.

From the repository root, apply the reference once on this PR branch.

```sh
ref=docs/design/community-motion
git apply --check "$ref/community.patch" && git apply "$ref/community.patch"
mkdir -p public/republic public/motion
cp "$ref"/assets/rift-*.webp public/republic/
cp "$ref"/assets/community.webp "$ref"/assets/community-stars.svg public/motion/
npm run type-check && npm run build
```

## Visual checks

- Compare Community-1440 and Community-390. The 120 small, gently drifting monochrome photos go behind the headline and video. Keep the centered video play button. Use the supplied sheet once with 15 columns and 8 rows of source images. The sheet includes 40 ZFT Favorites and 80 Rift photos. Preserve the mobile reflow.
- Compare Rift-1440. Ten photos frame “More than a server. A republic.” with subtle scroll and pointer movement. Eight remain on phones.
- Compare Journey-390how. Gold progress follows Explorer, Blueprint and Citizen on scroll, vertically on phones and horizontally on desktop.
- Compare Journey-1440join for the rising horizon above the footer. The star texture has a standalone path so this change works without #69.
- Check reduced motion, keyboard and video interaction, mobile overflow and photo loading. Post screenshots and the preview link for review. Keep the PR in draft.
