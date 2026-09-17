import { colors, shadows, spacing } from '../theme';

export const bottomButtonContainer = {
  width: '100%',
  paddingHorizontal: spacing.xl,
  paddingTop: spacing.xl,
  marginTop: 10,
  borderTopEndRadius: 10,
  borderTopStartRadius: 10,
  paddingBottom: 120,
  backgroundColor: colors.white,
  display: 'flex',
  justifyContent: 'center',
  // flex: 1,
  // alignSelf: "flex-end",
  flexBasis: 80,
  flexGrow: 0,
  flexShrink: 1,
  ...shadows.sm,
};
