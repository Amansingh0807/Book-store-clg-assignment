import { useState } from "react";
import { useForm } from "react-hook-form";

import axios from "axios";
import getBaseUrl from "../utils/baseURL";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [message, setMessage] = useState("");
  const { register, handleSubmit } = useForm<AdminLoginFormData>();

  const navigate = useNavigate();

  interface AdminLoginFormData {
    username: string;
    password: string;
  }

  interface AuthResponse {
    token: string;
  }

  const onSubmit = async (data: AdminLoginFormData) => {
    try {
      const response = await axios.post<AuthResponse>(
        `${getBaseUrl()}/api/auth/admin`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const auth = response.data;
      if (auth.token) {
        localStorage.setItem("token", auth.token);
        setTimeout(() => {
          localStorage.removeItem("token");
          alert("Token has been expired!, Please login again.");
          navigate("/");
        }, 3600 * 1000);
      }

      alert("Admin Login successful!");
      navigate("/dashboard");
    } catch (error) {
      setMessage("Please provide a valid email and password");
      console.error(error);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm rounded-[1.75rem] border border-secondary/10 bg-white p-8 shadow-[0_20px_60px_rgba(13,8,66,0.08)]">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          MERN Bookstore
        </p>
        <h2 className="mb-4 text-2xl font-semibold text-secondary">Admin dashboard login</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label
              className="mb-2 block text-sm font-semibold text-secondary"
              htmlFor="username"
            >
              Username
            </label>
            <input
              {...register("username", { required: true })}
              type="text"
              name="username"
              id="username"
              placeholder="username"
              className="w-full rounded-2xl border border-secondary/10 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-secondary/20 focus:shadow-sm"
            />
          </div>
          <div className="mb-4">
            <label
              className="mb-2 block text-sm font-semibold text-secondary"
              htmlFor="password"
            >
              Password
            </label>
            <input
              {...register("password", { required: true })}
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="w-full rounded-2xl border border-secondary/10 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-secondary/20 focus:shadow-sm"
            />
          </div>
          {message && (
            <p className="text-red-500 text-xs italic mb-3">{message}</p>
          )}
          <div className="w-full">
            <button className="w-full rounded-full bg-secondary px-8 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-secondary/90">
              Login
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          ©2025 MERN Bookstore. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
