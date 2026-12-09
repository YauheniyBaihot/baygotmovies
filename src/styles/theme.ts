'use client';

import {
  ActionIcon,
  Anchor,
  Button,
  CSSVariablesResolver,
  Menu,
  Text,
  TextInput,
  Textarea,
  Title,
  colorsTuple,
  createTheme,
  darken,
  defaultVariantColorsResolver,
  lighten,
  rgba,
  virtualColor,
} from '@mantine/core';

const archivalPaper = '#F7F4EE';
const editorialInk = '#141413';
const editorialIvory = '#F2EDE4';
const oxbloodAccent = '#6B2D2C';
const champagneAccent = '#D4A574';

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    '--mag-max-width': '92rem',
    '--mag-champagne': '#c9a66b',
    '--mag-champagne-light': '#e5c898',
    '--mag-cinema-bg': '#141413',
    '--mag-cinema-card-bg': '#1e1d1b',
    '--mag-on-media': '#f7f4ee',
    '--mag-on-media-elevated': '#faf8f4',
    '--mag-on-media-soft': 'rgb(247 244 238 / 88%)',
    '--mag-on-media-muted': 'rgb(247 244 238 / 74%)',
    '--mag-on-media-subtle': 'rgb(247 244 238 / 36%)',
    '--mag-on-media-rule': 'rgb(247 244 238 / 22%)',
    '--mag-on-media-rule-soft': 'rgb(247 244 238 / 14%)',
    '--mag-on-media-rule-strong': 'rgb(247 244 238 / 65%)',
    '--mag-on-media-ink': '#141413',
    '--mag-on-media-surface': 'rgb(20 20 19 / 32%)',
    '--mag-on-media-scrim-top': 'rgb(14 13 12 / 64%)',
    '--mag-on-media-scrim-mid': 'rgb(14 13 12 / 18%)',
    '--mag-on-media-scrim-low': 'rgb(14 13 12 / 8%)',
    '--mag-on-media-scrim-bottom': 'rgb(14 13 12 / 74%)',
    '--mag-on-media-scrim-radial': 'rgb(14 13 12 / 58%)',
    '--mag-on-media-text-shadow': '0 2px 18px rgb(14 13 12 / 48%)',
    '--mag-on-media-vignette': 'rgb(20 20 19 / 34%)',
    '--mag-play-border': 'rgb(250 248 244 / 75%)',
    '--mag-play-bg': 'rgb(20 20 19 / 38%)',
  },
  light: {
    '--mag-paper': '#f7f4ee',
    '--mag-paper-elevated': '#faf8f4',
    '--mag-paper-muted': '#efece4',
    '--mag-ink': '#141413',
    '--mag-ink-soft': '#4a4640',
    '--mag-ink-muted': '#736c62',
    '--mag-rule': '#d8d0c4',
    '--mag-rule-strong': '#b8afa2',
    '--mag-accent': '#6b2d2c',
    '--mag-accent-hover': '#52201f',
    '--mag-error': '#9e2a2b',
    '--mag-button-bg': '#141413',
    '--mag-button-color': '#f7f4ee',
    '--mag-button-border': '#141413',
    '--mag-button-hover-bg': '#6b2d2c',
    '--mag-button-hover-color': '#f7f4ee',
    '--mag-button-inv-color': '#141413',
    '--mag-button-inv-border': '#141413',
    '--mag-button-inv-hover-bg': '#141413',
    '--mag-button-inv-hover-color': '#f7f4ee',
    '--mag-card-shadow': '0 10px 28px rgb(20 20 19 / 12%)',
    '--mag-card-shadow-hover': '0 22px 52px rgb(20 20 19 / 24%), 0 0 32px rgb(201 166 107 / 30%), 0 0 14px rgb(107 45 44 / 16%)',
    '--mag-card-border-hover': 'rgb(201 166 107 / 82%)',
    '--mag-play-hover-bg': 'rgb(107 45 44 / 85%)',
    '--mantine-color-body': '#f7f4ee',
    '--mantine-color-text': '#141413',
    '--mantine-color-dimmed': '#736c62',
    '--mantine-color-placeholder': '#736c62',
  },
  dark: {
    '--mag-paper': '#11100f',
    '--mag-paper-elevated': '#181614',
    '--mag-paper-muted': '#201d1a',
    '--mag-ink': '#f2ede4',
    '--mag-ink-soft': '#c9c1b4',
    '--mag-ink-muted': '#9a9184',
    '--mag-rule': '#332e29',
    '--mag-rule-strong': '#4d453d',
    '--mag-accent': '#d4a574',
    '--mag-accent-hover': '#e5c199',
    '--mag-error': '#e07a78',
    '--mag-button-bg': '#f2ede4',
    '--mag-button-color': '#11100f',
    '--mag-button-border': '#f2ede4',
    '--mag-button-hover-bg': '#d4a574',
    '--mag-button-hover-color': '#11100f',
    '--mag-button-inv-color': '#f2ede4',
    '--mag-button-inv-border': '#4d453d',
    '--mag-button-inv-hover-bg': '#f2ede4',
    '--mag-button-inv-hover-color': '#11100f',
    '--mag-card-shadow': '0 12px 32px rgb(0 0 0 / 45%)',
    '--mag-card-shadow-hover': '0 24px 56px rgb(0 0 0 / 62%), 0 0 36px rgb(212 165 116 / 24%), 0 0 16px rgb(201 123 120 / 16%)',
    '--mag-card-border-hover': 'rgb(212 165 116 / 75%)',
    '--mag-play-hover-bg': 'rgb(212 165 116 / 88%)',
    '--mantine-color-body': '#11100f',
    '--mantine-color-text': '#f2ede4',
    '--mantine-color-dimmed': '#9a9184',
    '--mantine-color-placeholder': '#9a9184',
  },
});

