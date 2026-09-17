import { StyleSheet } from 'react-native';
import { colors, typography, spacing, radii } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.brandSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.regular,
    lineHeight: 24,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  pinIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  pinDot: {
    width: 48,
    height: 48,
    borderRadius: radii.sm,
    borderWidth: 2,
    borderColor: colors.brand,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinAsterisk: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.display,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    lineHeight: 55,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  errorText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.md,
    fontWeight: typography.weight.regular,
    color: colors.dangerStrong,
    textAlign: 'center',
    marginTop: -25,
    marginBottom: spacing.xxl,
  },
  checkContainer: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  keyboard: {
    width: '100%',
    maxWidth: 300,
    alignSelf: 'center',
  },
  keyboardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  keyButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.brandSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyEmpty: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.transparent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.h2,
    fontWeight: typography.weight.regular,
    color: colors.brand,
  },
  deleteText: {
    fontFamily: typography.fontFamily,
    fontSize: typography.size.h1,
    fontWeight: typography.weight.regular,
    color: colors.brand,
  },
  buttonWrapper: {
    marginTop: spacing.lg,
    width: '100%',
    flexDirection: 'row',
    gap: spacing.md,
  },
});

export default styles;

