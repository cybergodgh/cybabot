-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  credits INTEGER DEFAULT 100,
  subscription_tier TEXT DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Workspaces table
CREATE TABLE public.workspaces (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Files table
CREATE TABLE public.files (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'file' or 'folder'
  language TEXT, -- 'pinescript', 'python', 'mql5', 'json'
  content TEXT,
  parent_id UUID REFERENCES public.files(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages table (chat history)
CREATE TABLE public.messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  role TEXT NOT NULL, -- 'user', 'assistant', 'system'
  content TEXT NOT NULL,
  agent TEXT, -- 'Hypothesis Designer', 'Data Scout', etc.
  token_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Backtests table
CREATE TABLE public.backtests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  parameters JSONB,
  results JSONB,
  equity_curve JSONB,
  trades JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Strategies table
CREATE TABLE public.strategies (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  code TEXT NOT NULL,
  language TEXT NOT NULL, -- 'pinescript', 'python', 'mql5'
  parameters JSONB,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Templates table (pre-built strategy templates)
CREATE TABLE public.templates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  code TEXT NOT NULL,
  language TEXT NOT NULL,
  parameters JSONB,
  image_url TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Credit transactions
CREATE TABLE public.credit_transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,
  type TEXT NOT NULL, -- 'purchase', 'usage', 'bonus', 'refund'
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- API Keys table
CREATE TABLE public.api_keys (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  key_hash TEXT NOT NULL,
  last_used TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_workspaces_user_id ON public.workspaces(user_id);
CREATE INDEX idx_files_workspace_id ON public.files(workspace_id);
CREATE INDEX idx_messages_user_id ON public.messages(user_id);
CREATE INDEX idx_messages_workspace_id ON public.messages(workspace_id);
CREATE INDEX idx_backtests_user_id ON public.backtests(user_id);
CREATE INDEX idx_strategies_user_id ON public.strategies(user_id);
CREATE INDEX idx_credit_transactions_user_id ON public.credit_transactions(user_id);

-- Row Level Security (RLS) policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.backtests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.strategies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;

-- Profile policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Workspace policies
CREATE POLICY "Users can view own workspaces" ON public.workspaces
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create workspaces" ON public.workspaces
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workspaces" ON public.workspaces
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own workspaces" ON public.workspaces
  FOR DELETE USING (auth.uid() = user_id);

-- Files policies
CREATE POLICY "Users can view own files" ON public.files
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.workspaces
      WHERE id = files.workspace_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create files" ON public.files
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.workspaces
      WHERE id = files.workspace_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own files" ON public.files
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.workspaces
      WHERE id = files.workspace_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own files" ON public.files
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.workspaces
      WHERE id = files.workspace_id AND user_id = auth.uid()
    )
  );

-- Messages policies
CREATE POLICY "Users can view own messages" ON public.messages
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create messages" ON public.messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Backtests policies
CREATE POLICY "Users can view own backtests" ON public.backtests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create backtests" ON public.backtests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Strategies policies
CREATE POLICY "Users can view own strategies" ON public.strategies
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create strategies" ON public.strategies
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own strategies" ON public.strategies
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own strategies" ON public.strategies
  FOR DELETE USING (auth.uid() = user_id);

-- Templates policies (read-only for all)
CREATE POLICY "Anyone can view templates" ON public.templates
  FOR SELECT USING (true);

-- Credit transactions policies
CREATE POLICY "Users can view own credit transactions" ON public.credit_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create credit transactions" ON public.credit_transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, credits)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    100 -- Default credits for new users
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to deduct credits
CREATE OR REPLACE FUNCTION public.deduct_credits(user_id UUID, amount INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
  current_credits INTEGER;
BEGIN
  SELECT credits INTO current_credits FROM public.profiles WHERE id = user_id;
  
  IF current_credits < amount THEN
    RETURN FALSE;
  END IF;
  
  UPDATE public.profiles 
  SET credits = credits - amount 
  WHERE id = user_id;
  
  INSERT INTO public.credit_transactions (user_id, amount, type, description)
  VALUES (user_id, -amount, 'usage', 'AI conversation');
  
  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Seed default templates
INSERT INTO public.templates (name, description, category, code, language, parameters, is_premium) VALUES
('RSI Mean Reversion', 'Classic RSI oversold/overbought strategy', 'Classic', 
'// RSI Mean Reversion Strategy
strategy("RSI Mean Reversion", overlay=true)

rsiLength = input.int(14)
overSold = input.int(30)
overBought = input.int(70)

rsi = ta.rsi(close, rsiLength)

longCondition = ta.crossover(rsi, overSold)
exitCondition = ta.crossunder(rsi, overBought)

if (longCondition)
    strategy.entry("Long", strategy.long)
if (exitCondition)
    strategy.close("Long")

plot(rsi, "RSI", color=color.purple)
hline(overSold)
hline(overBought)', 
'pinescript', '{"rsiLength": 14, "overSold": 30, "overBought": 70}', false),

('MACD Crossover', 'MACD signal line crossovers', 'Classic',
'// MACD Crossover Strategy
strategy("MACD Crossover", overlay=true)

[macdLine, signalLine, hist] = ta.macd(close, 12, 26, 9)

longCondition = ta.crossover(macdLine, signalLine)
shortCondition = ta.crossunder(macdLine, signalLine)

if (longCondition)
    strategy.entry("Long", strategy.long)
if (shortCondition)
    strategy.entry("Short", strategy.short)

plot(macdLine, "MACD", color=color.blue)
plot(signalLine, "Signal", color=color.orange)
plot(hist, "Histogram", color=hist >= 0 ? color.green : color.red)',
'pinescript', '{"fast": 12, "slow": 26, "signal": 9}', false),

('Moving Average Cross', 'Dual MA crossover entry system', 'Classic',
'// Moving Average Crossover
strategy("MA Crossover", overlay=true)

fastLength = input.int(9, "Fast MA")
slowLength = input.int(21, "Slow MA")

fastMA = ta.sma(close, fastLength)
slowMA = ta.sma(close, slowLength)

longCondition = ta.crossover(fastMA, slowMA)
shortCondition = ta.crossover(slowMA, fastMA)

if (longCondition)
    strategy.entry("Long", strategy.long)
if (shortCondition)
    strategy.entry("Short", strategy.short)

plot(fastMA, "Fast", color=color.green)
plot(slowMA, "Slow", color=color.red)',
'pinescript', '{"fastLength": 9, "slowLength": 21}', false),

('Bollinger Bounce', 'Trade price reversals at Bollinger bands', 'Mean Reversion',
'// Bollinger Bounce Strategy
strategy("Bollinger Bounce", overlay=true)

length = input.int(20, "BB Length")
mult = input.float(2.0, "BB StdDev")

[bbUpper, bbMiddle, bbLower] = ta.bb(close, length, mult)

longCondition = close < bbLower
exitCondition = close > bbMiddle

if (longCondition)
    strategy.entry("Long", strategy.long)
if (exitCondition)
    strategy.close("Long")

plot(bbUpper, "Upper", color=color.red)
plot(bbMiddle, "Middle", color=color.blue)
plot(bbLower, "Lower", color=color.green)
fill(plot(bbUpper), plot(bbLower))',
'pinescript', '{"length": 20, "mult": 2.0}', false),

('Grid Trading', 'Place buy/sell orders at regular intervals', 'Bot',
'// Grid Trading Strategy
strategy("Grid Trading", overlay=true, default_qty_type=strategy.cash, default_qty_value=1000)

gridSize = input.float(1.0, "Grid Size %")
gridLevels = input.int(10, "Grid Levels")

var float[] prices = array.new_float()
var bool init = false

if not init
    for i = 0 to gridLevels - 1
        array.push(prices, close * (1 - gridSize/100 * (i - gridLevels/2)))
    init := true

for i = 0 to gridLevels - 1
    price = array.get(prices, i)
    if close < price
        strategy.entry("Grid" + str.tostring(i), strategy.long, limit=price)
    if close > price * (1 + gridSize/100)
        strategy.close("Grid" + str.tostring(i))',
'pinescript', '{"gridSize": 1.0, "gridLevels": 10}', false),

('ICT Smart Money', 'Order block, liquidity sweeps, fair value gaps', 'Advanced',
'// ICT Smart Money Concepts
strategy("ICT Smart Money", overlay=true)

showOrderBlocks = input.bool(true, "Show Order Blocks")
showFVG = input.bool(true, "Show FVG")

// Find order blocks (last bearish/bullish candle before trend change)
bullishOB = ta.lowest(ta.barssince(close < open) + 1)
bearishOB = ta.highest(ta.barssince(close > open) + 1)

// FVG (Fair Value Gap)
fvgUp = low[2] > high[1]
fvgDown = high[2] < low[1]

// Entry signals
longSignal = fvgUp or close > bullishOB
shortSignal = fvgDown or close < bearishOB

if (longSignal)
    strategy.entry("Long", strategy.long)
if (shortSignal)
    strategy.entry("Short", strategy.short)',
'pinescript', '{}', true),

('Breakout Momentum', 'Trade breakouts with volume confirmation', 'Momentum',
'// Breakout Momentum Strategy
strategy("Breakout Momentum", overlay=true)

lookback = input.int(20, "Lookback")
volumeMA = input.int(20, "Volume MA")

highestHigh = ta.highest(high, lookback)
volumeAvg = ta.sma(volume, volumeMA)

breakout = close > highestHigh[1]
volumeConfirm = volume > volumeAvg * 1.5

if (breakout and volumeConfirm)
    strategy.entry("Long", strategy.long)

plot(highestHigh, "Highest High", color=color.red)',
'pinescript', '{"lookback": 20, "volumeMA": 20}', false),

('Trend Following', 'Follow the trend with ATR stops', 'Momentum',
'// Trend Following with ATR
strategy("Trend Following ATR", overlay=true)

maLength = input.int(50, "MA Length")
atrLength = input.int(14, "ATR Length")
atrMultiplier = input.float(3.0, "ATR Multiplier")

ma = ta.sma(close, maLength)
atr = ta.atr(atrLength)

trend = close > ma
stopLevel = close - atr * atrMultiplier

if (trend)
    strategy.entry("Long", strategy.long)
    strategy.exit("Stop", "Long", stop=stopLevel)

plot(ma, "MA", color=color.blue)
plot(stopLevel, "Stop", color=color.red, style=plot.style_line)',
'pinescript', '{"maLength": 50, "atrLength": 14, "atrMultiplier": 3.0}', false),

('Volume Profile', 'Trade based on volume at price levels', 'Advanced',
'// Volume Profile Strategy
strategy("Volume Profile", overlay=true)

lookback = input.int(20, "Lookback Period")

// Simple volume profile concept
volumeHigh = ta.highest(volume, lookback)
avgVolume = ta.sma(volume, lookback)

highVolumeZone = volume > volumeHigh * 0.8
volumeSpike = volume > avgVolume * 2

if (highVolumeZone and close > open)
    strategy.entry("Long", strategy.long)

plot(volumeHigh, "High Volume", color=color.yellow)',
'pinescript', '{"lookback": 20}', true),

('Scalping Strategy', 'Quick trades on small price movements', 'Intraday',
'// Scalping Strategy
strategy("Scalp", overlay=true, default_qty_type=strategy.percent_of_equity, default_qty_value=10)

emaFast = input.int(5, "Fast EMA")
emaSlow = input.int(13, "Slow EMA")
profitTarget = input.float(0.5, "Profit Target %")
stopLoss = input.float(0.3, "Stop Loss %")

fastEMA = ta.ema(close, emaFast)
slowEMA = ta.ema(close, emaSlow)

longCondition = ta.crossover(fastEMA, slowEMA)

if (longCondition)
    strategy.entry("Long", strategy.long)
    strategy.exit("Exit", "Long", profit=close * profitTarget / 100, loss=close * stopLoss / 100)

plot(fastEMA, "Fast", color=color.green)
plot(slowEMA, "Slow", color=color.red)',
'pinescript', '{"emaFast": 5, "emaSlow": 13, "profitTarget": 0.5, "stopLoss": 0.3}', false);
