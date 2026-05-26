import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from
"@hookform/resolvers/zod";

import api from "../api/axios";

import { useNavigate } from
"react-router-dom";

import { useAuth } from
"../context/AuthContext";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type LoginFormData =
  z.infer<typeof loginSchema>;

function LoginPage() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (
    data: LoginFormData
  ) => {

    try {

      const response =
        await api.post(
          "/auth/login",
          data
        );

      await login(response.data.token);

      navigate("/");

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >

        <h1 className="text-2xl font-bold mb-6">
          Login
        </h1>

        <div className="mb-4">

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full border p-3 rounded"
          />

          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="mb-4">

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full border p-3 rounded"
          />

          {errors.password && (
            <p className="text-red-500 text-sm">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          disabled={isSubmitting}
          className="w-full bg-black text-white py-3 rounded"
        >
          {isSubmitting
            ? "Loading..."
            : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;