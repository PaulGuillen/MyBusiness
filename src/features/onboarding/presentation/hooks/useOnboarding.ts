import { useEffect, useMemo, useState } from 'react';
import { BackHandler, PanResponder } from 'react-native';
import { slides } from '../slides';

const last = slides.length - 1;

export function useOnboarding() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (index === 0) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      setIndex(index - 1);
      return true;
    });
    return () => listener.remove();
  }, [index]);
  const swipe = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 12 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5,
        onPanResponderRelease: (_, gesture) => {
          if (Math.abs(gesture.dx) < 45) return;
          setIndex(current =>
            Math.max(0, Math.min(last, current + (gesture.dx < 0 ? 1 : -1))),
          );
        },
      }),
    [],
  );
  return {
    index,
    slide: slides[index] ?? slides[0],
    isLast: index === last,
    swipe: swipe.panHandlers,
    next: () => setIndex(Math.min(index + 1, last)),
    skip: () => setIndex(last),
  };
}
