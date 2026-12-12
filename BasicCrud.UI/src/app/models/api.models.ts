export interface SignUpDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponseDto {
  token: string;
  role: string;
  name: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  phoneNumber: string;
  tempPassword: string;
}

export interface ResetPasswordDto {
  userId: number;
  newPassword: string;
}

export interface UserDto {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  role: string;
}

export interface PersonDto {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
}
