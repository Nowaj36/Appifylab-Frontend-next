"use client";

import { fetcher } from "@/lib/fetcher";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const Register = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password2: "",
    agree: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password !== form.password2) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await fetcher("/auth/register", {
        method: "POST",
        body: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          password: form.password,
        },
      });

      // Save token in cookie if API returns it
      if (res.token) Cookies.set("token", res.token, { expires: 7 });
      toast.success("Signup Successful");

      router.push("/login");
    } catch (err: any) {
      setError(err.message || "Registration failed");
      toast.error(err.massage || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#F0F2F5] overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 pointer-events-none">
        <Image src="/images/shape1.svg" alt="shape" width={220} height={220} />
      </div>
      <div className="absolute top-0 right-0 pointer-events-none">
        <Image src="/images/shape2.svg" alt="shape2" width={600} height={320} />
      </div>
      <div className="absolute bottom-0 left-2/3 -translate-x-1/2 pointer-events-none">
        <Image src="/images/shape3.svg" alt="shape3" width={400} height={260} />
      </div>

      <div className="container mx-auto px-2 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Left illustration */}
          <div className="hidden md:flex justify-center">
            <Image
              src="/images/registration.png"
              alt="registration"
              width={1040}
              height={860}
            />
          </div>

          {/* Right form */}
          <div className="w-2/3 mx-auto bg-white rounded-md p-8">
            <div className="mb-6 text-center">
              <Image
                src="/images/logo.svg"
                width={160}
                height={60}
                alt="logo"
              />
            </div>

            <p className="text-gray-600 text-center mb-2">Get Started Now</p>
            <h4 className="text-2xl text-gray-600 text-center font-semibold mb-8">
              Registration
            </h4>

            <button className="w-full border rounded-lg py-3 flex items-center justify-center gap-3 mb-6">
              <Image
                src="/images/google.svg"
                width={24}
                height={24}
                alt="google"
              />
              <span className="text-gray-500">Register with Google</span>
            </button>

            <div className="text-center text-gray-500 mb-6">— Or —</div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block mb-2 text-gray-500 font-medium">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-500"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-gray-500 font-medium">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-500"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-gray-500 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-500"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              {error && <div className="text-sm text-red-600">{error}</div>}

              <div>
                <label className="block mb-2 text-gray-500 font-medium">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-500"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-500 font-medium">
                  Repeat Password
                </label>
                <input
                  type="password"
                  name="password2"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none text-gray-500"
                  value={form.password2}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="inline-flex items-center gap-2 text-gray-500">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={handleChange}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">
                    I agree to terms &amp; conditions
                  </span>
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg mt-2 disabled:opacity-60"
                  disabled={loading}
                >
                  {loading ? "Registering..." : "Create Account"}
                </button>
              </div>
            </form>

            <p className="text-center mt-6 text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
