import logger from './logger';

function showNotification(message: string) {
  try {
    new Notification('Family App', { body: message });
  } catch (error) {
    logger.error('Notification error: ', error);
  }
}

export { showNotification };