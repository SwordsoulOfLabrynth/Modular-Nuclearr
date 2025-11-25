export class AppError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function handleError(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
}

export function logError(error: unknown, context?: string) {
  const errorMessage = handleError(error);
  const logData = {
    message: errorMessage,
    context,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  console.error('Error logged:', logData);

  // In production, send to error tracking service
  if (import.meta.env.PROD) {
    // Example: sendToErrorTrackingService(logData);
  }
}

