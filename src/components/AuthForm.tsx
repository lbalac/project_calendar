"use client";

import { SyntheticEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/AuthProvider"

type Mode = "login" | "register";

export default function AuthForm({ mode }: { mode: Mode }) {

    const router = useRouter()
    const { refresh } = useAuth()

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pwd, setPwd] = useState("");

    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(false);
    const title = mode === "login" ? "Prijavi se na svoj nalog" : "Napravi novi nalog";
    const btnLabel = mode === "login" ? "Prijavi se" : "Napravi nalog";
    const switchLine =
        mode === "login"
            ? (["Niste registrovani?", "Registruj se", "/register"] as const)
            : (["Već imate nalog?", "Prijavi se", "/login"] as const);

    //SUBMIT
    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();


        const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register"
        const body = mode === "login" ? { email, password: pwd } : { name, email, password: pwd }

        const res = await fetch(endpoint, {
            method: "POST",
            credentials: "include", //dozvoljava da na backu postavimo cookie
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        })

        if (!res.ok) {
            let data;
            try {
                data = await res.json()
            } catch {
                data = "Unknown error code"
            }
            setErr("Greska pri autentifikaciji" + (data as string))
            return
        }
        router.refresh()
        await refresh()
        router.push("/")

    }

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                    alt="FONartice"
                    className="mx-auto h-10 w-auto"
                />
                <h1 className="mt-4 text-center text-xl font-bold text-indigo-600">FONartice</h1>
                <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
                    {title}
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {mode === "register" && (
                        <div>
                            <label className="block text-sm font-medium text-gray-900">Ime i prezime</label>
                            <input
                                type="text"
                                required
                                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none sm:text-sm"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-900">Email adresa</label>
                        <input
                            type="email"
                            required
                            className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none sm:text-sm"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-900">Lozinka</label>
                        <input
                            type="password"
                            required
                            autoComplete={mode === "login" ? "current-password" : "new-password"}
                            className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base placeholder:text-gray-400 focus:border-indigo-600 focus:outline-none sm:text-sm"
                            onChange={(e) => setPwd(e.target.value)}
                            value={pwd}
                        />
                    </div>

                    {err && <p className="text-sm text-red-600">{err}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-2 focus:outline-indigo-600"
                    >
                        {loading ? "Obrada..." : btnLabel}
                    </button>
                </form>

                <p className="mt-10 text-center text-sm text-gray-500">
                    {switchLine[0]}{" "}
                    <Link href={switchLine[2]} className="font-semibold text-indigo-600 hover:text-indigo-500">
                        {switchLine[1]}
                    </Link>
                </p>
            </div>
        </div>
    );
}