// Jest cannot process `.svg` imports the way Metro does (via
// react-native-svg-transformer), so without this mock any component that
// imports an `.svg` as a React component fails with "Element type is
// invalid". This mock renders a plain `View` in its place so tests can still
// assert on width/height/props passed to the icon.
const React = require('react');
const { View } = require('react-native');

const SvgMock = React.forwardRef((props, ref) => React.createElement(View, { ...props, ref }));
SvgMock.displayName = 'SvgMock';

module.exports = SvgMock;
module.exports.default = SvgMock;
module.exports.ReactComponent = SvgMock;
