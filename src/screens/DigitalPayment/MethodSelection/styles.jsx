import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.regular,
    color: colors.text,
    lineHeight: 24,
    textAlign: 'left',
    marginTop: 25,
    marginBottom: 25,
    paddingHorizontal: 22,
  },
  methodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 22,
    gap: 16,
    justifyContent: 'center',
  },
  methodCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    width: 150,
    height: 169,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodCardDisabled: {
    opacity: 0.5,
  },
  comingSoonBadge: {
    fontSize: typography.size.xs,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.medium,
    color: colors.textMuted,
    letterSpacing: 0.3,
  },
  methodContent: {
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 57,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternContainer: {
    gap: 12,
  },
  patternRow: {
    flexDirection: 'row',
    gap: 12,
  },
  patternDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: colors.brand,
  },
  methodTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weight.medium,
    color: colors.brand,
    lineHeight: 24,
    paddingHorizontal: 8,
  },
});

export default styles;
