import { LoginRequest, LoginResponse } from "@geo/shared-grpc";
import { LoginUserUseCase } from "../../../../../application/usecases/login-user/login-user.usecase";

type LoginInputDtoInfra = Pick<LoginRequest, "email" | "password">;
type LoginOutputDtoInfra = Pick<LoginResponse, "id">;

export function loginUserHandler(loginUserUseCase: LoginUserUseCase) {
  return async (input: LoginInputDtoInfra): Promise<LoginOutputDtoInfra> => {
    const result = await loginUserUseCase.execute(input);

    const response: LoginOutputDtoInfra = {
      id: result.id,
    };

    return response;
  };
}
