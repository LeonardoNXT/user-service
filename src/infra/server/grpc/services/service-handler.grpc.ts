import { UserServer } from "@geo/shared-grpc";
import {
  ServiceGrpcContract,
  UseServerDependencies,
} from "./service-contract.grpc";

export class ServiceHandler implements ServiceGrpcContract {
  private readonly dependencies: UseServerDependencies;

  private constructor(deps: UseServerDependencies) {
    this.dependencies = deps;
  }

  public static create(deps: UseServerDependencies): ServiceHandler {
    return new ServiceHandler(deps);
  }

  public get(): UserServer {
    return this.dependencies;
  }
}
