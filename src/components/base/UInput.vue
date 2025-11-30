<script setup lang="ts">
const inputModel = defineModel<string>();
</script>

<template>
  <input class="u-input" v-model="inputModel" v-bind="$attrs" />
</template>

<style scoped lang="scss">
.u-input {
  width: 100%;

  padding: var(--size-s) var(--size-m);

  border: 1px solid var(--color-border);
  border-radius: var(--size-s);

  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary);
  }

  &::placeholder {
    color: var(--color-text-secondary);
  }
}
</style>
