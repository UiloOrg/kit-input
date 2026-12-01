import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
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

describe('UInput advanced', () => {
  it('透传原生属性到 input，class/style 留在根元素', () => {
    const wrapper = mount(UInput, {
      props: {
        modelValue: '',
        required: true,
        minlength: 3,
        maxlength: 12,
        pattern: '[a-z]+',
        inputmode: 'text',
        ariaLabel: '用户名',
        ariaDescribedby: 'user-help',
      },
      attrs: { 'data-test': 'user', class: 'custom-input' },
    });
    const input = wrapper.find('input');
    expect(wrapper.classes()).toContain('custom-input');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('minlength')).toBe('3');
    expect(input.attributes('maxlength')).toBe('12');
    expect(input.attributes('pattern')).toBe('[a-z]+');
    expect(input.attributes('inputmode')).toBe('text');
    expect(input.attributes('aria-label')).toBe('用户名');
    expect(input.attributes('aria-describedby')).toBe('user-help');
    expect(input.attributes('data-test')).toBe('user');
  });

  it('字符计数与原生 maxlength 一致', async () => {
    const wrapper = mount(UInput, {
      props: { modelValue: '😀ab', maxlength: 10, showCount: true },
    });
    expect(wrapper.find('.u-input__count').text()).toBe('4 / 10');

    await wrapper.setProps({ modelValue: '😀abc' });
    expect(wrapper.find('.u-input__count').text()).toBe('5 / 10');
  });

  it('change 与 input 事件回调', async () => {
    const wrapper = mount(UInput, { props: { modelValue: '' } });
    const input = wrapper.find('input');
    await input.setValue('abc');
    expect(wrapper.emitted('input')?.[0]).toEqual(['abc']);
    await input.trigger('change');
    expect(wrapper.emitted('change')?.[0]).toEqual(['abc']);
  });

  it('暴露 focus、select、clear 并在清空后聚焦', async () => {
    const wrapper = mount(UInput, {
      props: { modelValue: 'abc', clearable: true },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as {
      focus: () => void;
      select: () => void;
      clear: () => void;
    };
    vm.focus();
    const input = wrapper.find('input').element as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    vm.select();
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(3);
    vm.clear();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);
    expect(document.activeElement).toBe(input);
    wrapper.unmount();
  });

  it('焦点环与禁用态样式类', () => {
    const wrapper = mount(UInput, {
      props: { modelValue: 'x', disabled: true, size: 'lg' },
    });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['u-input--lg', 'is-disabled']));
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });
});
