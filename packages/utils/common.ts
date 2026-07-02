/**
 * 防抖函数：延迟执行，如果在 delay 时间内再次调用则重置计时。
 * 适用于输入框实时输入等高频场景，确保只在用户停止操作后触发一次。
 *
 * @param func  需要防抖的函数
 * @param delay 延迟时间（毫秒），默认 300ms
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number = 300,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null

  return function (...args: Parameters<T>): void {
    if (timer !== null) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      func(...args)
      timer = null
    }, delay)
  }
}

/**
 * 节流函数：限制函数在 delay 时间内最多执行一次。
 * 适用于滚动事件、resize 等需要持续触发但控制频率的场景。
 *
 * @param func  需要节流的函数
 * @param delay 间隔时间（毫秒），默认 300ms
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  delay: number = 300,
): (...args: Parameters<T>) => void {
  let lastTime = 0

  return function (...args: Parameters<T>): void {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      func(...args)
    }
  }
}
