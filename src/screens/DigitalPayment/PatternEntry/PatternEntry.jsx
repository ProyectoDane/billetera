import React, {useRef, useState} from 'react';
import {View, Text, StatusBar, Dimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useSharedValue, runOnJS} from 'react-native-reanimated';
import Svg, {Circle, Line} from 'react-native-svg';
import Header from '../../../components/Header';
import ActionButton from '../../../components/ActionButton';
import LockIcon from '../../../../assets/v2-raw/fi-rs-lock.svg';
import styles from './styles';
const gridSize = 3;
const dotRadius = 24;
const touchHitPadding = 6;
const initialTouchPadding = 12;
const enforceAdjacency = true;
const screenWidth = Dimensions.get('window').width;
const gridSizePx = Math.min(screenWidth - 64, 240);
const spacing = Math.max((gridSizePx - dotRadius * 2 * gridSize) / (gridSize - 1), 8);
const PatternEntry = ({navigation}) => {
  const [pattern, setPattern] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastTouch, setLastTouch] = useState(null);
  const [hoveredDot, setHoveredDot] = useState(-1);
  const [hoverAllowed, setHoverAllowed] = useState(true);
  const maxPatternLength = 9;
  const dotPositions = Array.from({length: gridSize * gridSize}, (_, i) => {
    const row = Math.floor(i / gridSize);
    const col = i % gridSize;
    return {
      x: col * (dotRadius * 2 + spacing) + dotRadius,
      y: row * (dotRadius * 2 + spacing) + dotRadius,
    };
  });
  const containerRef = useRef(null);
  const containerX = useSharedValue(0);
  const containerY = useSharedValue(0);
  const lastFound = useSharedValue(-1);
  const lastSelected = useSharedValue(-1);
  const lastSharedX = useSharedValue(-1);
  const lastSharedY = useSharedValue(-1);
  const moveCounter = useSharedValue(0);
  const startPattern = (idx) => setPattern([idx]);
  const pushDot = (idx) =>
    setPattern((prev) => (prev.includes(idx) || prev.length >= maxPatternLength ? prev : [...prev, idx]));
  const gesture = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => {
      'worklet';
      const pageX = e.absoluteX;
      const pageY = e.absoluteY;
      const locationX = typeof e.x === 'number' && isFinite(e.x) ? e.x : pageX - containerX.value;
      const locationY = typeof e.y === 'number' && isFinite(e.y) ? e.y : pageY - containerY.value;
      if (!isFinite(locationX) || !isFinite(locationY)) return;
      if (!isFinite(locationX) || !isFinite(locationY)) return;
      const dotDiameter = dotRadius * 2;
      let found = -1;
      for (let i = 0; i < gridSize * gridSize; i++) {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        const cx = col * (dotDiameter + spacing) + dotRadius;
        const cy = row * (dotDiameter + spacing) + dotRadius;
        const dx = locationX - cx;
        const dy = locationY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hitRadius = dotRadius + (lastSelected.value === -1 ? initialTouchPadding : touchHitPadding);
        let intersects = dist <= hitRadius;
        if (intersects) {
          found = i;
          break;
        }
      }
      if (found !== -1) {
        lastFound.value = found;
        try {
          lastSelected.value = found;
          runOnJS(startPattern)(found);
          runOnJS(setHoveredDot)(found);
          runOnJS(setHoverAllowed)(true);
        } catch (err) {
          runOnJS(console.error)('[PatternGesture] runOnJS startPattern error', err);
        }
      }
      runOnJS(setLastTouch)({x: locationX, y: locationY});
      lastSharedX.value = locationX;
      lastSharedY.value = locationY;
      runOnJS(setIsDrawing)(true);
    })
    .onUpdate((e) => {
      'worklet';
      const pageX = e.absoluteX;
      const pageY = e.absoluteY;
      const locationX = typeof e.x === 'number' && isFinite(e.x) ? e.x : pageX - containerX.value;
      const locationY = typeof e.y === 'number' && isFinite(e.y) ? e.y : pageY - containerY.value;
      if (!isFinite(locationX) || !isFinite(locationY)) return;
      if (!isFinite(locationX) || !isFinite(locationY)) return;
      const dotDiameter = dotRadius * 2;
      let found = -1;
      for (let i = 0; i < gridSize * gridSize; i++) {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        const cx = col * (dotDiameter + spacing) + dotRadius;
        const cy = row * (dotDiameter + spacing) + dotRadius;
        const dx = locationX - cx;
        const dy = locationY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hitRadius = dotRadius + (lastSelected.value === -1 ? initialTouchPadding : touchHitPadding);
        let intersects = dist <= hitRadius;
        if (!intersects && lastSharedX.value >= 0) {
          const sx = lastSharedX.value;
          const sy = lastSharedY.value;
          const vx = locationX - sx;
          const vy = locationY - sy;
          const fx = sx - cx;
          const fy = sy - cy;
          const a = vx * vx + vy * vy;
          if (a !== 0) {
            const b = 2 * (fx * vx + fy * vy);
            const c = fx * fx + fy * fy - hitRadius * hitRadius;
            const discriminant = b * b - 4 * a * c;
            if (discriminant >= 0) {
              const sqrtD = Math.sqrt(discriminant);
              const t1 = (-b - sqrtD) / (2 * a);
              const t2 = (-b + sqrtD) / (2 * a);
              if ((t1 >= 0 && t1 <= 1) || (t2 >= 0 && t2 <= 1)) intersects = true;
            }
          }
        }
        if (intersects) {
          found = i;
          break;
        }
      }
      if (found !== -1) {
        let allowed = true;
        if (enforceAdjacency && lastSelected.value !== -1) {
          const lastRow = Math.floor(lastSelected.value / gridSize);
          const lastCol = lastSelected.value % gridSize;
          const newRow = Math.floor(found / gridSize);
          const newCol = found % gridSize;
          const rowDiff = Math.abs(newRow - lastRow);
          const colDiff = Math.abs(newCol - lastCol);
          allowed = rowDiff <= 1 && colDiff <= 1 && !(rowDiff === 0 && colDiff === 0);
        }
        if (allowed && found !== lastFound.value) {
          lastFound.value = found;
          try {
            lastSelected.value = found;
            runOnJS(pushDot)(found);
            runOnJS(setHoveredDot)(found);
            runOnJS(setHoverAllowed)(true);
          } catch (err) {
            runOnJS(console.error)('[PatternGesture] runOnJS pushDot error', err);
          }
        } else if (!allowed) {
          try {
            runOnJS(setHoveredDot)(found);
          } catch (_e) {}
          try {
            runOnJS(setHoverAllowed)(false);
          } catch (_e) {}
        }
      }
      moveCounter.value += 1;
      if (found !== -1 || moveCounter.value % 3 === 0) {
        try {
          runOnJS(setLastTouch)({x: locationX, y: locationY});
        } catch (err) {
          runOnJS(console.error)('[PatternGesture] runOnJS setLastTouch error', err);
        }
      }
      lastSharedX.value = locationX;
      lastSharedY.value = locationY;
    })
    .onEnd(() => {
      runOnJS(setIsDrawing)(false);
      runOnJS(setLastTouch)(null);
      lastFound.value = -1;
      lastSelected.value = -1;
      lastSharedX.value = -1;
      lastSharedY.value = -1;
      try {
        runOnJS(setHoveredDot)(-1);
      } catch (_e) {}
      try {
        runOnJS(setHoverAllowed)(true);
      } catch (_e) {}
    })
    .onFinalize(() => {
      runOnJS(setIsDrawing)(false);
      runOnJS(setLastTouch)(null);
      lastFound.value = -1;
      lastSelected.value = -1;
      lastSharedX.value = -1;
      lastSharedY.value = -1;
      try {
        runOnJS(setHoveredDot)(-1);
      } catch (_e) {}
      try {
        runOnJS(setHoverAllowed)(true);
      } catch (_e) {}
    });
  const handleContinue = () => {
    navigation.goBack();
  };
  const handleReset = () => {
    setPattern([]);
    setIsDrawing(false);
    setLastTouch(null);
    lastFound.value = -1;
    lastSelected.value = -1;
    lastSharedX.value = -1;
    lastSharedY.value = -1;
    setHoveredDot(-1);
    setHoverAllowed(true);
  };
  return (
    <SafeAreaView style={{flex: 1}} edges={['bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1f4183" />
      <Header title="INGRESAR PATRÓN" showBackButton={true} onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <LockIcon width={48} height={48} />
        </View>
        <Text style={styles.title}>Dibuja tu patrón</Text>
        <GestureDetector gesture={gesture}>
          <View
            style={{
              width: gridSizePx,
              height: gridSizePx,
              alignSelf: 'center',
              marginBottom: 32,
              position: 'relative',
              backgroundColor: 'transparent',
            }}
            ref={containerRef}
            onLayout={() => {
              if (containerRef.current && containerRef.current.measureInWindow) {
                containerRef.current.measureInWindow((pageX, pageY) => {
                  containerX.value = pageX;
                  containerY.value = pageY;
                });
              }
            }}
          >
            <Svg width={gridSizePx} height={gridSizePx} viewBox={`-2 -2 ${gridSizePx + 4} ${gridSizePx + 4}`}>
              {}
              {pattern.length > 0 &&
                pattern.map((dotIdx, i) => {
                  if (i === 0) return null;
                  const from = dotPositions[pattern[i - 1]];
                  const to = dotPositions[dotIdx];
                  return (
                    <Line
                      key={`line-${i}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="#1f4183"
                      strokeWidth={5}
                      strokeLinecap="round"
                    />
                  );
                })}
              {isDrawing && pattern.length > 0 && lastTouch && (
                <Line
                  x1={dotPositions[pattern[pattern.length - 1]].x}
                  y1={dotPositions[pattern[pattern.length - 1]].y}
                  x2={lastTouch.x}
                  y2={lastTouch.y}
                  stroke="#1f4183"
                  strokeWidth={3}
                  strokeDasharray="6"
                />
              )}
              {}
              {dotPositions.map((pos, idx) => {
                const isHovered = hoveredDot === idx;
                const isSelected = pattern.includes(idx);
                if (!isHovered || isSelected) return null;
                const isForbidden = isHovered && !hoverAllowed;
                return (
                  <Circle
                    key={`hit-${idx}`}
                    cx={pos.x}
                    cy={pos.y}
                    r={dotRadius + touchHitPadding}
                    fill="transparent"
                    stroke={isForbidden ? '#ff5252' : '#1f4183'}
                    strokeWidth={isForbidden ? 6 : 4}
                    strokeOpacity={isForbidden ? 0.12 : 0.06}
                  />
                );
              })}
              {}
              {dotPositions.map((pos, idx) => (
                <Circle
                  key={`dot-${idx}`}
                  cx={pos.x}
                  cy={pos.y}
                  r={dotRadius}
                  fill={pattern.includes(idx) ? '#1f4183' : '#fff'}
                  stroke="#1f4183"
                  strokeWidth={2}
                />
              ))}
            </Svg>
          </View>
        </GestureDetector>
        <View style={styles.buttonWrapper}>
          <ActionButton
            variant="outline"
            text="VOLVER A INTENTAR"
            onPress={handleReset}
            disabled={pattern.length === 0}
            fullWidth={false}
          />
          <ActionButton
            variant="tertiary"
            text="CERRAR"
            onPress={handleContinue}
            fullWidth={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default PatternEntry;
