import { customRef } from 'vue';

export function useDebouncedRef<T>(value: T, delay: number = 300) {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  return customRef<T>((track, trigger) => {
    return {
      get() {
        track();
        return value;
      },
      set(newValue: T) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          value = newValue;
          trigger();
        }, delay);
      },
    };
  });
}
