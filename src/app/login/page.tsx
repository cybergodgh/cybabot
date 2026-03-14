"use client";

import Link from "next/link";
import { useState } from "react";
import { Brain, ArrowLeft, Mail, Chrome, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { createBrowserClient } from "@supabase/ssr";

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setMessage(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setMessage({ type: "error", text: error.message });
      setLoading(false);
    }
  };

  const handleEmailSignIn = async () => {
    if (!email) {
      setMessage({ type: "error", text: "Please enter your email address" });
      return;
    }
    setLoading(true);
    setMessage(null);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Check your email for the magic link!" });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-md mx-auto">
          {/* Back Link */}
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <Card className="bg-card/80 backdrop-blur border-border">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center mb-4">
                <Brain className="w-8 h-8 text-black" />
              </div>
              <CardTitle className="text-2xl">Welcome to Cybabot</CardTitle>
              <CardDescription>
                Sign in to start building automated trading strategies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Google Sign In */}
              <Button 
                onClick={handleGoogleSignIn}
                className="w-full h-12 bg-white text-black hover:bg-gray-100"
              >
                <Chrome className="w-5 h-5 mr-2" />
                Continue with Google
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              {/* Email Sign In */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email address</label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-background border border-border rounded-md px-3 py-2"
                    onKeyDown={(e) => e.key === "Enter" && handleEmailSignIn()}
                  />
                  <Button 
                    onClick={handleEmailSignIn} 
                    className="bg-cyan-500 hover:bg-cyan-600 text-black"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
                    Send Magic Link
                  </Button>
                </div>
              </div>

              {/* Message Display */}
              {message && (
                <div className={`p-3 rounded-md text-sm ${
                  message.type === "success" 
                    ? "bg-green-500/20 text-green-400" 
                    : "bg-red-500/20 text-red-400"
                }`}>
                  {message.text}
                </div>
              )}

              <p className="text-xs text-center text-muted-foreground">
                By signing in, you agree to our{" "}
                <Link href="/terms" className="text-cyan-400 hover:underline">Terms of Service</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-cyan-400 hover:underline">Privacy Policy</Link>
              </p>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-cyan-400">30K+</div>
              <div className="text-xs text-muted-foreground">Active Traders</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">10K+</div>
              <div className="text-xs text-muted-foreground">Strategies Created</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">$2B+</div>
              <div className="text-xs text-muted-foreground">Traded Volume</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
