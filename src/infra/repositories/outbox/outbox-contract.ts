import { OutboxPort } from "@geo/shared";
import { DomainEvent } from "../../../domain/shared/domain-event";
import { EntityManager } from "typeorm";

export interface OutboxRepositoryLocal extends OutboxPort {
  save: (events: DomainEvent[], manager: EntityManager) => Promise<void>;
}
