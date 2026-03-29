import { useState } from 'react'

const exercises = [
  {
    id: 1,
    title: "Mark-to-Market P&L Calculator",
    category: "Finance + Python",
    difficulty: "Easy",
    description: `Write a function mtm_pnl(trades, current_price) that takes:
- trades: a list of dicts [{"qty": 1000, "entry_price": 75.0}, {"qty": -500, "entry_price": 80.0}]
  (positive qty = long, negative = short)
- current_price: float (e.g. 78.0)

Return the total unrealized P&L across all trades.

Example:
  mtm_pnl([{"qty": 1000, "entry_price": 75}, {"qty": -500, "entry_price": 80}], 78.0)
  → 1000*(78-75) + (-500)*(78-80) = 3000 + 1000 = 4000.0`,
    solution: `def mtm_pnl(trades, current_price):
    total_pnl = 0
    for trade in trades:
        qty = trade["qty"]
        entry = trade["entry_price"]
        pnl = qty * (current_price - entry)
        total_pnl += pnl
    return total_pnl

# Test
trades = [{"qty": 1000, "entry_price": 75}, {"qty": -500, "entry_price": 80}]
print(mtm_pnl(trades, 78.0))  # → 4000.0`
  },
  {
    id: 2,
    title: "Find Maximum & Its Index in a List",
    category: "Algorithms",
    difficulty: "Easy",
    description: `Write a function find_max(lst) that takes a list of numbers and returns a tuple (max_value, index) WITHOUT using the built-in max() function.

Example:
  find_max([3, 7, 2, 9, 4]) → (9, 3)
  find_max([-5, -1, -8]) → (-1, 1)

Handle edge case: if list is empty, return None.`,
    solution: `def find_max(lst):
    if not lst:
        return None
    max_val = lst[0]
    max_idx = 0
    for i in range(1, len(lst)):
        if lst[i] > max_val:
            max_val = lst[i]
            max_idx = i
    return (max_val, max_idx)

# Tests
print(find_max([3, 7, 2, 9, 4]))   # → (9, 3)
print(find_max([-5, -1, -8]))       # → (-1, 1)
print(find_max([]))                  # → None`
  },
  {
    id: 3,
    title: "Detect Local Maxima in a Price Series",
    category: "Algorithms",
    difficulty: "Medium",
    description: `Write a function local_maxima(prices) that takes a list of prices and returns a list of tuples (index, value) for each local maximum.

A local maximum is a value that is strictly greater than both its neighbors.
The first and last elements cannot be local maxima.

Example:
  local_maxima([1, 3, 2, 5, 4, 6, 1]) → [(1, 3), (3, 5), (5, 6)]
  local_maxima([1, 2, 3]) → []`,
    solution: `def local_maxima(prices):
    result = []
    for i in range(1, len(prices) - 1):
        if prices[i] > prices[i-1] and prices[i] > prices[i+1]:
            result.append((i, prices[i]))
    return result

# Tests
print(local_maxima([1, 3, 2, 5, 4, 6, 1]))  # → [(1, 3), (3, 5), (5, 6)]
print(local_maxima([1, 2, 3]))                # → []
print(local_maxima([5, 1, 5, 1, 5]))          # → [(2, 5)]`
  },
  {
    id: 4,
    title: "Sort Strings by Character Encoding (Custom Sort)",
    category: "Strings & Sorting",
    difficulty: "Medium",
    description: `Write a function sort_columns(columns) that takes a list of column names (strings) and returns them sorted by:
1. First by length (shortest first)
2. If same length, alphabetically (case-insensitive)

Example:
  sort_columns(["Price", "ID", "Volume", "PnL", "Date"])
  → ["ID", "Date", "PnL", "Price", "Volume"]`,
    solution: `def sort_columns(columns):
    return sorted(columns, key=lambda x: (len(x), x.lower()))

# Test
cols = ["Price", "ID", "Volume", "PnL", "Date"]
print(sort_columns(cols))
# → ['ID', 'Date', 'PnL', 'Price', 'Volume']

# Alternative without lambda:
def sort_columns_v2(columns):
    def sort_key(col):
        return (len(col), col.lower())
    return sorted(columns, key=sort_key)`
  },
  {
    id: 5,
    title: "Simple Monte Carlo Price Simulation",
    category: "Finance + Python",
    difficulty: "Medium",
    description: `Write a function simulate_prices(S0, mu, sigma, days, n_sims) that generates n_sims price paths using geometric Brownian motion.

Parameters:
- S0: initial price (e.g. 75.0)
- mu: daily drift (e.g. 0.0005)
- sigma: daily volatility (e.g. 0.02)
- days: number of days (e.g. 30)
- n_sims: number of simulations (e.g. 1000)

Return a list of n_sims final prices (price at last day).
Use: S(t+1) = S(t) * exp((mu - 0.5*sigma^2) + sigma * Z) where Z ~ N(0,1)

Hint: use import random and random.gauss(0, 1)`,
    solution: `import random
import math

def simulate_prices(S0, mu, sigma, days, n_sims):
    final_prices = []
    for _ in range(n_sims):
        price = S0
        for _ in range(days):
            z = random.gauss(0, 1)
            price = price * math.exp((mu - 0.5 * sigma**2) + sigma * z)
        final_prices.append(price)
    return final_prices

# Test
results = simulate_prices(75.0, 0.0005, 0.02, 30, 1000)
avg = sum(results) / len(results)
print(f"Average final price: {avg:.2f}")
print(f"Min: {min(results):.2f}, Max: {max(results):.2f}")`
  },
  {
    id: 6,
    title: "PnL Report with Try/Except Error Handling",
    category: "Error Handling",
    difficulty: "Medium",
    description: `Write a function calculate_pnl(trades) that processes a list of trade dicts and returns the total P&L.

Each trade dict has: {"instrument": str, "buy": str/float, "sell": str/float, "qty": str/float}
BUT the data may be dirty: some values might be strings, None, or missing keys.

Your function must:
- Convert strings to floats when possible
- Skip invalid trades (log a warning message) and continue
- Return (total_pnl, errors) where errors is a list of error messages

Example:
  trades = [
    {"instrument": "Oil", "buy": "75.0", "sell": 80.0, "qty": 100},
    {"instrument": "Gas", "buy": None, "sell": 4.0, "qty": 50},
    {"instrument": "Power", "buy": 45, "sell": "50", "qty": "200"},
  ]
  → (3500.0, ["Gas: invalid data - could not convert..."])`,
    solution: `def calculate_pnl(trades):
    total_pnl = 0
    errors = []

    for trade in trades:
        try:
            instrument = trade.get("instrument", "Unknown")
            buy = float(trade["buy"])
            sell = float(trade["sell"])
            qty = float(trade["qty"])
            pnl = (sell - buy) * qty
            total_pnl += pnl
        except (TypeError, ValueError, KeyError) as e:
            errors.append(f"{trade.get('instrument', 'Unknown')}: invalid data - {e}")

    return (total_pnl, errors)

# Test
trades = [
    {"instrument": "Oil", "buy": "75.0", "sell": 80.0, "qty": 100},
    {"instrument": "Gas", "buy": None, "sell": 4.0, "qty": 50},
    {"instrument": "Power", "buy": 45, "sell": "50", "qty": "200"},
]
pnl, errs = calculate_pnl(trades)
print(f"Total PnL: {pnl}")   # → 1500.0 (Oil: 500 + Power: 1000)
print(f"Errors: {errs}")      # → ["Gas: invalid data - ..."]`
  },
  {
    id: 7,
    title: "Vector Operations (Dot Product & Norm)",
    category: "Math & Vectors",
    difficulty: "Easy",
    description: `Write three functions WITHOUT using numpy:

1. dot_product(v1, v2) → returns the dot product of two vectors (lists)
2. norm(v) → returns the Euclidean norm (length) of a vector
3. cosine_similarity(v1, v2) → returns the cosine similarity between two vectors

Formulas:
- dot_product = sum(a*b for each pair)
- norm = sqrt(sum(x^2 for each x))
- cosine_similarity = dot_product(v1,v2) / (norm(v1) * norm(v2))

Example:
  dot_product([1, 2, 3], [4, 5, 6]) → 32
  norm([3, 4]) → 5.0`,
    solution: `import math

def dot_product(v1, v2):
    return sum(a * b for a, b in zip(v1, v2))

def norm(v):
    return math.sqrt(sum(x**2 for x in v))

def cosine_similarity(v1, v2):
    return dot_product(v1, v2) / (norm(v1) * norm(v2))

# Tests
print(dot_product([1, 2, 3], [4, 5, 6]))     # → 32
print(norm([3, 4]))                            # → 5.0
print(cosine_similarity([1, 0], [0, 1]))       # → 0.0 (perpendicular)
print(cosine_similarity([1, 1], [1, 1]))       # → 1.0 (identical direction)`
  },
  {
    id: 8,
    title: "Clean Spark Spread Calculator",
    category: "Finance + Python",
    difficulty: "Easy",
    description: `Write a function clean_spark_spread(power_price, gas_price, heat_rate, co2_price, emission_factor) that returns the clean spark spread.

Formula: CSS = Power Price - (Gas Price * Heat Rate) - (CO2 Price * Emission Factor)

Then write a function analyze_plant(months_data) that takes a list of monthly dicts:
[{"month": "Jan", "power": 55, "gas": 6, "co2": 30}, ...]
with fixed heat_rate=7.5 and emission_factor=0.4

Return a dict with: total_css, avg_css, profitable_months (count), and worst_month.`,
    solution: `def clean_spark_spread(power_price, gas_price, heat_rate, co2_price, emission_factor):
    return power_price - (gas_price * heat_rate) - (co2_price * emission_factor)

def analyze_plant(months_data, heat_rate=7.5, emission_factor=0.4):
    results = []
    for m in months_data:
        css = clean_spark_spread(m["power"], m["gas"], heat_rate, m["co2"], emission_factor)
        results.append({"month": m["month"], "css": css})

    css_values = [r["css"] for r in results]
    worst = min(results, key=lambda x: x["css"])

    return {
        "total_css": sum(css_values),
        "avg_css": sum(css_values) / len(css_values),
        "profitable_months": sum(1 for c in css_values if c > 0),
        "worst_month": worst["month"]
    }

# Test
data = [
    {"month": "Jan", "power": 60, "gas": 5, "co2": 25},
    {"month": "Feb", "power": 45, "gas": 6, "co2": 30},
    {"month": "Mar", "power": 55, "gas": 5.5, "co2": 28},
]
print(analyze_plant(data))
# Jan CSS: 60 - 37.5 - 10 = 12.5
# Feb CSS: 45 - 45 - 12 = -12.0
# Mar CSS: 55 - 41.25 - 11.2 = 2.55`
  },
  {
    id: 9,
    title: "Dictionary Manipulation: Portfolio Aggregator",
    category: "Data Structures",
    difficulty: "Medium",
    description: `Write a function aggregate_portfolio(trades) that takes a list of trade dicts:
[{"commodity": "Oil", "qty": 1000}, {"commodity": "Gas", "qty": 500}, {"commodity": "Oil", "qty": -300}, ...]

Return a dict with net position per commodity, sorted by absolute net position (largest first).
Also filter out commodities with net position = 0.

Example:
  trades = [
    {"commodity": "Oil", "qty": 1000},
    {"commodity": "Gas", "qty": 500},
    {"commodity": "Oil", "qty": -300},
    {"commodity": "Power", "qty": 200},
    {"commodity": "Gas", "qty": -500},
  ]
  → {"Oil": 700, "Power": 200}   (Gas is 0 so filtered out)`,
    solution: `def aggregate_portfolio(trades):
    # Step 1: Aggregate positions
    positions = {}
    for trade in trades:
        commodity = trade["commodity"]
        qty = trade["qty"]
        positions[commodity] = positions.get(commodity, 0) + qty

    # Step 2: Filter out zero positions
    non_zero = {k: v for k, v in positions.items() if v != 0}

    # Step 3: Sort by absolute net position (largest first)
    sorted_items = sorted(non_zero.items(), key=lambda x: abs(x[1]), reverse=True)

    return dict(sorted_items)

# Test
trades = [
    {"commodity": "Oil", "qty": 1000},
    {"commodity": "Gas", "qty": 500},
    {"commodity": "Oil", "qty": -300},
    {"commodity": "Power", "qty": 200},
    {"commodity": "Gas", "qty": -500},
]
print(aggregate_portfolio(trades))
# → {"Oil": 700, "Power": 200}`
  },
  {
    id: 10,
    title: "Moving Average & Signal Detection",
    category: "Finance + Python",
    difficulty: "Medium",
    description: `Write two functions:

1. moving_average(prices, window) → returns a list of moving averages.
   For positions where the window isn't full yet, return None.
   Example: moving_average([1, 2, 3, 4, 5], 3) → [None, None, 3.0, 4.0, 5.0]  (wait, actually 2.0, 3.0, 4.0)
   Wait — [None, None, 2.0, 3.0, 4.0]

2. detect_crossovers(prices, short_window, long_window) → returns a list of dicts
   [{"index": i, "type": "bullish"/"bearish"}]
   Bullish crossover: short MA crosses ABOVE long MA
   Bearish crossover: short MA crosses BELOW long MA`,
    solution: `def moving_average(prices, window):
    result = []
    for i in range(len(prices)):
        if i < window - 1:
            result.append(None)
        else:
            avg = sum(prices[i - window + 1 : i + 1]) / window
            result.append(avg)
    return result

def detect_crossovers(prices, short_window, long_window):
    short_ma = moving_average(prices, short_window)
    long_ma = moving_average(prices, long_window)

    crossovers = []
    for i in range(1, len(prices)):
        # Skip if either MA is None
        if any(v is None for v in [short_ma[i], short_ma[i-1], long_ma[i], long_ma[i-1]]):
            continue

        prev_diff = short_ma[i-1] - long_ma[i-1]
        curr_diff = short_ma[i] - long_ma[i]

        if prev_diff <= 0 and curr_diff > 0:
            crossovers.append({"index": i, "type": "bullish"})
        elif prev_diff >= 0 and curr_diff < 0:
            crossovers.append({"index": i, "type": "bearish"})

    return crossovers

# Test
prices = [10, 11, 12, 11, 10, 11, 13, 14, 13, 12]
print(moving_average(prices, 3))
print(detect_crossovers(prices, 2, 4))`
  }
]

