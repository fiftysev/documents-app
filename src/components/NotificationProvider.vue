<script setup lang="ts">
import { useNotificationsStore } from '@/stores/notifications';
import { storeToRefs } from 'pinia';

import { UNotification } from './base';

const notificationsStore = useNotificationsStore();
const { notification } = storeToRefs(notificationsStore);
</script>

<template>
  <div class="notification-provider">
    <Transition>
      <UNotification v-if="notification" :title="notification.title" :type="notification.type" />
    </Transition>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.notification-provider {
  position: fixed;
  inset-inline: 0;
  top: var(--size-xl);

  @include m.row($align: center, $justify: center);
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
