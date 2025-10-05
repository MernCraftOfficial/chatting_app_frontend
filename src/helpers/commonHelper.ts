export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number = 500
) {
  let timeout: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
