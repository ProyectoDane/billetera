import { colors, shadows } from '../theme';

export const bottomButtonContainer = {
  width: '100%',
  paddingHorizontal: 20,
  paddingTop: 20,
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
