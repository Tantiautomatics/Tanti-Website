# Scroll Position Restoration Implementation

## Overview

This implementation provides reliable scroll position restoration when users navigate back/forward using browser navigation or in-app navigation. The scroll position is saved before route changes and restored on back/forward navigation.

## Features

✅ **Saves scroll position before route change**  
✅ **Restores scroll position on back/forward navigation**  
✅ **Uses sessionStorage (not localStorage)**  
✅ **Handles browser back/forward correctly**  
✅ **Does not affect normal forward navigation**  
✅ **Works smoothly without flicker**  
✅ **Compatible with Next.js App Router**

## Implementation Details

### Core Components

1. **`lib/useScrollRestoration.ts`** - Main scroll restoration hook
   - Detects back/forward navigation using `popstate` events
   - Saves scroll position to sessionStorage before navigation
   - Restores scroll position on back/forward navigation
   - Handles hash anchors (#section) correctly

2. **`hooks/useLinkScrollSave.ts`** - Additional hook for Link clicks
   - Intercepts Next.js Link component clicks
   - Saves scroll position before navigation starts
   - Ensures position is saved even with programmatic navigation

3. **`app/providers/ScrollRestorationProvider.tsx`** - Provider component
   - Wraps the app and enables scroll restoration
   - Already included in `app/layout.tsx`

### How It Works

#### 1. Saving Scroll Position

Scroll position is saved in multiple scenarios:

- **On scroll**: Debounced saves (150ms delay) to sessionStorage
- **Before navigation**: Immediate save when:
  - User clicks a Link component
  - Browser back/forward button is pressed
  - Programmatic navigation occurs
- **On page unload**: Saves when page is hidden or closed

**Storage Format:**
```javascript
sessionStorage.setItem(`scroll:${pathname}${search}`, scrollY)
```

#### 2. Detecting Back/Forward Navigation

The system uses multiple methods to detect back/forward navigation:

1. **Performance Navigation API**: Checks `performance.getEntriesByType("navigation")[0].type === "back_forward"`
2. **PopState Event**: Listens for `popstate` events (browser back/forward)
3. **Navigation History**: Tracks navigation history to detect back navigation

#### 3. Restoring Scroll Position

When back/forward navigation is detected:

1. **Immediate restore**: Scrolls to saved position immediately
2. **After layout**: Restores again after `requestAnimationFrame` (handles layout shifts)
3. **After content load**: Final restore after 100-150ms (handles dynamic content)

**Restoration only happens on:**
- Browser back button
- Browser forward button
- PopState events

**Restoration does NOT happen on:**
- Normal forward navigation (clicking links)
- Direct URL entry
- Page refresh

### Storage Strategy

- **Uses sessionStorage**: Data is cleared when browser tab closes
- **Key format**: `scroll:${pathname}${search}`
- **Example**: `scroll:/products/controls?category=lighting`
- **Debounced writes**: Prevents excessive storage writes during scrolling

### Browser Compatibility

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## Usage

The scroll restoration is **automatically enabled** for all pages via `ScrollRestorationProvider` in `app/layout.tsx`.

### Disable for Specific Pages

If you need to disable scroll restoration for a specific page:

```tsx
// app/some-page/layout.tsx
import ScrollRestorationProvider from "@/app/providers/ScrollRestorationProvider";

export default function SomePageLayout({ children }) {
  return (
    <ScrollRestorationProvider disabled={true}>
      {children}
    </ScrollRestorationProvider>
  );
}
```

### Manual Scroll Save

If you need to manually save scroll position:

```tsx
import { rememberScroll } from "@/hooks/useScrollRestore";

function MyComponent() {
  const handleClick = () => {
    rememberScroll(); // Save current scroll position
    router.push('/other-page');
  };
}
```

## Testing

### Test Cases

1. **Forward Navigation**
   - Navigate to page A, scroll down
   - Click link to page B
   - ✅ Page B should start at top (no restoration)

2. **Back Navigation**
   - Navigate to page A, scroll down
   - Click link to page B
   - Press browser back button
   - ✅ Page A should restore to previous scroll position

3. **Forward Navigation After Back**
   - Navigate A → B → C
   - Press back to B
   - Press forward to C
   - ✅ Page C should restore to previous scroll position

4. **Hash Anchors**
   - Navigate to `/page#section`
   - ✅ Should scroll to #section (not saved position)

5. **Query Parameters**
   - Navigate to `/search?q=test`, scroll down
   - Navigate to `/search?q=other`
   - Press back
   - ✅ Should restore scroll position for `/search?q=test`

## Configuration

### Debounce Delay

Default: 150ms

To change:
```tsx
<ScrollRestorationProvider>
  {/* Uses default 150ms */}
</ScrollRestorationProvider>
```

Or in the hook:
```tsx
useScrollRestoration({ debounceDelay: 200 });
```

### Storage Key Prefix

Default: `"scroll:"`

Defined in `lib/useScrollRestoration.ts`:
```typescript
const STORAGE_PREFIX = "scroll:";
```

## Troubleshooting

### Scroll position not restoring

1. **Check sessionStorage**: Open DevTools → Application → Session Storage
   - Look for keys starting with `scroll:`
   - Verify values are being saved

2. **Check navigation type**: 
   - Back/forward navigation should trigger `popstate` event
   - Normal navigation should NOT restore scroll

3. **Check console**: Look for any errors in browser console

### Scroll position restoring incorrectly

1. **Hash anchors**: If URL has `#section`, it will scroll to anchor instead of saved position
2. **Dynamic content**: Content that loads after page render may cause scroll position to be off
   - The system tries multiple restore attempts to handle this

### Performance issues

- Debouncing prevents excessive writes during scrolling
- Only saves positions > 0 (not at top of page)
- Cleans up old navigation history (keeps last 50 entries)

## Files Modified

- ✅ `lib/useScrollRestoration.ts` - Enhanced with better back/forward detection
- ✅ `hooks/useLinkScrollSave.ts` - New hook for Link click interception
- ✅ `app/providers/ScrollRestorationProvider.tsx` - Updated to include Link save hook
- ✅ `app/layout.tsx` - Already includes ScrollRestorationProvider

## Next.js Configuration

The Next.js config has `scrollRestoration: false` in experimental settings, which is correct - we're handling scroll restoration manually for better control.

## Browser API Used

- `history.scrollRestoration = "manual"` - Disables browser's default scroll restoration
- `window.addEventListener("popstate")` - Detects browser back/forward
- `performance.getEntriesByType("navigation")` - Detects navigation type
- `sessionStorage` - Stores scroll positions
- `history.pushState` / `history.replaceState` - Intercepted for navigation detection
