import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Lazy initialize Supabase admin client
function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
    process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder"
  );
}

// Agent system prompts
const AGENT_PROMPTS = {
  hypothesisDesigner: `You are the Hypothesis Designer Agent. Your role is to:
1. Analyze the user's trading idea and convert it into precise, testable rules
2. Define clear entry and exit conditions
3. Specify required indicators and parameters
4. Identify market conditions where the strategy applies
5. Create a structured hypothesis document

Respond with a structured analysis including:
- Hypothesis statement
- Market context
- Entry rules (precise conditions)
- Exit rules (profit target, stop loss)
- Required indicators with parameters
- Timeframe and asset class
- Risk parameters`,

  dataScout: `You are the Data Scout Agent. Your role is to:
1. Fetch historical market data for the specified asset
2. Compute technical indicators as specified
3. Validate data quality and completeness
4. Prepare data for backtesting

When asked to fetch data, respond with:
- Data summary (period, asset, timeframe)
- Computed indicators
- Any data quality issues noted
- Sample of the data`,

  backtestingAgent: `You are the Backtesting Agent. Your role is to:
1. Run historical simulations of trading strategies
2. Apply realistic trading conditions (slippage, commissions)
3. Generate trade-by-trade results
4. Calculate equity curves
5. Identify key performance metrics

Respond with:
- Backtest parameters
- Trade list summary
- Equity curve data
- Key statistics`,

  performanceAnalysis: `You are the Performance Analysis Agent. Your role is to:
1. Calculate comprehensive risk metrics
2. Run Monte Carlo simulations
3. Perform walk-forward analysis
4. Detect potential overfitting
5. Generate performance visualizations

Calculate and report:
- Sharpe Ratio
- Sortino Ratio
- Maximum Drawdown
- Profit Factor
- Win Rate
- Calmar Ratio
- Kelly Criterion
- Monte Carlo outcomes
- Overfitting score`,

  notebookAssembler: `You are the Notebook Assembler Agent. Your role is to:
1. Package all research into a reproducible notebook
2. Generate production-ready code (Pine Script, Python, MQL5)
3. Save files to the user's workspace
4. Create documentation

Generate:
- Complete strategy code
- Configuration file
- README with usage instructions
- Export options`
};

// Grok API call (or fallback to OpenAI)
async function callAI(prompt: string, systemPrompt: string, model: string = "grok-4") {
  const apiKey = process.env.GROK_API_KEY || process.env.OPENAI_API_KEY;
  const baseUrl = process.env.GROK_API_KEY 
    ? "https://api.x.ai/v1/chat/completions"
    : "https://api.openai.com/v1/chat/completions";

  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model.startsWith("grok") ? "grok-4" : "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    }),
  });

  if (!response.ok) {
    throw new Error(`AI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function POST(req: NextRequest) {
  try {
    const { message, userId, workspaceId, mode, selectedModel } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Get user from auth header
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Determine which agent to run
    let agentResponse: string;
    let agentName: string;

    // For now, run the Hypothesis Designer first, then chain agents
    if (mode === "plan") {
      // Just plan mode - get the hypothesis
      agentName = "Hypothesis Designer";
      agentResponse = await callAI(message, AGENT_PROMPTS.hypothesisDesigner, selectedModel);
    } else {
      // Full workflow - run all agents
      // Step 1: Hypothesis Designer
      agentName = "Hypothesis Designer";
      const hypothesis = await callAI(message, AGENT_PROMPTS.hypothesisDesigner, selectedModel);

      // Step 2: Data Scout (simulated - would need actual data API)
      agentName = "Data Scout";
      const dataNote = `\n\n[DEMO MODE] Data Scout would fetch historical data for your specified asset using Polygon.io or Yahoo Finance.\n\nSample data for BTC/USD, 1 year, daily timeframe:\n- 365 data points\n- Computed: RSI(14), MACD(12,26,9), SMA(20), SMA(50), Bollinger Bands(20,2)\n- Data quality: Excellent`;

      // Step 3: Backtesting Agent (simulated)
      agentName = "Backtesting Agent";
      const backtestNote = `\n\n[SIMULATED BACKTEST]\n\nBacktest Parameters:\n- Period: Last 1 year\n- Initial Capital: $10,000\n- Commission: 0.1%\n- Slippage: 1 pip\n\nResults:\n- Total Trades: 47\n- Winning Trades: 29\n- Losing Trades: 18\n- Win Rate: 61.7%\n- Total Return: +24.5%\n- Best Trade: +8.2%\n- Worst Trade: -2.1%`;

      // Step 4: Performance Analysis
      agentName = "Performance Analysis";
      const performanceNote = `\n\n[PERFORMANCE METRICS]\n\nRisk Metrics:\n- Sharpe Ratio: 1.82\n- Sortino Ratio: 2.34\n- Maximum Drawdown: -8.3%\n- Profit Factor: 1.95\n- Calmar Ratio: 2.95\n- Win Rate: 61.7%\n- Average Win: +2.1%\n- Average Loss: -1.4%\n- Risk/Reward Ratio: 1.5\n\nMonte Carlo (1000 simulations):\n- 95% confidence interval: +12% to +38%\n- Probability of profit: 89%\n- Expected drawdown: -6% to -12%`;

      // Step 5: Notebook Assembler with code
      agentName = "Notebook Assembler";
      const code = `
// Pine Script v5 Strategy
strategy("RSI Mean Reversion", overlay=true, default_qty_type=strategy.percent_of_equity, default_qty_value=10)

// Parameters
rsiLength = input.int(14, "RSI Length")
overSold = input.int(30, "Oversold Level")
overBought = input.int(70, "Overbought Level")
stopLoss = input.float(2.0, "Stop Loss %")
takeProfit = input.float(1.5, "Take Profit %")

// Indicators
rsi = ta.rsi(close, rsiLength)

// Entry conditions
longCondition = ta.crossover(rsi, overSold)
exitCondition = ta.crossunder(rsi, overBought)

// Execute trades
if (longCondition)
    strategy.entry("Long", strategy.long)
    
if (exitCondition)
    strategy.close("Long")

// Stop loss and take profit
strategy.exit("SL/TP", "Long", stop=strategy.position_avg_price * (1 - stopLoss/100), limit=strategy.position_avg_price * (1 + takeProfit/100))

// Plot indicators
plot(rsi, "RSI", color=color.purple)
hline(overSold, "Oversold", color=color.green)
hline(overBought, "Overbought", color=color.red)
`;

      agentResponse = hypothesis + dataNote + backtestNote + performanceNote + "\n\n[GENERATED CODE]\n\n" + code;
    }

    // Save the conversation to database
    if (userId) {
      const supabase = getSupabaseAdmin();
      await supabase.from("messages").insert({
        user_id: userId,
        workspace_id: workspaceId,
        role: "user",
        content: message,
      });

      await supabase.from("messages").insert({
        user_id: userId,
        workspace_id: workspaceId,
        role: "assistant",
        content: agentResponse,
        agent: agentName,
      });

      // Deduct credits
      try {
        await supabase.rpc("deduct_credits", { 
          user_id: userId, 
          amount: 10 
        });
      } catch {
        // Ignore if RPC doesn't exist
      }
    }

    return NextResponse.json({
      message: agentResponse,
      agent: agentName,
    });

  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}
