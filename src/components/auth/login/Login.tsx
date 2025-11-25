"use client";
import { fetcher } from "@/lib/fetcher";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetcher("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      console.log(res, "checking login res");

      // Save token in cookie for 7 days
      Cookies.set("token", res.accessToken, { expires: 7 });
      toast.success("Login Successful");
      router.push("/feed");
    } catch (err: any) {
      setError(err.message || "Login failed");
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#F0F2F5] overflow-hidden">
      {/* Left shapes */}
      <div className="absolute top-0 left-0">
        <Image src="/images/shape1.svg" alt="shape" width={200} height={200} />
      </div>
      <div className="absolute top-0 right-0">
        <Image src="/images/shape2.svg" alt="shape" width={600} height={400} />
      </div>
      <div className="absolute bottom-0 left-2/3 -translate-x-1/2">
        <Image src="/images/shape3.svg" alt="shape" width={500} height={300} />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Left Image */}
          <div className="hidden md:block">
            <Image
              src="/images/login.png"
              width={600}
              height={600}
              alt="login"
            />
          </div>

          {/* Right Content */}
          <div className="max-w-md bg-white rounded-md p-10 mx-auto">
            <div className="mb-6">
              <Image
                src="/images/logo.svg"
                width={160}
                height={60}
                alt="logo"
              />
            </div>
            <p className="text-gray-600 mb-2">Welcome back</p>
            <h4 className="text-2xl font-semibold text-gray-800 mb-8">
              Login to your account
            </h4>

            {error && (
              <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
            )}

            {/* Form */}
            <div className="space-y-5">
              <div>
                <label className="block mb-2 text-gray-600 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-600 font-medium">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-600"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-600 gap-2">
                  <input type="checkbox" className="accent-blue-600" /> Remember
                  me
                </label>
                <p className="text-blue-600 cursor-pointer">Forgot password?</p>
              </div>

              <button
                type="button"
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login now"}
              </button>
            </div>

            <p className="text-center mt-6 text-gray-600">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-blue-600">
                Create New Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
