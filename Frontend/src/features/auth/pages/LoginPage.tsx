import { Leaf, UtensilsCrossed } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";

import { LoginForm } from "../components/LoginForm";

const currentYear = new Date().getFullYear();

export const LoginPage = () => {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-soft-green p-12 lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-primary/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-primary/10"
        />

        <div className="relative flex items-center gap-2 text-text">
          <span className="flex h-10 w-10 items-center justify-center rounded-control bg-primary text-white">
            <UtensilsCrossed size={20} />
          </span>
          <span className="text-lg font-semibold">Restaurant OS</span>
        </div>

        <div className="relative max-w-md">
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface text-primary">
            <Leaf size={22} />
          </div>
          <h1 className="text-3xl font-semibold leading-tight text-text">
            Run every shift with clarity.
          </h1>
          <p className="mt-4 text-text-secondary">
            One workspace for orders, tables, the kitchen and billing &mdash;
            built so your whole team can move in sync, service after service.
          </p>
        </div>

        <p className="relative text-xs text-text-secondary">
          &copy; {currentYear} Restaurant OS. All rights reserved.
        </p>
      </section>

      <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-2 text-text">
            <span className="flex h-9 w-9 items-center justify-center rounded-control bg-primary text-white">
              <UtensilsCrossed size={18} />
            </span>
            <span className="text-base font-semibold">Restaurant OS</span>
          </div>
          <ThemeToggle />
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="hidden justify-end lg:flex">
            <ThemeToggle />
          </div>

          <div className="mt-2 rounded-card border border-border bg-surface p-8 shadow-sm lg:mt-6">
            <h2 className="text-2xl font-semibold text-text">Welcome back</h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Sign in to manage your restaurant operations.
            </p>

            <div className="mt-6">
              <LoginForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
