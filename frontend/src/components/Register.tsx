import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [message, setMessage] = useState("");
  const { registerUser, signInWithGoogle } = useAuth();
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();

  interface FormData {
    email: string;
    password: string;
  }

  const onSubmit = async (data: FormData): Promise<void> => {
    try {
      await registerUser(data.email, data.password);
      alert("User registered successfully!");
    } catch (error) {
      setMessage("Please provide a valid email and password");
      console.error(error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      alert("Login successful!");
      navigate("/");
    } catch (error) {
      alert("Google sign in failed!");
      console.error(error);
    }
  };
  return (
    <div className="flex min-h-[calc(100vh-120px)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm rounded-[1.75rem] border border-secondary/10 bg-white p-8 shadow-[0_20px_60px_rgba(13,8,66,0.08)]">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          MERN Bookstore
        </p>
        <h2 className="mb-4 text-2xl font-semibold text-secondary">Create your account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label
              className="mb-2 block text-sm font-semibold text-secondary"
              htmlFor="email"
            >
              Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              name="email"
              id="email"
              placeholder="Email Address"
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
          <div>
            <button className="w-full rounded-full bg-secondary px-8 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-secondary/90">
              Register
            </button>
          </div>
        </form>
        <p className="align-baseline mt-4 text-sm font-medium text-slate-600">
          Have an account? Please{" "}
          <Link to="/login" className="text-secondary transition hover:text-blue-700">
            Login
          </Link>
        </p>

        {}
        <div className="mt-4">
          <button
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-secondary/10 bg-[#f6f5ef] px-4 py-3 font-semibold text-secondary transition hover:bg-[#efeeda]"
          >
            <FaGoogle className="mr-2" />
            Sign in with Google
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          ©2025 MERN Bookstore. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Register;