export default function CodingExercises({ onQuit }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userCode, setUserCode] = useState('')
  const [showSolution, setShowSolution] = useState(false)

  const current = exercises[currentIndex]
  const progress = ((currentIndex + 1) / exercises.length) * 100

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(i => i + 1)
      setUserCode('')
      setShowSolution(false)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1)
      setUserCode('')
      setShowSolution(false)
    }
  }

  return (
    <div className="coding">
      <div className="quiz-header">
        <div className="quiz-progress">
          <div className="progress-text">
            <span>Exercise {currentIndex + 1} / {exercises.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="quiz-score">
          <span className="badge badge-category">{current.category}</span>
          <span className="badge badge-level">{current.difficulty}</span>
          <button className="quit-btn" onClick={onQuit}>Quitter</button>
        </div>
      </div>

      <div className="question-card coding-card">
        <h3 className="coding-title">{current.title}</h3>

        <div className="coding-description">
          <pre>{current.description}</pre>
        </div>

        <div className="coding-editor">
          <div className="editor-header">
            <span>Your Code</span>
            <span className="editor-hint">Write your solution here</span>
          </div>
          <textarea
            className="code-textarea"
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            placeholder="# Write your Python code here..."
            spellCheck={false}
          />
        </div>

        <button
          className={`solution-toggle ${showSolution ? 'active' : ''}`}
          onClick={() => setShowSolution(!showSolution)}
        >
          {showSolution ? 'Hide Solution' : 'See Solution'}
        </button>

        {showSolution && (
          <div className="solution-block">
            <div className="editor-header solution-header">
              <span>Solution</span>
            </div>
            <pre className="solution-code">{current.solution}</pre>
          </div>
        )}

        <div className="coding-nav">
          <button
            className="nav-exercise-btn"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            Previous
          </button>
          <button
            className="nav-exercise-btn"
            onClick={handleNext}
            disabled={currentIndex === exercises.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
