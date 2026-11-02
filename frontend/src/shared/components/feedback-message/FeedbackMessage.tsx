import type {FeedbackMessageData} from './feedbackMessage.types';

import './FeedbackMessage.css';

type FeedbackMessageProps = {
    message: FeedbackMessageData;
};

export default function FeedbackMessage({message,}: FeedbackMessageProps) {
    return (
        <p className={`feedback-message feedback-message-${message.type}`}>
            {message.text}
        </p>
    );
}