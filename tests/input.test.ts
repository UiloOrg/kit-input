import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UInput from '../src/UInput.vue';

describe('UInput', () => {
  it('双向绑定并透传前后缀插槽', async () => {
    const wrapper = mount(UInput, {
      props: { modelValue: '' },
      slots: { prefix: '￥', suffix: 'kg' },
    });
    await wrapper.find('input').setValue('42');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['42']);
    expect(wrapper.text()).toContain('￥');
    expect(wrapper.text()).toContain('kg');
  });

  it('可清空并触发 clear', async () => {
    const wrapper = mount(UInput, { props: { modelValue: 'abc', clearable: true } });
    await wrapper.find('.u-input__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('无效态与尺寸类名、禁用属性', () => {
    const wrapper = mount(UInput, {
      props: { invalid: true, size: 'lg', disabled: true },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['u-input--lg', 'is-invalid', 'is-disabled']),
    );
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');
  });
});
