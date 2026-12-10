import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { CalendarDays } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register: createAccount } = useAuth();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formData) => {
    try {
      setLoading(true);

      await createAccount(formData);

      toast.success("Organization registered successfully");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "organizationName",
      label: "Organization name",
      type: "text",
      rules: {
        required: "Organization name is required",
        minLength: {
          value: 2,
          message: "Enter at least 2 characters",
        },
      },
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      rules: {
        required: "Email is required",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Enter a valid email",
        },
      },
    },
    {
      name: "phone",
      label: "Phone number",
      type: "tel",
      rules: {
        required: "Phone is required",
        pattern: {
          value: /^\+?[0-9]{10,15}$/,
          message: "Enter a valid phone number",
        },
      },
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      rules: {
        required: "Password is required",
        minLength: {
          value: 8,
          message: "Minimum 8 characters required",
        },
      },
    },
    {
      name: "logo",
      label: "Organization logo URL (optional)",
      type: "url",
      rules: {},
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-lg">
        <div className="flex justify-center items-center gap-2 mb-6">
          <CalendarDays className="text-indigo-600" size={32} />

          <h1 className="text-2xl font-bold">EventFlow</h1>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-center">
            Create your organization
          </h2>

          <p className="text-slate-500 text-center mt-2 mb-6">
            Start creating and managing events.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium mb-1"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  type={field.type}
                  {...register(field.name, field.rules)}
                  className="form-input"
                />

                {errors[field.name] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[field.name].message}
                  </p>
                )}
              </div>
            ))}

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium mb-1"
              >
                Organization description
              </label>

              <textarea
                id="description"
                rows={3}
                {...register("description", {
                  maxLength: {
                    value: 1000,
                    message: "Maximum 1000 characters",
                  },
                })}
                className="form-input"
              />

              {errors.description && (
                <p className="text-red-500 text-sm">
                  {errors.description.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="primary-button w-full"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
