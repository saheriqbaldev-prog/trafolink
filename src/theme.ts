import { StyleSheet } from 'react-native';

// Colours and fonts copied from trafolink.pk (css/bootstrap.min.css + css/style.css)
export const colors = {
  primary: '#117586', // --bs-primary (teal)
  dark: '#2B2C2E', // --bs-dark (headings, footer)
  light: '#F9F8F7', // --bs-light (btn-light, form fields)
  body: '#797672', // body text colour (--bs-secondary)
  white: '#FFFFFF',
  navy: '#1a3e7a', // "+22 Years" highlight colour on the home page
  muted: '#999999',
  circle: '#d3d3d3',
  copyright: '#222222',
  border: '#EEEEEE',
  breadcrumb: '#6c757d',
  overlay: 'rgba(0,0,0,0.7)',
};

export const fonts = {
  body: 'Poppins_400Regular',
  bodySemi: 'Poppins_600SemiBold',
  heading: 'Roboto_700Bold',
  display: 'Roboto_800ExtraBold',
};

// Website spacing helpers (Bootstrap rem = 16px; pt-6/pb-6 = 5rem)
export const space = {
  section: 64,
  gutter: 16,
};

export const type = StyleSheet.create({
  display6: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    color: colors.dark,
    textTransform: 'uppercase',
  },
  h1: { fontFamily: fonts.heading, fontSize: 28, lineHeight: 34, color: colors.dark },
  h2: { fontFamily: fonts.heading, fontSize: 25, lineHeight: 30, color: colors.dark },
  h3: { fontFamily: fonts.heading, fontSize: 23, lineHeight: 28, color: colors.dark },
  h4: { fontFamily: fonts.heading, fontSize: 21, lineHeight: 26, color: colors.dark },
  h5: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 24, color: colors.dark },
  h6: { fontFamily: fonts.heading, fontSize: 16, lineHeight: 20, color: colors.dark },
  p: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.body },
  bold: { fontFamily: fonts.bodySemi },
});
