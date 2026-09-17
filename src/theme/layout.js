import { StyleSheet } from 'react-native';

import { colors } from './colors';

export const layout = StyleSheet.create({
  fill: {
    flex: 1,
  },
  fillSurface: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  fillMuted: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
  },
  row: {
    flexDirection: 'row',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fillCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  absoluteTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
