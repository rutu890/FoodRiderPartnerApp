
import { colors } from '../../color';

export const theme = {
  colors,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  radius: {
    sm: 10,
    md: 16,
    lg: 24,
    pill: 999,
  },
  typography: {
    title: 28,
    heading: 22,
    subheading: 18,
    body: 15,
    caption: 12,
  },
  shadow: {
    card: {
      shadowColor: colors.ink,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.07,
      shadowRadius: 14,
      elevation: 3,
    },
  },
};
