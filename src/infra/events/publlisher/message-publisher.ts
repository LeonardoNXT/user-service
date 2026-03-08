import { EventPublisher } from "@geo/shared";
import { MessagePublisherContract, MessageSendBatchInput } from "@geo/shared";

export class MessagePublisher implements MessagePublisherContract {
  private readonly eventPublisher: EventPublisher;

  private constructor(eventPublisher: EventPublisher) {
    this.eventPublisher = eventPublisher;
  }

  public static create(eventPublisher: EventPublisher): MessagePublisher {
    return new MessagePublisher(eventPublisher);
  }

  public async publishBatch(outbox: MessageSendBatchInput): Promise<void> {
    await this.eventPublisher.sendBatch(outbox);
  }
}
