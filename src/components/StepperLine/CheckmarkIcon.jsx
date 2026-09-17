import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../../theme';

const CheckmarkIcon = ({ width = 15, height = 12, color = colors.white }) => (
  <Svg width={width} height={height} viewBox="0 0 15 12" fill="none">
    <Path
      d="M13.3037 0.282079C13.7001 -0.102197 14.3333 -0.09271 14.7177 0.303563C15.102 0.700038 15.0925 1.33322 14.6962 1.71763L4.70209 11.4041L0.291937 6.98227L0.223577 6.9061C-0.0964792 6.5129 -0.0727933 5.93295 0.29389 5.56723C0.660445 5.20193 1.23953 5.1802 1.63178 5.50083L1.70795 5.56919L4.72553 8.59556L13.3037 0.282079Z"
      fill={color}
    />
  </Svg>
);

export default CheckmarkIcon;

