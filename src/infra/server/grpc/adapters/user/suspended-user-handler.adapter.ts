import { SuspendUserRequest } from "@geo/shared-grpc";
import { SuspendUserUsecase } from "../../../../../application/usecases/status/suspend-user/suspend.usecase.dto";
import { Empty } from "@geo/shared-grpc/generated/google/protobuf/empty";

type SuspendUserInputDto = Pick<SuspendUserRequest, "id">;

export function suspendUserHandler(suspendedUserUsecase: SuspendUserUsecase) {
  return async (input: SuspendUserInputDto): Promise<Empty> => {
    await suspendedUserUsecase.execute(input);

    return Empty;
  };
}
