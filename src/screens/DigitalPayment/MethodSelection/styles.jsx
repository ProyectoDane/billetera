import { StyleSheet } from 'react-native';
import { colors, typography } from '../../../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#0c0c0c',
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
    backgroundColor: '#ffffff',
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
    fontSize: 10,
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#7c7c7c',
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
    backgroundColor: colors.primaryBrand,
  },
  methodTitle: {
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily,
    fontWeight: '500',
    color: colors.primaryBrand,
    lineHeight: 24,
    paddingHorizontal: 8,
  },
});

export default styles;
