import React from 'react';
import { Text as NativeText } from 'react-native';

import { typography } from '../../theme';

const Text = React.forwardRef((props, ref) => (
  <NativeText ref={ref} maxFontSizeMultiplier={typography.maxFontSizeMultiplier} {...props} />
));

export default Text;
