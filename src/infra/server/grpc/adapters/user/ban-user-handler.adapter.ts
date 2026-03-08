import { BanUserRequest } from "@geo/shared-grpc";
import { BanUserUsecase } from "../../../../../application/usecases/status/ban-user/ban-user.usecase";
import { Empty } from "@geo/shared-grpc/generated/google/protobuf/empty";

type BanUserInputDto = Pick<BanUserRequest, "id" | "reason">;

export function banUserHandler(banUserUsecase: BanUserUsecase) {
  return async (input: BanUserInputDto): Promise<Empty> => {
    await banUserUsecase.execute(input);

    return Empty;
  };
}
