// Build-time design tokens. Values are CSS strings; rebuild after editing.
// Keep theme token names identical and check contrast after changing colors.
export default {
  defaultTheme: 'system', // 'system', 'light', or 'dark'; saved visitor choice wins.
  fonts: {
    body: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace"
  },
  sizes: {
    small: '0.8125rem',
    body: '1rem',
    lead: 'clamp(1.125rem, 1rem + 0.5vw, 1.4rem)',
    h1: 'clamp(2.65rem, 1.8rem + 3.6vw, 5.4rem)',
    h2: 'clamp(1.7rem, 1.3rem + 1vw, 2.5rem)',
    h3: '1.25rem'
  },
  layout: {
    width: '74rem',
    readingWidth: '44rem',
    gutter: 'clamp(1.25rem, 4vw, 4rem)',
    sectionSpace: 'clamp(3.5rem, 7vw, 6.5rem)',
    bodyLeading: '1.7',
    headingLeading: '1.08',
    radius: '0.25rem'
  },
  themes: {
    light: {
      background: '#f7f7f2', surface: '#eeefe8', text: '#222c29',
      muted: '#55625c', accent: '#24624e', border: '#cbd1c8'
    },
    dark: {
      background: '#171e1b', surface: '#222c27', text: '#e7ece6',
      muted: '#a7b7ac', accent: '#9bceae', border: '#3c4b42'
    }
  }
};
