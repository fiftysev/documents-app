<script setup lang="ts">
type ButtonVariant = 'primary' | 'danger';

withDefaults(
  defineProps<{
    variant?: ButtonVariant;
  }>(),
  {
    variant: 'primary',
  },
);
</script>

<template>
  <button class="u-button" :class="`u-button--${variant}`" v-bind="$attrs">
    <slot />
  </button>
</template>

<style scoped lang="scss">
.u-button {
  padding: var(--size-s) var(--size-l);

  border: 1px solid;
  border-radius: var(--size-s);

  font-size: 14px;
  font-weight: 500;

  cursor: pointer;
  transition: all 0.2s;

  &--primary {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background-color: transparent;

    &:hover {
      background-color: var(--color-primary);
      color: white;
    }
  }

  &--danger {
    border-color: var(--color-danger);
    color: var(--color-danger);
    background-color: transparent;

    &:hover {
      background-color: var(--color-danger);
      color: white;
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
