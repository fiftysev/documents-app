<script setup lang="ts">
import emptyImagePlaceholder from '@/assets/empty-image.png';

defineProps<{
  name: string;
  size: string;
  image: string | null;
}>();
</script>

<template>
  <div class="document-item" v-bind="$attrs">
    <div class="thumbnail">
      <img :src="image || emptyImagePlaceholder" alt="" />
    </div>
    <div class="info">
      <p class="title">{{ name }}</p>
      <p class="size">{{ size }}</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.document-item {
  @include m.row($gap: var(--size-m), $align: center);

  border: 1px solid var(--color-border);
  border-radius: var(--size-s);

  cursor: pointer;
  background-color: #ffffff;
  transition: background-color 0.2s;
  overflow: hidden;

  &:hover {
    background-color: var(--color-surface);
  }

  .thumbnail {
    width: 70px;
    height: 70px;

    background: var(--color-bg-primary);

    @include m.row($justify: center, $align: center);
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;

      object-fit: cover;
    }
  }

  .info {
    flex: 1;
    min-width: 0;

    padding: var(--size-s);

    .title {
      margin-bottom: var(--size-xs);

      font-weight: 500;

      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .size {
      font-size: 12px;
      color: var(--color-text-secondary);
    }
  }

  &.selected {
    .info .title,
    .info .size {
      color: #ffffff;
    }
  }
}
</style>
