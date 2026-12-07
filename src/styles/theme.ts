'use client';

import {ActionIcon, Button, colorsTuple, createTheme, darken, defaultVariantColorsResolver, lighten, rgba, virtualColor} from '@mantine/core';

import {editorialSans, editorialSerif} from './fonts';

const archivalPaper = '#F7F4EE';
const editorialInk = '#141413';
const oxbloodAccent = '#6B2D2C';

export const theme = createTheme({
  colors: {
    'main-color': ['#141413', '#272624', '#3C3A36', '#54504A', '#6D6860', '#878076', '#A39C90', '#BFB8AC', '#D8D0C4', '#F7F4EE'],
    'main-white': colorsTuple(archivalPaper),
    'main-black': colorsTuple(editorialInk),
    'transparent-white': colorsTuple(rgba('#FAF8F4', 0.85)),
    'main-grey': colorsTuple('#736C62'),
    'main-border': colorsTuple('#D8D0C4'),
    'main-accent': colorsTuple(oxbloodAccent),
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
  fontFamily: editorialSans.style.fontFamily,
  headings: {
    fontFamily: editorialSerif.style.fontFamily,
    fontWeight: '400',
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
    ActionIcon: ActionIcon.extend({}),
  },
  variantColorResolver: input => {
    if (input.variant === 'main') {
      return {
        background: editorialInk,
        hover: oxbloodAccent,
        color: archivalPaper,
        border: `1px solid ${editorialInk}`,
        hoverColor: archivalPaper,
      };
    }

    if (input.variant === 'main-inversed') {
      return {
        background: 'transparent',
        hover: editorialInk,
        color: editorialInk,
        border: `1px solid ${editorialInk}`,
        hoverColor: archivalPaper,
      };
    }

    return defaultVariantColorsResolver(input);
  },
});
