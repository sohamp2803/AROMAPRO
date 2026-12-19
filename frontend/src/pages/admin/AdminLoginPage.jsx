import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useAdminAuth } from "../../context/adminAuthContext.js";
import { images } from "../../data/products.js";

function AdminLoginPage() {
  const { login, admin } = useAdminAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (admin) navigate("/admin/dashboard", { replace: true });
  }, [admin, navigate]);

  async function onSubmit(values) {
    setServerError("");
    try {
      await login(values);
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      setServerError(error.message || "Login failed. Please try again.");
    }
  }

  return (
    <main className="grid min-h-dvh bg-white lg:grid-cols-2">
      <section className="relative isolate hidden overflow-hidden bg-black text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          alt="AromaPro admin"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/50 to-black/30"
        />

        <span className="w-fit bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">
          AromaPro Admin Panel
        </span>

        <div className="max-w-lg">
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.96] tracking-[-0.03em]">
            Control The Entire Storefront.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-200">
            Sign in to add, edit, or remove products, and manage the hero
            banner, announcement bar, navigation, testimonials and footer
            content of the live website.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-12 sm:px-8 lg:px-14">
        <div className="w-full max-w-md">
          <Link
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 transition hover:text-black"
            to="/"
          >
            <ArrowLeft size={14} />
            Back to Website
          </Link>

          <div className="mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Secure Access
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              Admin Login
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Enter your admin credentials to open the dashboard.
            </p>
          </div>

          <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <div>
              <label
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                htmlFor="admin-email"
              >
                Email Address
              </label>
              <input
                autoComplete="username"
                className={`w-full border bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black ${
                  errors.email ? "border-rose-500" : "border-neutral-300"
                }`}
                id="admin-email"
                placeholder="admin@aromapro.com"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p
                  className="mt-1.5 text-xs font-semibold text-rose-600"
                  role="alert"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                htmlFor="admin-password"
              >
                Password
              </label>
              <div className="relative">
                <input
                  autoComplete="current-password"
                  className={`w-full border bg-white px-4 py-3 pr-11 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black ${
                    errors.password ? "border-rose-500" : "border-neutral-300"
                  }`}
                  id="admin-password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition hover:text-black"
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p
                  className="mt-1.5 text-xs font-semibold text-rose-600"
                  role="alert"
                >
                  {errors.password.message}
                </p>
              )}
            </div>

            {serverError && (
              <div
                className="border border-rose-500 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
                role="alert"
              >
                {serverError}
              </div>
            )}

            <button
              className="mt-2 flex items-center justify-between bg-black px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              <span>
                {isSubmitting ? "Signing In..." : "Sign In To Dashboard"}
              </span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-8 flex items-center gap-2 border-t border-neutral-200 pt-5 text-[11px] text-neutral-500">
            <ShieldCheck size={14} className="text-black" />
            <span>Protected admin area · JWT secured</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminLoginPage;
