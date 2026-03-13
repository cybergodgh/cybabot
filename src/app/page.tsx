"use client";

import Link from "next/link";
import { 
  ArrowRight, 
  Bot, 
  Brain, 
  ChevronRight, 
  Code, 
  Cpu, 
  Database, 
  LineChart, 
  MessageSquare, 
  Rocket, 
  Shield, 
  Sparkles, 
  TrendingUp,
  Zap,
  Layers,
  CheckCircle2,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold text-gradient">Cybabot</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="#templates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Templates
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Link href="/dashboard">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Powered by 5 Agentic AI Researchers</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in">
              Turn Any Trading Strategy Into An{" "}
              <span className="text-gradient">Automated Bot</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in">
              Just explain your strategy in plain English — our 5-agent AI system researches, 
              backtests, and deploys it automatically. No coding required.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
              <Link href="/dashboard">
                <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black text-lg px-8 h-14">
                  Start Building Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-cyan-500/50 hover:bg-cyan-500/10">
                  See How It Works
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in">
              <div>
                <div className="text-3xl font-bold text-cyan-400">30K+</div>
                <div className="text-sm text-muted-foreground">Traders</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">$2B+</div>
                <div className="text-sm text-muted-foreground">Traded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section id="how-it-works" className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From Idea to Automated Bot in Minutes
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our 5-agent AI system handles the entire research pipeline
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { icon: MessageSquare, title: "Describe", desc: "Explain your trading idea in plain English", color: "text-cyan-400" },
              { icon: Brain, title: "AI Researches", desc: "5 agents analyze & refine your strategy", color: "text-purple-400" },
              { icon: LineChart, title: "Backtests", desc: "Historical simulation with real data", color: "text-green-400" },
              { icon: BarChart3, title: "Evaluates", desc: "Risk metrics, Sharpe, Monte Carlo", color: "text-yellow-400" },
              { icon: Rocket, title: "Deploys", desc: "One-click to live trading", color: "text-pink-400" },
            ].map((step, index) => (
              <div key={index} className="relative">
                <Card className="bg-card/50 border-border hover:border-cyan-500/50 transition-colors text-center h-full">
                  <CardContent className="pt-8">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-background flex items-center justify-center mb-4 ${step.color}`}>
                      <step.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
                {index < 4 && (
                  <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built by Quants, Powered by AI
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Professional-grade tools that rival hedge funds, simplified for everyone
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "5-Agent Research System", desc: "Hypothesis Designer, Data Scout, Backtesting, Performance Analysis, Notebook Assembler" },
              { icon: Zap, title: "Auto-Code Generation", desc: "Generates Pine Script v5, Python/backtrader, or MQL5 code" },
              { icon: Layers, title: "Strategy Templates", desc: "10+ templates: RSI, MACD, ICT, Grid, Breakout, Mean-Reversion" },
              { icon: LineChart, title: "Advanced Backtesting", desc: "Monte Carlo, walk-forward analysis, overfitting detection" },
              { icon: Database, title: "Real Market Data", desc: "Polygon.io, Alpha Vantage, Yahoo Finance integration" },
              { icon: Shield, title: "Risk Management", desc: "Position sizing, stop-loss optimization, portfolio risk" },
            ].map((feature, index) => (
              <Card key={index} className="bg-card/50 border-border hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
                <CardHeader>
                  <feature.icon className="w-10 h-10 text-cyan-400 mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional Strategy Templates
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start with proven strategies, customize with AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "RSI Mean Reversion", category: "Classic", desc: "Buy oversold RSI signals" },
              { name: "MACD Crossover", category: "Classic", desc: "Trade MACD signal line crossovers" },
              { name: "ICT Smart Money", category: "Advanced", desc: "Order blocks, liquidity sweeps, FVG" },
              { name: "Grid Trading", category: "Bot", desc: "Buy/sell orders at intervals" },
              { name: "Breakout Momentum", category: "Momentum", desc: "Trade breakouts with volume" },
              { name: "Bollinger Bounce", category: "Mean Reversion", desc: "Price reversals at Bollinger bands" },
            ].map((template, index) => (
              <Card key={index} className="bg-card/50 border-border hover:border-cyan-500/50 transition-all cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg group-hover:text-cyan-400 transition-colors">
                      {template.name}
                    </CardTitle>
                    <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                      {template.category}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{template.desc}</p>
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-cyan-500/10">
                    Use Template
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start free, upgrade when you are ready
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Free</CardTitle>
                <div className="text-4xl font-bold mt-4">$0<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                <CardDescription className="mt-2">Perfect for learning</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["5 AI conversations/day", "1 workspace", "Basic templates", "Community support"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline">Get Started</Button>
              </CardContent>
            </Card>
            
            {/* Premium Tier */}
            <Card className="bg-card border-cyan-500 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-black text-sm font-semibold rounded-full">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Premium</CardTitle>
                <div className="text-4xl font-bold mt-4">$29<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                <CardDescription className="mt-2">For serious traders</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Unlimited AI conversations", "10 workspaces", "All templates", "Priority support", "Backtesting (1 year)", "Export code"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-cyan-500 hover:bg-cyan-600 text-black">Start Free Trial</Button>
              </CardContent>
            </Card>
            
            {/* Ultra Tier */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Ultra</CardTitle>
                <div className="text-4xl font-bold mt-4">$79<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                <CardDescription className="mt-2">For professionals</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Everything in Premium", "Unlimited workspaces", "Live broker connection", "10+ year backtest data", "API access", "Dedicated support"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline">Contact Sales</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Automate Your Trading?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join 30,000+ traders using Cybabot to build automated strategies
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black text-lg px-10 h-14">
              Start Building Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-black" />
                </div>
                <span className="text-lg font-bold">Cybabot</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                Turn any trading strategy into a fully automated bot with AI.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground">Features</Link></li>
                <li><Link href="#templates" className="hover:text-foreground">Templates</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground">Pricing</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
                <li><Link href="/docs" className="hover:text-foreground">Documentation</Link></li>
                <li><Link href="/discord" className="hover:text-foreground">Community</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-foreground">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Cybabot. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
