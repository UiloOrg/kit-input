import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import NativeDemo from '../../examples/NativeDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['sizes', SizesDemo],
  ['features', FeaturesDemo],
  ['native', NativeDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
