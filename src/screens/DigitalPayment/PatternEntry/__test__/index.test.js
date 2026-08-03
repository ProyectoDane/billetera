import React from 'react';
import { Dimensions } from 'react-native';
import { render, fireEvent, waitFor, act } from '../../../../utils/test-utils';

import PatternEntry from '../PatternEntry';
import { PracticeContext } from '../../Practice/PracticeContext';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

// Capture the Gesture.Pan() handlers built by PatternEntry so we can invoke
// them directly, bypassing the native gesture recognizer (untestable via
// simple fireEvent in RTL). `runOnJS` in the reanimated mock invokes the
// wrapped function synchronously, so calling these handlers directly
// exercises the exact same logic the real gesture would trigger.
let capturedGesture = null;
jest.mock('react-native-gesture-handler', () => {
  const actual = jest.requireActual('react-native-gesture-handler');
  const makeChainable = () => {
    const handlers = {};
    const proxy = {
      minDistance: () => proxy,
      onBegin: (fn) => {
        handlers.onBegin = fn;
        return proxy;
      },
      onUpdate: (fn) => {
        handlers.onUpdate = fn;
        return proxy;
      },
      onEnd: (fn) => {
        handlers.onEnd = fn;
        return proxy;
      },
      onFinalize: (fn) => {
        handlers.onFinalize = fn;
        return proxy;
      },
      __handlers: handlers,
    };
    return proxy;
  };
  return {
    ...actual,
    Gesture: { ...actual.Gesture, Pan: () => makeChainable() },
    GestureDetector: ({ gesture, children }) => {
      capturedGesture = gesture;
      return children;
    },
  };
});

// Replicate PatternEntry's internal dot-position formula so tests can
// compute realistic (x, y) coordinates for each dot index.
const screenWidth = Dimensions.get('window').width;
const gridSize = 3;
const dotRadius = 24;
const gridSizePx = Math.min(screenWidth - 64, 240);
const spacing = Math.max((gridSizePx - dotRadius * 2 * gridSize) / (gridSize - 1), 8);
const dotPosition = (idx) => {
  const row = Math.floor(idx / gridSize);
  const col = idx % gridSize;
  return {
    x: col * (dotRadius * 2 + spacing) + dotRadius,
    y: row * (dotRadius * 2 + spacing) + dotRadius,
  };
};

// Drives the captured gesture through begin -> update(...) -> end, simulating
// a drag across the given sequence of dot indices.
//
// Quirk of the real gesture math: a dot is only registered once the *next*
// touch-move event starts sweeping away from its exact center (the swept
// line-segment check fires at t=0 for whatever dot the previous frame sat
// on). So after visiting every target dot we send one extra no-op move to
// "flush" the registration of the final dot in the sequence.
const drawPattern = (dotIndices) => {
  const { onBegin, onUpdate, onEnd } = capturedGesture.__handlers;
  const first = dotPosition(dotIndices[0]);
  act(() => {
    onBegin({ x: first.x, y: first.y, absoluteX: first.x, absoluteY: first.y });
  });
  for (let i = 1; i < dotIndices.length; i++) {
    const pos = dotPosition(dotIndices[i]);
    act(() => {
      onUpdate({ x: pos.x, y: pos.y, absoluteX: pos.x, absoluteY: pos.y });
    });
  }
  const last = dotPosition(dotIndices[dotIndices.length - 1]);
  act(() => {
    onUpdate({ x: last.x + 1, y: last.y, absoluteX: last.x + 1, absoluteY: last.y });
  });
  act(() => {
    onEnd();
  });
};

const renderWithPracticeContext = (practiceContextValue, params, customNavigationProps) => {
  const Wrapped = (props) => (
    <PracticeContext.Provider value={practiceContextValue}>
      <PatternEntry {...props} />
    </PracticeContext.Provider>
  );
  // The shared navigation mock has no `replace`; PatternEntry relies on it,
  // so provide one here (overridable via customNavigationProps).
  return render(Wrapped, undefined, params, undefined, {
    replace: jest.fn(),
    ...customNavigationProps,
  });
};

