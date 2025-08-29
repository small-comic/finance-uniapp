import { type Directive } from 'vue';

export const vTheme: Directive = {
  mounted(el, binding) {
    const themeValue = binding.value;
    el.setAttribute('data-theme', themeValue);
  },
  updated(el, binding) {
    const themeValue = binding.value;
    el.setAttribute('data-theme', themeValue);
  }
};