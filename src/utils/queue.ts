import { SQS } from 'aws-sdk';

const sqs = new SQS({ apiVersion: '2012-11-05' });

export function sendMessage(queueUrl: string, messageBody: string): Promise<void> {
  const params = {
    QueueUrl: queueUrl,
    MessageBody: messageBody
  };

  return sqs.sendMessage(params).promise().catch(error => {
    console.error('Error sending message:', error);
    throw new Error('Queue error');
  });
}

export function receiveMessages(queueUrl: string): Promise<SQS.MessageList> {
  const params = {
    QueueUrl: queueUrl,
    MaxNumberOfMessages: 10
  };

  return sqs.receiveMessage(params).promise().then(data => data.Messages || []).catch(error => {
    console.error('Error receiving messages:', error);
    throw new Error('Queue error');
  });
}