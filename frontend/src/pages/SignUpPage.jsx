import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MessageSquare,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full Name is required");
    if (!formData.email.trim()) return toast.error("email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return toast.error("Invalid email format");
    if (!formData.password.trim()) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters long");

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = validateForm();
    if (success === true) signup(formData);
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
                Create Account
              </h1>
              <p className="text text-black">
                Get started with your free account
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control text-black/75">
              <label className="label">
                <span className="label-text text-black font-medium">
                  Full Name
                </span>
              </label>
              <div className="relative">
                <div className="absolute z-5 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="size-5 text-black/50" />
                </div>
                <input
                  type="text"
                  className={`input input-bordered w-full pl-10 bg-[#e3e1dd] placeholder:text-black/50`}
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>
            </div>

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
                <div className="absolute z-5 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-black/50" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10 bg-[#e3e1dd] placeholder:text-black/50`}
                  placeholder="******** "
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5 text-black/75" />
                  ) : (
                    <Eye className="size-5 text-black/75" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="py-2 rounded-sm text-black bg-[#26D367] border border-black shadow-0 w-full"
              disabled={isSigningUp}
            >
              {isSigningUp ? (
                <>
                  <Loader2 className="size-6 text-black/90 animate-spin justify-self-center" />
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-black/75">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className=""></div>
    </div>
  );
};

export default SignUpPage;
