"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Bot, 
  Send, 
  Plus, 
  FolderOpen, 
  FileCode, 
  FileText, 
  Settings, 
  ChevronRight, 
  ChevronDown,
  Play,
  Save,
  Download,
  Trash2,
  MoreVertical,
  Terminal,
  BarChart3,
  Zap,
  Brain,
  Database,
  LineChart,
  BarChart,
  User,
  LogOut,
  CreditCard,
  Menu,
  X,
  Copy,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Wallet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  agent?: string;
}

interface FileNode {
  id: string;
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
  content?: string;
  language?: string;
}

interface AgentStatus {
  agent: string;
  status: "idle" | "running" | "completed" | "error";
  message?: string;
}

export default function DashboardPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [files, setFiles] = useState<FileNode[]>([
    {
      id: "1",
      name: "My Strategies",
      type: "folder",
      children: [
        { id: "2", name: "rsi_strategy.pine", type: "file", language: "pinescript" },
        { id: "3", name: "macd_bot.py", type: "file", language: "python" },
      ]
    },
    {
      id: "4",
      name: "Backtests",
      type: "folder",
      children: [
        { id: "5", name: "results.json", type: "file", language: "json" },
      ]
    }
  ]);
  const [selectedFile, setSelectedFile] = useState<string | null>("2");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["1", "4"]));
  const [agentStatuses, setAgentStatuses] = useState<AgentStatus[]>([
    { agent: "Hypothesis Designer", status: "idle" },
    { agent: "Data Scout", status: "idle" },
    { agent: "Backtesting Agent", status: "idle" },
    { agent: "Performance Analysis", status: "idle" },
    { agent: "Notebook Assembler", status: "idle" },
  ]);
  const [mode, setMode] = useState<"chat" | "backtest">("chat");
  const [selectedModel, setSelectedModel] = useState("grok-4");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock credit balance
  const [credits, setCredits] = useState(150);

  useEffect(() => {
    // Add welcome message
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: `👋 Welcome to Cybabot! 

I'm your AI-powered trading strategy assistant. I can help you:

• **Build strategies** - Describe your trading idea and I'll convert it into code
• **Backtest** - Run historical simulations with real market data
• **Analyze** - Evaluate performance with Sharpe, Sortino, Max Drawdown
• **Deploy** - Generate production-ready code for TradingView, Python, or MQL5

Try saying something like:
> "Create a mean reversion strategy using RSI on BTC/USD with 14 period and 30/70 oversold/overbought levels"

What would you like to build today?`,
        timestamp: new Date(),
      }
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate agent workflow
    setAgentStatuses([
      { agent: "Hypothesis Designer", status: "running", message: "Analyzing your trading idea..." },
      { agent: "Data Scout", status: "idle" },
      { agent: "Backtesting Agent", status: "idle" },
      { agent: "Performance Analysis", status: "idle" },
      { agent: "Notebook Assembler", status: "idle" },
    ]);

    // Simulate response delay
    setTimeout(() => {
      setAgentStatuses([
        { agent: "Hypothesis Designer", status: "completed", message: "Hypothesis defined" },
        { agent: "Data Scout", status: "running", message: "Fetching BTC/USD data..." },
        { agent: "Backtesting Agent", status: "idle" },
        { agent: "Performance Analysis", status: "idle" },
        { agent: "Notebook Assembler", status: "idle" },
      ]);
    }, 1500);

    setTimeout(() => {
      setAgentStatuses([
        { agent: "Hypothesis Designer", status: "completed" },
        { agent: "Data Scout", status: "completed", message: "Data fetched successfully" },
        { agent: "Backtesting Agent", status: "running", message: "Running backtest simulation..." },
        { agent: "Performance Analysis", status: "idle" },
        { agent: "Notebook Assembler", status: "idle" },
      ]);
    }, 3000);

    setTimeout(() => {
      setAgentStatuses([
        { agent: "Hypothesis Designer", status: "completed" },
        { agent: "Data Scout", status: "completed" },
        { agent: "Backtesting Agent", status: "completed", message: "Backtest complete" },
        { agent: "Performance Analysis", status: "running", message: "Calculating risk metrics..." },
        { agent: "Notebook Assembler", status: "idle" },
      ]);
    }, 5000);

    setTimeout(() => {
      setAgentStatuses([
        { agent: "Hypothesis Designer", status: "completed" },
        { agent: "Data Scout", status: "completed" },
        { agent: "Backtesting Agent", status: "completed" },
        { agent: "Performance Analysis", status: "completed", message: "Analysis complete" },
        { agent: "Notebook Assembler", status: "completed", message: "Code generated" },
      ]);

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I've created an RSI Mean Reversion strategy for BTC/USD. Here's what was generated:

## Strategy Summary

**Entry Rules:**
- RSI(14) crosses below 30 (oversold)
- Wait for RSI to cross back above 30

**Exit Rules:**
- RSI crosses above 70 (overbought)
- Stop loss: 2% below entry
- Take profit: 1.5% above entry

## Backtest Results (1 Year)

| Metric | Value |
|--------|-------|
| Total Return | +24.5% |
| Sharpe Ratio | 1.82 |
| Max Drawdown | -8.3% |
| Win Rate | 62% |
| Profit Factor | 1.95 |
| Total Trades | 47 |

The strategy has been saved to \`rsi_strategy.pine\`. Would you like me to:
- Run additional backtest configurations?
- Modify the strategy parameters?
- Generate Python code for live trading?`,
        timestamp: new Date(),
        agent: "Notebook Assembler"
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      setCredits(prev => prev - 10);
    }, 6500);
  };

  const toggleFolder = (id: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map(node => (
      <div key={node.id}>
        <div
          className={cn(
            "flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer hover:bg-cyan-500/10 transition-colors",
            selectedFile === node.id && "bg-cyan-500/20 text-cyan-400"
          )}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => node.type === "folder" ? toggleFolder(node.id) : setSelectedFile(node.id)}
        >
          {node.type === "folder" ? (
            <>
              {expandedFolders.has(node.id) ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
              <FolderOpen className="w-4 h-4 text-yellow-400" />
            </>
          ) : (
            <>
              <div className="w-4" />
              {node.language === "pinescript" ? (
                <FileCode className="w-4 h-4 text-green-400" />
              ) : node.language === "python" ? (
                <FileCode className="w-4 h-4 text-blue-400" />
              ) : (
                <FileText className="w-4 h-4 text-gray-400" />
              )}
            </>
          )}
          <span className="text-sm truncate">{node.name}</span>
        </div>
        {node.type === "folder" && expandedFolders.has(node.id) && node.children && (
          <div>{renderFileTree(node.children, depth + 1)}</div>
        )}
      </div>
    ));
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className={cn(
        "border-r border-border flex flex-col transition-all duration-300",
        sidebarOpen ? "w-64" : "w-0"
      )}>
        {/* Logo */}
        <div className="p-4 border-b border-border flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
            <Brain className="w-4 h-4 text-black" />
          </div>
          <span className="font-bold text-gradient">Cybabot</span>
        </div>

        {/* File Explorer */}
        <div className="flex-1 overflow-auto p-2">
          <div className="flex items-center justify-between px-2 py-1 mb-2">
            <span className="text-xs font-semibold text-muted-foreground uppercase">Workspace</span>
            <Button variant="ghost" size="icon" className="w-6 h-6">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {renderFileTree(files)}
        </div>

        {/* Bottom Actions */}
        <div className="p-2 border-t border-border">
          <Button variant="ghost" className="w-full justify-start gap-2" size="sm">
            <Wallet className="w-4 h-4" />
            <span>{credits} Credits</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" size="sm">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            
            {/* Mode Toggle */}
            <div className="flex items-center bg-card rounded-lg p-1">
              <Button
                variant={mode === "chat" ? "default" : "ghost"}
                size="sm"
                className="h-8"
                onClick={() => setMode("chat")}
              >
                <Bot className="w-4 h-4 mr-2" />
                Chat
              </Button>
              <Button
                variant={mode === "backtest" ? "default" : "ghost"}
                size="sm"
                className="h-8"
                onClick={() => setMode("backtest")}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Backtest
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Model Selector */}
            <select 
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-card border border-border rounded-md px-3 py-1.5 text-sm"
            >
              <option value="grok-4">Grok-4 (Recommended)</option>
              <option value="claude-4">Claude 4 Opus</option>
              <option value="gpt-4o">GPT-4o</option>
            </select>

            {/* User Menu */}
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Agent Status Bar */}
        <div className="h-12 border-b border-border flex items-center gap-2 px-4 overflow-x-auto">
          {agentStatuses.map((agent, index) => (
            <div 
              key={agent.agent}
              className={cn(
                "flex items-center gap-2 px-3 py-1 rounded-full text-xs whitespace-nowrap",
                agent.status === "running" && "bg-cyan-500/20 text-cyan-400",
                agent.status === "completed" && "bg-green-500/20 text-green-400",
                agent.status === "error" && "bg-red-500/20 text-red-400",
                agent.status === "idle" && "bg-muted text-muted-foreground"
              )}
            >
              {agent.status === "running" && <RefreshCw className="w-3 h-3 animate-spin" />}
              {agent.status === "completed" && <CheckCircle2 className="w-3 h-3" />}
              {agent.status === "error" && <AlertCircle className="w-3 h-3" />}
              {agent.status === "idle" && <Clock className="w-3 h-3" />}
              {agent.agent}
            </div>
          ))}
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                message.role === "user" ? "bg-cyan-500" : "bg-purple-500",
                message.role === "system" && "bg-yellow-500"
              )}>
                {message.role === "user" ? (
                  <User className="w-4 h-4 text-black" />
                ) : message.role === "system" ? (
                  <Zap className="w-4 h-4 text-black" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              <div className={cn(
                "max-w-[70%] rounded-lg p-4",
                message.role === "user" ? "bg-cyan-500/20" : "bg-card border border-border"
              )}>
                {message.agent && (
                  <div className="text-xs text-cyan-400 mb-1">{message.agent}</div>
                )}
                <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                <div className="text-xs text-muted-foreground mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Describe your trading strategy in plain English..."
                className="w-full bg-card border border-border rounded-lg pl-4 pr-20 py-3 text-sm resize-none h-14 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                rows={1}
              />
              <div className="absolute right-2 bottom-2 flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="w-8 h-8"
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Model: {selectedModel}</span>
              <span>Cost: ~10 credits</span>
            </div>
            <span>Press Enter to send, Shift+Enter for new line</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Quick Stats */}
      <aside className="w-72 border-l border-border p-4 overflow-auto hidden lg:block">
        <h3 className="font-semibold mb-4">Quick Stats</h3>
        
        <div className="space-y-4">
          {/* Account Balance */}
          <Card className="bg-card/50">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Balance</span>
                <Wallet className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold">$10,000</div>
              <div className="text-xs text-green-400">+24.5% all time</div>
            </CardContent>
          </Card>

          {/* Recent Trades */}
          <Card className="bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Recent Trades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { pair: "BTC/USD", side: "long", pnl: "+2.3%", time: "2h ago" },
                  { pair: "ETH/USD", side: "short", pnl: "-0.8%", time: "5h ago" },
                  { pair: "SOL/USD", side: "long", pnl: "+1.5%", time: "1d ago" },
                ].map((trade, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      {trade.side === "long" ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                      <span>{trade.pair}</span>
                    </div>
                    <span className={trade.pnl.startsWith("+") ? "text-green-400" : "text-red-400"}>
                      {trade.pnl}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Strategies */}
          <Card className="bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Active Strategies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: "RSI Reversion", status: "running", pnl: "+12%" },
                  { name: "MACD Cross", status: "paused", pnl: "+5%" },
                  { name: "Grid Bot", status: "running", pnl: "+8%" },
                ].map((strategy, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span>{strategy.name}</span>
                    <span className="text-green-400">{strategy.pnl}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </aside>
    </div>
  );
}
