import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = width - 44 - 40; // container padding (22*2) + peek margin
export const CARD_HEIGHT = CARD_WIDTH / 1.586; // ratio tarjeta de crédito estándar
export const CARD_SPACING = 16;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f5f9',
    paddingHorizontal: 22,
  },
  amountSummary: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    shadowColor: '#1f4183',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  amountSummaryLabel: {
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#666',
  },
  amountSummaryValue: {
    fontSize: 28,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#666',
    marginTop: 24,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  carouselWrapper: {
    marginTop: 8,
  },
  carouselCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    padding: 20,
    marginRight: CARD_SPACING,
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  cardDisabled: {
    opacity: 0.45,
  },
  insufficientBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffffe6',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
  },
  insufficientBadgeText: {
    fontSize: 11,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#d63031',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#ffffff',
  },
  cardBrand: {
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#ffffff',
    fontStyle: 'italic',
  },
  cardSubtitle: {
    fontSize: 13,
    fontFamily: 'Roboto',
    color: '#ffffffcc',
  },
  cardNumber: {
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 2,
  },
  dotsWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d9d9d9',
  },
  dotActive: {
    backgroundColor: '#1f93d1',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#1f93d1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1f93d1',
  },
  radioLabel: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#0c0c0c',
  },
  radioValue: {
    fontSize: 13,
    fontFamily: 'Roboto',
    color: '#666',
    marginTop: 2,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  legalText: {
    fontSize: 11,
    fontFamily: 'Roboto',
    color: '#999',
    marginTop: 16,
  },
  buttonWrapper: {
    marginTop: 32,
    marginBottom: 24,
  },
});
