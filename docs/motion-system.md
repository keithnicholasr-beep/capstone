# Motion system

Carbon distinguishes productive feedback from expressive moments: https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview. SentinelAI adapts that principle with its own timings. W3C reduced-motion guidance is https://www.w3.org/WAI/WCAG22/Techniques/css/C39.

The implementation uses no additional animation library. motion.css defines 180ms control feedback, 280ms sidebar resizing, 260ms page entrance and 480ms section entrance with cubic-bezier(.2,.8,.2,1). These are project choices, not quoted Carbon presets. Page content moves 4px and fades from 0.8 opacity; the shell does not remount. The page key in App.jsx changes with the pathname.

Reveal.jsx observes each section at a 0.1 visibility threshold. It adds is-visible once, then disconnects its IntersectionObserver. Content is never hidden before observation. The cleanup disconnects on unmount. Its 8px entrance is appropriate for lower Overview sections and investigation evidence. Timeline items use the same entrance with 45ms stagger based on --order. Critical values are present immediately.

TrafficChart.jsx uses Recharts' 600ms initial area animation when reduced is false. Values come from ten-minute sums of byte_count, never random data or live polling. No count-up numbers are used. The scroll-rule below recent alerts uses CSS view-timeline when supported, scaling a nonessential divider from 0.7 to 1. Unsupported browsers display the static rule. No scroll listener, pinning or scroll hijacking is involved.

App.jsx reads matchMedia and combines the OS preference with the stored local preference using logical OR. HTML data-reduced disables CSS animation and transitions; the effective value also disables Recharts animation. An OS request cannot be overridden to allow more movement. Preference write failures produce a visible session-only notice.

To extend motion: add the page normally first; import Reveal around one noncritical section; verify it remains visible with CSS animation disabled; reuse --motion-reveal rather than introducing another duration; test keyboard navigation and reduced motion; avoid wrapping tables row by row. To disable one effect, remove its Reveal wrapper or animation class. To globally shorten feedback, edit the token once. Check actual laptop performance before adding effects.
