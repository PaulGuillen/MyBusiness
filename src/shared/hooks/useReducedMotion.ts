import { AccessibilityInfo } from 'react-native';
import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState<boolean>();
  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduced,
    );
    AccessibilityInfo.isReduceMotionEnabled().then(
      value => {
        if (active) setReduced(value);
      },
      () => {
        if (active) setReduced(true);
      },
    );
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);
  return reduced;
}
