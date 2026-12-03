import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import GreetingMessage from '../../src/features/greeting/GreetingMessage.vue';

// 组件测试：渲染即集成（≈ 后端模板的 integration）——传入 props、断言输出。
describe('GreetingMessage.vue', () => {
  it('渲染传入的问候消息', () => {
    const wrapper = mount(GreetingMessage, {
      props: { message: 'Good night, Ada.' },
    });
    expect(wrapper.text()).toContain('Good night, Ada.');
  });
});
