import type {
  Props as UInputProps,
  Emits as UInputEmits,
  Slots as UInputSlots,
} from './UInput.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UInput?: UiloComponentDefault<UInputProps, UInputEmits, UInputSlots>;
  }
}
