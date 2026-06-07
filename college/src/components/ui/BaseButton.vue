<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'outline' | 'light'
    size?: 'sm' | 'md' | 'lg'
    full?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)
</script>

<template>
  <button :type="type" class="base-button" :class="[`base-button--${variant}`, `base-button--${size}`, { 'base-button--full': full }]" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  border: 1px solid transparent;
  border-radius: 8px;
  font: inherit;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: 0.2s ease;
}

.base-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.base-button--sm {
  padding: 10px 18px;
  font-size: 13px;
}

.base-button--md {
  padding: 14px 28px;
  font-size: 14px;
}

.base-button--lg {
  padding: 16px 44px;
  font-size: 16px;
}

.base-button--full {
  width: 100%;
}

.base-button--primary {
  background: #000;
  color: #fff;
}

.base-button--primary:hover:not(:disabled) {
  background: #2d2d2d;
}

.base-button--outline {
  background: transparent;
  border-color: #000;
  color: #000;
}

.base-button--outline:hover:not(:disabled) {
  background: #000;
  color: #fff;
}

.base-button--light {
  background: #fff;
  border-color: #fff;
  color: #111;
}

.base-button--light:hover:not(:disabled) {
  background: #efefef;
}
</style>
