import type { NotificationConfig } from '@/types/notifications';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useNotificationsStore = defineStore('notifications', () => {
  const notification = ref<NotificationConfig | null>(null);

  function notify(config: NotificationConfig) {
    notification.value = config;
    setTimeout(() => {
      notification.value = null;
    }, config.duration);
  }

  return { notification, notify };
});
