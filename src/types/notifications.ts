export enum NotificationType {
  Success = 'success',
  Error = 'error',
}

export type NotificationConfig = {
  title: string;
  duration: number;
  type: NotificationType;
};
