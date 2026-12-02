"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Menu,
  Pencil,
  User,
  X,
} from "lucide-react";

import { BrandLogo } from "@repo/ui/components/brand-logo";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import { Footer } from "@repo/ui/components/footer";
import { Input } from "@repo/ui/components/input";
import { Navbar } from "@repo/ui/components/navbar";
import Link from "next/link";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Templates", href: "/#templates" },
  { label: "About us", href: "/#about" },
];

const footerLinks = [
  { label: "About", href: "/#about" },
];

interface AuthPageProps {
  isSignin: boolean;
  onSubmit?: (data: { name?: string; email: string; password: string }) => void;
}

export function AuthPage({ isSignin, onSubmit }: AuthPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: typeof errors = {};
    if (!isSignin && !name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit?.({
      ...(isSignin ? {} : { name: name.trim() }),
      email: email.trim(),
      password,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#fffefa] text-[#18212b]">
      {/* Top Navbar */}
      <Navbar
        logo={
          <BrandLogo
            href="/"
            name="sketchly"
            icon={<Pencil className="h-4 w-4" strokeWidth={2.5} />}
          />
        }
        links={navLinks}
        menuIcon={<Menu className="h-5 w-5" />}
        closeIcon={<X className="h-5 w-5" />}
        actions={
          <Button
            href={isSignin ? "/signup" : "/signin"}
            variant="secondary"
            size="sm"
          >
            {isSignin ? "Sign up" : "Sign in"}
          </Button>
        }
      />

      {/* Centered Auth Form */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="mb-8 flex flex-col items-center text-center">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {isSignin ? "Welcome back" : "Create your workspace"}
          </h1>
          <p className="mt-1.5 text-sm text-[#697784]">
            {isSignin
              ? "Sign in to pick up your sketches right where you left off."
              : "Start sketching, planning, and collaborating for free."}
          </p>
        </div>

        <Card className="w-full max-w-md bg-white p-6 shadow-[0_12px_30px_rgba(45,105,160,0.08)] sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {!isSignin && (
              <Input
                label="Full name"
                type="text"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                leftIcon={<User className="h-4 w-4" />}
                error={errors.name}
              />
            )}

            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                error={errors.password}
                className="pr-10"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-[38px] text-[#697784] transition-colors hover:text-[#2463eb]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {isSignin && (
              <div className="flex justify-end">
                <Link href={"/forgot-password"} 
                  className="text-xs font-semibold text-[#2463eb] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="mt-2 w-full justify-center"
            >
              {isSignin ? "Sign in" : "Create account"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#697784]">
            {isSignin ? "Don't have an account? " : "Already have an account? "}

            <Link href={isSignin ? "/signup" : "/signin"} 
                  className="font-semibold text-[#2463eb] hover:underline"
            >
              {isSignin ? "Sign up" : "Sign in"}
            </Link>

          </p>
        </Card>
      </main>

      {/* Bottom Footer */}
      <Footer
        logo={
          <BrandLogo
            href="/"
            name="sketchly"
            size="sm"
            icon={<Pencil className="h-3.5 w-3.5" />}
          />
        }
        tagline="Made for ideas that are still becoming."
        links={footerLinks}
      />
    </div>
  );
}
