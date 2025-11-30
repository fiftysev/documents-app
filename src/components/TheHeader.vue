<script setup lang="ts"></script>

<template>
  <div class="the-header">
    <h1 class="title">MyApp</h1>
    <slot name="extra"></slot>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;
.the-header {
  width: 100%;
  @include m.row($justify: space-between, $align: center);

  .title {
    font-weight: 700;
    font-size: var(--size-xl);
  }
}
</style>
