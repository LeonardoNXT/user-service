import { CreateUserRequest, CreateUserResponse } from "@geo/shared-grpc";
import { CreateUserUseCase } from "../../../../../application/usecases/create-user/create-user.usecase";

type CreateUserInputDtoInfra = Pick<
  CreateUserRequest,
  "name" | "username" | "birthday" | "email" | "password"
>;
type CreateUserOutputDtoInfra = Pick<CreateUserResponse, "id">;

export function CreateUserHandler(createUserUsecase: CreateUserUseCase) {
  return async (
    input: CreateUserInputDtoInfra,
  ): Promise<CreateUserOutputDtoInfra> => {
    const result = await createUserUsecase.execute(input);
    const response: CreateUserOutputDtoInfra = {
      id: result.id,
    };
    return response;
  };
}
