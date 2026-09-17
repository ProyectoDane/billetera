import React from 'react';
import Svg, { Line } from 'react-native-svg';
import { colors } from '../../theme';

const IconClose = ({ width = 24, height = 24, stroke = colors.text }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Line x1="5.5" y1="5.5" x2="18.5" y2="18.5" stroke={stroke} strokeWidth={2} strokeLinecap="round" />
    <Line x1="18.5" y1="5.5" x2="5.5" y2="18.5" stroke={stroke} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export default IconClose;
