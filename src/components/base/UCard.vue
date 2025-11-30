<script setup lang="ts"></script>

<template>
  <div class="u-card">
    <slot />
  </div>
</template>

<style scoped lang="scss">
.u-card {
  height: 100%;
  width: 100%;
  background: #ffffff;

  box-shadow: var(--default-shadow);
  border-radius: var(--size-m);
  overflow: hidden;
}
</style>
