export const FeedbackMessageType = {
    SUCCESS: 'success',
    ERROR: 'error',
    INFO: 'info',
    WARNING: 'warning',
} as const;

export type FeedbackMessageType =
    (typeof FeedbackMessageType)[keyof typeof FeedbackMessageType];

export type FeedbackMessageData = {
    text: string;
    type: FeedbackMessageType;
};