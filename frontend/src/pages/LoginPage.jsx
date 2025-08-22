import React from "react";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="min-h-screen bg-[#FCF5EB] items-center justify-items-center pt-55 overflow-y-clip">
      {/* left side */}
      <div className="flex flex-col justify-center items-center p-6 bg-[#FFFDF6] sm:p-12 w-[500px] rounded-4xl border border-black">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div
                className="size-12 rounded-xl bg-[#26D367] flex items-center justify-center 
                transition-colors"
              >
                <MessageSquare className="size-6 text-black" />
              </div>
              <h1 className="text-2xl font-bold mt-2 text-black">
                Welcome Back
              </h1>
              <p className="text text-black">Sign in to your account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control text-black/75">
              <label className="label">
                <span className="label-text text-black font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute z-5 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-black/50" />
                </div>
                <input
                  type="email"
                  className={`input input-bordered w-full pl-10 bg-[#e3e1dd] placeholder:text-black/50`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-control text-black/75">
              <label className="label">
                <span className="label-text text-black font-medium">
                  Password
                </span>
              </label>
              <div className="relative">
                <div className="absolute z-10 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-black/50" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10 pr-12 bg-[#e3e1dd] placeholder:text-black/50`}
                  placeholder="******** "
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center z-10"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <Eye className="size-5 text-black/75" />
                  ) : (
                    <EyeOff className="size-5 text-black/75" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="py-2 rounded-sm text-black bg-[#26D367] border border-black shadow-0 w-full"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="size-6 text-black/90 animate-spin justify-self-center" />
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-black/75">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="link link-primary">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className=""></div>
    </div>
  );
};

export default LoginPage;
