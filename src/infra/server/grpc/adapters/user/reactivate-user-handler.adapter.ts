import { ReactivateUserRequest } from "@geo/shared-grpc";
import { ReactivateUserUsecase } from "../../../../../application/usecases/status/reactivate-user/reactivate-user.usecase";
import { Empty } from "@geo/shared-grpc/generated/google/protobuf/empty";

type ReactivateUserInputDto = Pick<ReactivateUserRequest, "id">;

export function ReactivateUserHandler(
  reactivateUserUsecase: ReactivateUserUsecase,
) {
  return async (input: ReactivateUserInputDto): Promise<Empty> => {
    await reactivateUserUsecase.execute(input);

    return Empty;
  };
}
