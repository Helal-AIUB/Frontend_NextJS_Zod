"use client";

import { useState, FormEvent, JSX } from "react";
import { z } from "zod";
import Layout from "../layout";

// Zod schema
const registrationSchema = z
  .object({
    fullName: z
      .string()
      .min(5, { message: "Name must be at least 5 characters long" })
      .max(50, { message: "Name cannot exceed 50 characters" }),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(4, "Password must be at least 4 characters"),
    confirmpassword: z.string(),
    phone: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^\d{11}$/, "Phone number must be 11 digits"),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Passwords do not match",
    path: ["confirmpassword"],
  });

type RegistrationData = z.infer<typeof registrationSchema>;

export default function RegistrationPage(): JSX.Element {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmpassword, setConfirmPassword] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const result = registrationSchema.safeParse({
      fullName,
      email,
      password,
      confirmpassword,
      phone,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    console.log(result.data);
    setSuccess("Registration successfully completed!");

    console.log(result.data);
    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setPhone("");
    setError("");
  };

  return (
    <>
      <Layout>
        <center>
          <h5 className="text-2xl font-bold mb-4">Registration</h5>
        </center>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border border-gray-400 rounded px-3 py-2 w-full text-black mb-4 mt-1"
            />
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-400 rounded px-3 py-2 w-full text-black mb-4 mt-1"
            />
          </div>

          <div>
            <label>Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-gray-400 rounded px-3 py-2 w-full text-black mb-4 mt-1"
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-400 rounded px-3 py-2 w-full text-black mb-4 mt-1"
            />
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmpassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border border-gray-400 rounded px-3 py-2 w-full text-black mb-4 mt-1"
            />
          </div>

          {/* {error && <p>{error}</p>} */}

          {error && <p className="text-red-500 mb-4">{error}</p>}
          {success && (
            <p className="text-green-500 mb-4 font-semibold">{success}</p>
          )}

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Register
          </button>
        </form>
      </Layout>
    </>
  );
}
