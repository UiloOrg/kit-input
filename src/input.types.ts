/** 输入框尺寸。 */
export type InputSize = 'sm' | 'md' | 'lg';

/** 输入框属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string | number;
  /**
   * 原生 input 类型。
   * @default 'text'
   */
  type?: 'text' | 'password' | 'email' | 'search' | 'number' | 'url' | 'tel';
  /**
   * 控件高度。
   * @default 'md'
   */
  size?: InputSize;
  /** 占位文本。 */
  placeholder?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readonly?: boolean;
  /**
   * 错误态，写入 aria-invalid。
   * @default false
   */
  invalid?: boolean;
  /**
   * 有值时展示清空按钮。
   * @default false
   */
  clearable?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 原生 autocomplete。 */
  autocomplete?: string;
  /** 清空按钮的无障碍名称。
   * @default 内置“清除”（随 locale）
   * @en Accessible name for the clear button; defaults to the current locale label. */
  clearLabel?: string;
}

/** 输入框事件。 */
export interface Emits {
  /** 输入值变化。 */
  'update:modelValue': [value: string];
  /** 原生 input 事件同步触发。 */
  input: [value: string];
  /** 失焦或提交时触发。 */
  change: [value: string];
  /** 点击清空按钮。 */
  clear: [];
  /** 获得焦点。 */
  focus: [event: FocusEvent];
  /** 失去焦点。 */
  blur: [event: FocusEvent];
}

/** 输入框插槽。 */
export interface Slots {
  /** 左侧内容。 */
  prefix: () => unknown;
  /** 右侧内容。 */
  suffix: () => unknown;
}
