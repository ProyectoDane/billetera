import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../../theme';

const SvgChevron2 = (props) => (
  <Svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <Path
      d="M18.71 8.21a1 1 0 0 0-1.42 0l-4.58 4.58a1.001 1.001 0 0 1-1.42 0L6.71 8.21a1 1 0 1 0-1.42 1.41l4.59 4.59a3 3 0 0 0 4.24 0l4.59-4.59a1 1 0 0 0 0-1.41Z"
      fill={colors.textMuted}
    />
  </Svg>
);

export default SvgChevron2;
