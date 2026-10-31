import React from 'react';
import { StyleSheet, View } from 'react-native';

const ZERO_INSETS = { top: 0, right: 0, bottom: 0, left: 0 };

// Model a modal window's measurements separately from the enclosing screen.
export default function mockModalSafeArea() {
  const mock = require('react-native-safe-area-context/jest/mock').default;
  let modalInsets = ZERO_INSETS;

  return {
    ...mock,
    setMockModalInsets: (insets) => {
      modalInsets = { ...ZERO_INSETS, ...insets };
    },
    SafeAreaProvider: ({ children }) => (
      <mock.SafeAreaInsetsContext.Provider value={modalInsets}>
        {children}
      </mock.SafeAreaInsetsContext.Provider>
    ),
    SafeAreaView: React.forwardRef(
      ({ children, edges = ['top', 'right', 'bottom', 'left'], style, ...props }, ref) => {
        const insets = React.useContext(mock.SafeAreaInsetsContext) ?? ZERO_INSETS;
        const base = StyleSheet.flatten(style) ?? {};
        const padding = {};

        for (const edge of edges) {
          const name = `padding${edge[0].toUpperCase()}${edge.slice(1)}`;
          const axis = edge === 'top' || edge === 'bottom' ? 'paddingVertical' : 'paddingHorizontal';
          padding[name] = (base[name] ?? base[axis] ?? base.padding ?? 0) + insets[edge];
        }

        return (
          <View {...props} ref={ref} style={[style, padding]}>
            {children}
          </View>
        );
      },
    ),
  };
}
