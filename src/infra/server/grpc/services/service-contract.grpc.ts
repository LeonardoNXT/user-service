import { UserServer } from "@geo/shared";

export type UseServerDependencies = UserServer;

export interface ServiceGrpcContract {
  get(): UserServer;
}
