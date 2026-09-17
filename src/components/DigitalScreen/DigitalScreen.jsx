import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../Header';
import { colors, layout } from '../../theme';

const EDGES = ['bottom', 'left', 'right'];

const DigitalScreen = ({ title, muted = true, children, ...headerProps }) => (
  <SafeAreaView style={muted ? layout.fillMuted : layout.fillSurface} edges={EDGES}>
    <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
    <Header title={title} {...headerProps} />
    {children}
  </SafeAreaView>
);

export default DigitalScreen;
