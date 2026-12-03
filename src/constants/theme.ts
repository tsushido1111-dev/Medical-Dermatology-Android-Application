export const theme = {
  blue: '#2864F0',
  blueDark: '#174BD0',
  pale: '#E8EEFF',
  pale2: '#F1F4FF',
  background: '#F7F9FF',
  white: '#FFFFFF',
  ink: '#17233F',
  muted: '#8290AA',
  line: '#E5EAF5',
  green: '#21A675',
  red: '#E05252',
  orange: '#F3A33B',
  radius: 16,
  shadow: {
    shadowColor: '#233B78',
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
};

export const colors = {
  ...theme,
  primary: theme.blue,
  primaryDark: theme.blueDark,
  primarySoft: theme.pale,
  coral: theme.orange,
  danger: theme.red,
  dangerSoft: '#FDECEC',
  greenSoft: '#E6F7F1',
};

export const radius = theme.radius;
