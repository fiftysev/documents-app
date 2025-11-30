<script setup lang="ts">
import { NotificationType } from '@/types/notifications';
import { Icon } from '@iconify/vue';

type UNotificationProps = {
  type: NotificationType;
  title: string;
};

defineProps<UNotificationProps>();
</script>

<template>
  <div
    class="u-notification"
    :class="{
      'u-notification--success': type === NotificationType.Success,
      'u-notification--error': type === NotificationType.Error,
    }"
  >
    <Icon class="u-notification-icon" icon="material-symbols:info" width="24" />
    <span class="u-notification-title">
      {{ title }}
    </span>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.u-notification {
  min-width: 200px;
  max-width: 400px;
  height: fit-content;

  @include m.row($align: center, $gap: var(--size-s));
  padding: var(--size-s);

  background-color: var(--color-bg-primary);
  border-radius: var(--size-s);
  border: 1px solid var(--color-border);

  .u-notification-icon {
    flex-shrink: 0;
  }

  &--error {
    .u-notification-icon {
      color: var(--color-danger);
    }
  }
  &--success {
    .u-notification-icon {
      color: var(--color-success);
    }
  }
}
</style>