export const theme = createTheme({
  colors: {
    'main-color': ['#141413', '#272624', '#3C3A36', '#54504A', '#6D6860', '#878076', '#A39C90', '#BFB8AC', '#D8D0C4', '#F7F4EE'],
    'main-white': colorsTuple(archivalPaper),
    'main-black': colorsTuple(editorialInk),
    'editorial-ivory': colorsTuple(editorialIvory),
    'transparent-white': colorsTuple(rgba('#FAF8F4', 0.9)),
    'muted-light': colorsTuple('#736C62'),
    'muted-dark': colorsTuple('#9A9184'),
    'accent-light': colorsTuple(oxbloodAccent),
    'accent-dark': colorsTuple(champagneAccent),
    'main-grey': virtualColor({
      name: 'main-grey',
      light: 'muted-light',
      dark: 'muted-dark',
    }),
    'editorial-ink': virtualColor({
      name: 'editorial-ink',
      light: 'main-black',
      dark: 'editorial-ivory',
    }),
    'main-accent': virtualColor({
      name: 'main-accent',
      light: 'accent-light',
      dark: 'accent-dark',
    }),
    'main-white-hover': colorsTuple(darken(archivalPaper, 0.06)),
    'main-black-hover': colorsTuple(lighten(editorialInk, 0.14)),
    'main-button': virtualColor({
      name: 'main-button',
      dark: 'main-black',
      light: 'main-white',
    }),
    'main-button-hover': virtualColor({
      name: 'main-button-hover',
      dark: 'main-black-hover',
      light: 'main-white-hover',
    }),
    'main-button-inversed': virtualColor({
      name: 'main-button-inversed',
      light: 'main-black',
      dark: 'main-white',
    }),
    'main-button-inversed-hover': virtualColor({
      name: 'main-button-inversed-hover',
      light: 'main-black-hover',
      dark: 'main-white-hover',
    }),
  },
  defaultRadius: 0,
  black: editorialInk,
  white: archivalPaper,
  primaryColor: 'main-color',
  fontFamily: 'var(--font-editorial-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontSizes: {
    xs: '0.6875rem',
    sm: '0.8125rem',
    md: '0.9375rem',
    lg: '1.0625rem',
    xl: '1.25rem',
  },
  lineHeights: {
    xs: '1.4',
    sm: '1.5',
    md: '1.6',
    lg: '1.6',
    xl: '1.5',
  },
  headings: {
    fontFamily: 'var(--font-editorial-serif), Georgia, "Times New Roman", serif',
    fontWeight: '400',
    textWrap: 'balance',
    sizes: {
      h1: {fontSize: 'clamp(2.5rem, 4.4vw, 4.75rem)', lineHeight: '1.04'},
      h2: {fontSize: 'clamp(2.25rem, 3.8vw, 3.75rem)', lineHeight: '1.05'},
      h3: {fontSize: 'clamp(1.5rem, 2.2vw, 2.25rem)', lineHeight: '1.18'},
      h4: {fontSize: 'clamp(1.25rem, 1.55vw, 1.625rem)', lineHeight: '1.22'},
      h5: {fontSize: '1.125rem', lineHeight: '1.3'},
      h6: {fontSize: '0.875rem', lineHeight: '1.4'},
    },
  },
  components: {
    Button: Button.extend({
      defaultProps: {
        size: 'md',
        variant: 'main',
      },
      styles: {
        root: {
          height: 'var(--app-button-height)',
          fontWeight: 500,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          borderRadius: 0,
          paddingInline: '1.5rem',
          transition: 'background-color 200ms ease, color 200ms ease, border-color 200ms ease',
        },
      },
    }),
    Title: Title.extend({
      styles: {
        root: {
          fontWeight: 400,
        },
      },
    }),
    Text: Text.extend({
      styles: {
        root: {
          lineHeight: 1.6,
        },
      },
    }),
    Anchor: Anchor.extend({
      styles: {
        root: {
          color: 'var(--mag-ink)',
          transition: 'color 180ms ease',
        },
      },
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        root: {
          transition: 'color 180ms ease, opacity 180ms ease, background-color 180ms ease, border-color 180ms ease',
        },
      },
    }),
    TextInput: TextInput.extend({
      defaultProps: {
        size: 'md',
        variant: 'unstyled',
        radius: 0,
      },
      styles: {
        label: {
          fontSize: '0.6875rem',
          fontWeight: 600,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--mag-ink-muted)',
          marginBottom: '0.35rem',
        },
        input: {
          borderBottom: '1px solid var(--mag-rule-strong)',
          borderRadius: 0,
          backgroundColor: 'transparent',
          color: 'var(--mag-ink)',
          fontSize: '0.9375rem',
          paddingBlock: '0.625rem',
          paddingInline: 0,
          transition: 'border-color 180ms ease',
        },
        error: {
          fontSize: '0.75rem',
          color: 'var(--mag-error)',
          marginTop: '0.375rem',
          letterSpacing: '0.02em',
        },
      },
    }),
    Textarea: Textarea.extend({
      defaultProps: {
        size: 'md',
        variant: 'unstyled',
        radius: 0,
      },
      styles: {
        label: {
          fontSize: '0.6875rem',
          fontWeight: 600,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--mag-ink-muted)',
          marginBottom: '0.35rem',
        },
        input: {
          borderBottom: '1px solid var(--mag-rule-strong)',
          borderRadius: 0,
          backgroundColor: 'transparent',
          color: 'var(--mag-ink)',
          fontSize: '0.9375rem',
          lineHeight: 1.65,
          paddingBlock: '0.625rem',
          paddingInline: 0,
          transition: 'border-color 180ms ease',
        },
        error: {
          fontSize: '0.75rem',
          color: 'var(--mag-error)',
          marginTop: '0.375rem',
          letterSpacing: '0.02em',
        },
      },
    }),
    Menu: Menu.extend({
      styles: {
        dropdown: {
          backgroundColor: 'var(--mag-paper-elevated)',
          border: '1px solid var(--mag-rule-strong)',
          borderRadius: 0,
        },
      },
    }),
  },
  variantColorResolver: input => {
    if (input.variant === 'main') {
      return {
        background: 'var(--mag-button-bg)',
        hover: 'var(--mag-button-hover-bg)',
        color: 'var(--mag-button-color)',
        border: '1px solid var(--mag-button-border)',
        hoverColor: 'var(--mag-button-hover-color)',
      };
    }

    if (input.variant === 'main-inversed') {
      return {
        background: 'transparent',
        hover: 'var(--mag-button-inv-hover-bg)',
        color: 'var(--mag-button-inv-color)',
        border: '1px solid var(--mag-button-inv-border)',
        hoverColor: 'var(--mag-button-inv-hover-color)',
      };
    }

    return defaultVariantColorsResolver(input);
  },
});
