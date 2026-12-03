/**
 * 组件 = 纯展示：props 进、事件出；零 IO、零组装（铁律见 CLAUDE.md 与 docs/standards/frontend.md）。
 */
import type { ReactNode } from 'react';

export function GreetingMessage({ message }: { message: string }): ReactNode {
  return <p className='greeting'>{message}</p>;
}