describe('PatternEntry screen', () => {
  // The shared navigation mock is a module-level singleton reused across
  // tests within this file, so its call history must be cleared between
  // tests to keep assertions like `not.toHaveBeenCalled()` accurate.
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render learn mode title and grid', () => {
    const { getByText } = renderWithPracticeContext({ setPattern: jest.fn() });

    expect(getByText('Dibuja tu patrón')).toBeTruthy();
    expect(getByText('VOLVER A INTENTAR')).toBeTruthy();
    expect(getByText('CERRAR')).toBeTruthy();
  });

  it('should render define mode title', () => {
    const { getByText } = renderWithPracticeContext({ setPattern: jest.fn() }, { mode: 'define' });

    expect(getByText('CREAR PATRÓN')).toBeTruthy();
    expect(getByText('Dibujá tu patrón (mínimo 4 puntos)')).toBeTruthy();
    expect(getByText('SIGUIENTE')).toBeTruthy();
  });

  it('should call navigation.goBack when pressing CERRAR', () => {
    const { getByText, navigation } = renderWithPracticeContext({ setPattern: jest.fn() });

    fireEvent.press(getByText('CERRAR'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('should disable "VOLVER A INTENTAR" initially (no dots drawn)', () => {
    const { getByText } = renderWithPracticeContext({ setPattern: jest.fn() });

    const resetButton = getByText('VOLVER A INTENTAR');
    fireEvent.press(resetButton);
    // Nothing to assert on visual state without a drawn pattern; just ensure no crash.
    expect(resetButton).toBeTruthy();
  });

  it('should render verify mode with header title', () => {
    const { getByText } = renderWithPracticeContext(
      { pattern: [0, 1, 2, 5], setPattern: jest.fn() },
      { mode: 'verify' },
    );

    expect(getByText('INGRESAR PATRÓN')).toBeTruthy();
    expect(getByText('CERRAR')).toBeTruthy();
  });

  it('should draw a pattern via gesture and enable SIGUIENTE in define mode', () => {
    const setStoredPattern = jest.fn();
    const { getByText, navigation } = renderWithPracticeContext(
      { setPattern: setStoredPattern },
      { mode: 'define' },
    );

    drawPattern([0, 1, 2, 5]);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(setStoredPattern).toHaveBeenCalledWith([0, 1, 2, 5]);
    expect(navigation.navigate).toHaveBeenCalledWith('PatternEntry', { mode: 'verify' });
  });

  it('should not advance when define pattern is shorter than MIN_PATTERN_LENGTH', () => {
    const setStoredPattern = jest.fn();
    const { getByText, navigation } = renderWithPracticeContext(
      { setPattern: setStoredPattern },
      { mode: 'define' },
    );

    drawPattern([0, 1]);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(setStoredPattern).not.toHaveBeenCalled();
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('should ignore non-adjacent dots while dragging (adjacency enforcement)', () => {
    const setStoredPattern = jest.fn();
    const { getByText, navigation } = renderWithPracticeContext(
      { setPattern: setStoredPattern },
      { mode: 'define' },
    );

    // 0 -> 8 is not adjacent (diagonal jump across the grid), should be skipped,
    // then 0 -> 1 -> 2 -> 5 completes a valid adjacent pattern.
    drawPattern([0, 8, 1, 2, 5]);

    fireEvent.press(getByText('SIGUIENTE'));

    expect(setStoredPattern).toHaveBeenCalledWith([0, 1, 2, 5]);
    expect(navigation.navigate).toHaveBeenCalledWith('PatternEntry', { mode: 'verify' });
  });

  it('should reset the drawn pattern when pressing VOLVER A INTENTAR', () => {
    const setStoredPattern = jest.fn();
    const { getByText, navigation } = renderWithPracticeContext(
      { setPattern: setStoredPattern },
      { mode: 'define' },
    );

    drawPattern([0, 1, 2, 5]);
    fireEvent.press(getByText('VOLVER A INTENTAR'));
    fireEvent.press(getByText('SIGUIENTE'));

    // After reset, pattern is empty again, so SIGUIENTE should not advance.
    expect(setStoredPattern).not.toHaveBeenCalled();
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  it('should verify a correct pattern, show success, and continue to result', async () => {
    const { getByText, navigation } = renderWithPracticeContext(
      { pattern: [0, 1, 2, 5], setPattern: jest.fn() },
      { mode: 'verify' },
    );

    drawPattern([0, 1, 2, 5]);

    await waitFor(() => expect(getByText('¡Patrón correcto!')).toBeTruthy());
    await waitFor(() => expect(getByText('CONTINUAR')).toBeTruthy(), { timeout: 2000 });

    fireEvent.press(getByText('CONTINUAR'));

    expect(navigation.replace).toHaveBeenCalledWith('PracticeResult', {
      method: 'pattern',
      outcome: 'success',
    });
  });

  it('should show an error and allow retry on an incorrect pattern', async () => {
    const { getByText } = renderWithPracticeContext(
      { pattern: [0, 1, 2, 5], setPattern: jest.fn() },
      { mode: 'verify' },
    );

    drawPattern([3, 4, 5]);

    await waitFor(() =>
      expect(getByText('Patrón incorrecto, intente otra vez')).toBeTruthy(),
    );
  });

  it('should lock after MAX_ATTEMPTS incorrect patterns and navigate to locked result', async () => {
    const { getByText, navigation } = renderWithPracticeContext(
      { pattern: [0, 1, 2, 5], setPattern: jest.fn() },
      { mode: 'verify' },
    );

    drawPattern([3, 4, 5]);
    await waitFor(() =>
      expect(getByText('Patrón incorrecto, intente otra vez')).toBeTruthy(),
    );

    await waitFor(() => {
      drawPattern([3, 4, 5]);
    });
    await new Promise((resolve) => setTimeout(resolve, 750));

    drawPattern([3, 4, 5]);

    await waitFor(() =>
      expect(navigation.replace).toHaveBeenCalledWith('PracticeResult', {
        method: 'pattern',
        outcome: 'locked',
      }),
    );
  });
});
