import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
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

  it('清除按钮使用内置本地化名称，显式 clearLabel 优先', () => {
    const zh = mount(UInput, { props: { modelValue: 'abc', clearable: true } });
    expect(zh.find('.u-input__clear').attributes('aria-label')).toBe('清除');

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(UInput, { modelValue: 'abc', clearable: true }) },
    });
    expect(en.find('.u-input__clear').attributes('aria-label')).toBe('Clear');

    const custom = mount(UInput, {
      props: { modelValue: 'abc', clearable: true, clearLabel: '移除' },
    });
    expect(custom.find('.u-input__clear').attributes('aria-label')).toBe('移除');
  });

  it('渲染贴边前后缀按钮并触发事件', async () => {
    const wrapper = mount(UInput, {
      props: { modelValue: '' },
      slots: { prepend: 'https://', append: '搜索' },
    });
    expect(wrapper.find('.u-input__prepend').exists()).toBe(true);
    expect(wrapper.find('.u-input__append').exists()).toBe(true);
    await wrapper.find('.u-input__prepend').trigger('click');
    await wrapper.find('.u-input__append').trigger('click');
    expect(wrapper.emitted('prepend')).toHaveLength(1);
    expect(wrapper.emitted('append')).toHaveLength(1);
  });

  it('禁用时贴边按钮不可点击', async () => {
    const wrapper = mount(UInput, {
      props: { modelValue: '', disabled: true },
      slots: { prepend: '前缀', append: '后缀' },
    });
    expect(wrapper.find('.u-input__prepend').attributes('disabled')).toBeDefined();
    expect(wrapper.find('.u-input__append').attributes('disabled')).toBeDefined();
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
