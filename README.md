# Devbox

## Ads

`src/components/AdSlot.tsx` holds a fixed space for each ad, so pages never move when one loads. Slots stay hidden until their ad unit ids are set at build time:

| Variable | Where the ad appears |
| --- | --- |
| `VITE_ADSENSE_SLOT_TOOL` | Tool pages, between the tool and its documentation |
| `VITE_ADSENSE_SLOT_GUIDE` | Guides, after the article |

1. In AdSense, create two display ad units (Ads > By ad unit) and copy each `data-ad-slot` number.
2. Add both variables to the hosting project's environment and redeploy.
3. In AdSense, turn off in-page Auto ads for the site. Auto ads insert themselves anywhere in the page, and no reserved space can prevent the jump they cause.
