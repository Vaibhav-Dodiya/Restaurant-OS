import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";

import { useLogin } from "../hooks/useLogin";

const REMEMBERED_EMAIL_KEY = "restaurant-os-remembered-email";

export const LoginForm = () => {
  const { register, errors, isSubmitting, formError, onSubmit } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem(REMEMBERED_EMAIL_KEY))
  );

  const handleRememberMeChange = (checked: boolean) => {
    setRememberMe(checked);

    if (!checked) {
      localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        const email = (event.currentTarget.elements.namedItem("email") as HTMLInputElement)
          ?.value;

        if (rememberMe && email) {
          localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
        } else {
          localStorage.removeItem(REMEMBERED_EMAIL_KEY);
        }

        void onSubmit(event);
      }}
      className="flex w-full flex-col gap-5"
    >
      {formError && (
        <div
          role="alert"
          className="rounded-control border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
        >
          {formError}
        </div>
      )}

      <TextField
        label="Email"
        type="email"
        autoComplete="username"
        placeholder="you@restaurant.com"
        defaultValue={localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? ""}
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <TextField
        label="Password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        disabled={isSubmitting}
        endAdornment={
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="text-text-secondary transition-colors hover:text-text focus-visible:outline-none"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        {...register("password")}
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-text-secondary">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => handleRememberMeChange(event.target.checked)}
            className="h-4 w-4 rounded border-border accent-[#527a59]"
          />
          Remember me
        </label>

        <span
          className="cursor-not-allowed text-text-secondary/70"
          title="Password recovery is not available yet"
        >
          Forgot password?
        </span>
      </div>

      <Button type="submit" isLoading={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign In"}
      </Button>

      <p className="text-center text-xs text-text-secondary">
        Secure access to your restaurant workspace.
      </p>
    </form>
  );
};
