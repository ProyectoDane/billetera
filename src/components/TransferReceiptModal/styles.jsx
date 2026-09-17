import { StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

export default StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    overflow: 'hidden',
  },
  logo: {
    width: 120,
    height: 40,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.brand,
    textAlign: 'center',
    marginBottom: 16,
  },
  row: {
    marginBottom: 10,
  },
  rowLabel: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    color: colors.textMuted,
  },
  rowValue: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 12,
  },
  watermarkWrapper: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  watermarkText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.bold,
    color: colors.danger,
    textAlign: 'center',
    lineHeight: 16,
  },
  closeButtonWrapper: {
    marginTop: 20,
  },
});
