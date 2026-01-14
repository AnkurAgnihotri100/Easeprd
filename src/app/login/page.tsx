"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LayoutDashboard } from "lucide-react";

export default function LoginPage() {
    const { data: session } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (session) {
            router.push("/upload");
        }
    }, [session, router]);

    return (
        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "var(--color-bg)",
            }}
        >
            <div className="card" style={{ width: "100%", maxWidth: "400px", textAlign: "center" }}>
                <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "center", color: "var(--color-primary)" }}>
                    <LayoutDashboard size={48} />
                </div>
                <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Product Intelligence</h1>
                <p className="text-muted" style={{ marginBottom: "2rem" }}>
                    Sign in to access your insights
                </p>
                <button
                    className="btn btn-primary"
                    onClick={() => signIn("google", { callbackUrl: "/upload" })}
                    style={{ width: "100%", padding: "0.75rem", fontSize: "1rem" }}
                >
                    Sign in with Google
                </button>
            </div>
        </div>
    );
}
