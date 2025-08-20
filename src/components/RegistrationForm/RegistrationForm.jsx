import React from "react";
import { useForm } from "react-hook-form";
import InputField from "./InputField";
import Button from "../UI/Button";
import "./RegistrationForm.css";


const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log("Данные пользователя:", data);
    alert("Регистрация прошла успешно!");
  };

  const password = watch("password");

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-2xl bg-white">
      <h2 className="text-2xl font-bold text-center mb-4">Регистрация</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputField
          label="Имя"
          type="text"
          register={register("name", { required: "Имя обязательно" })}
          error={errors.name}
        />

        <InputField
          label="Email"
          type="email"
          register={register("email", {
            required: "Email обязателен",
            pattern: {
              value: /^[A-Za-z0-9._%+-]{2,}@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
              message: "Некорректный email"
            }
          })}
          error={errors.email}
        />

        <InputField
          label="Пароль"
          type="password"
          register={register("password", {
            required: "Пароль обязателен",
            minLength: {
              value: 6,
              message: "Пароль должен быть не менее 6 символов"
            }
          })}
          error={errors.password}
        />

        <InputField
          label="Подтверждение пароля"
          type="password"
          register={register("confirmPassword", {
            required: "Подтверждение обязательно",
            validate: (value) =>
              value === password || "Пароли не совпадают"
          })}
          error={errors.confirmPassword}
        />

        <Button type="submit">Зарегистрироваться</Button>
      </form>
    </div>
  );
};

export default RegistrationForm;
