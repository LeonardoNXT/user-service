import {
  DeactivateUserRequest,
  DeactivateUserResponse,
} from "@geo/shared-grpc";
import { DeactivateUserUsecase } from "../../../../../application/usecases/status/deactivate-user/deactivate-user.usecase";

type DeactivateUserInputDtoInfra = Pick<
  DeactivateUserRequest,
  "id" | "password"
>;
type DeactivateUserOutputDtoInfra = Pick<DeactivateUserResponse, "deletedAt">;

export function deactivateUserHandler(
  deactivateUserUsecase: DeactivateUserUsecase,
) {
  return async (
    input: DeactivateUserInputDtoInfra,
  ): Promise<DeactivateUserOutputDtoInfra> => {
    const result = await deactivateUserUsecase.execute(input);
    const response: DeactivateUserOutputDtoInfra = {
      deletedAt: result.deletedAt,
    };
    return response;
  };
}
