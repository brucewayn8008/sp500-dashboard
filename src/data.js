// S&P 500 Top Companies — Filtered by Valuation & Profitability
// Data: Market Cap (B), P/E Ratio, Net Margin %, Revenue Growth %, Dividend Yield %, Investment Score (0-100)

const SP500_DATA = [
  {
    ticker: "NVDA", name: "Nvidia Corporation", sector: "Information Technology",
    marketCap: 3580, peRatio: 45, profitMargin: 55.1, revenueGrowth: 122, dividendYield: 0.03,
    score: 97, rating: "Buy",
    description: "The world's leading AI chip designer. NVIDIA's GPUs power large language models, data centers, and autonomous vehicles. Dominant in AI training hardware with CUDA ecosystem lock-in.",
    revenue: 130.5, netIncome: 72.0, eps: 2.94,
    pros: ["AI infrastructure monopoly", "CUDA ecosystem moat", "Data center booming", "Pricing power"],
    cons: ["Elevated P/E valuation", "Export restriction risks", "Customer concentration"]
  },
  {
    ticker: "AAPL", name: "Apple Inc.", sector: "Information Technology",
    marketCap: 3220, peRatio: 32, profitMargin: 26.4, revenueGrowth: 6.1, dividendYield: 0.5,
    score: 91, rating: "Buy",
    description: "World's most valuable company by market cap. Apple's iPhone, Services ecosystem (App Store, iCloud, Apple Pay), and hardware create an unparalleled consumer loyalty flywheel.",
    revenue: 391.0, netIncome: 103.3, eps: 6.42,
    pros: ["Services revenue growing 15%+", "Loyal ecosystem", "Massive buybacks", "India expansion"],
    cons: ["iPhone growth slowing", "China dependency", "Regulatory antitrust risk"]
  },
  {
    ticker: "MSFT", name: "Microsoft Corporation", sector: "Information Technology",
    marketCap: 2980, peRatio: 36, profitMargin: 36.0, revenueGrowth: 16.0, dividendYield: 0.7,
    score: 95, rating: "Buy",
    description: "Azure cloud platform and Copilot AI integration across Office 365, GitHub, and Teams give Microsoft a unique position as an enterprise AI stack provider.",
    revenue: 245.1, netIncome: 88.1, eps: 11.80,
    pros: ["Azure #2 cloud growing 29%", "AI Copilot monetization", "LinkedIn & GitHub", "Dividend growth"],
    cons: ["Premium valuation", "Activision integration risk", "Enterprise budget cuts"]
  },
  {
    ticker: "GOOGL", name: "Alphabet Inc.", sector: "Communication Services",
    marketCap: 2250, peRatio: 23, profitMargin: 28.5, revenueGrowth: 14.1, dividendYield: 0.4,
    score: 93, rating: "Buy",
    description: "Alphabet's Google Search, YouTube, and Google Cloud form a digital advertising and AI moat. Gemini AI models are being integrated across all products.",
    revenue: 350.0, netIncome: 99.7, eps: 8.04,
    pros: ["Search dominance 90%+", "YouTube #2 platform", "Cloud acceleration", "Gemini AI"],
    cons: ["AI Overviews search risk", "Antitrust DOJ ruling", "Ad market cyclicality"]
  },
  {
    ticker: "AMZN", name: "Amazon.com Inc.", sector: "Consumer Discretionary",
    marketCap: 2180, peRatio: 44, profitMargin: 8.4, revenueGrowth: 12.5, dividendYield: 0.0,
    score: 90, rating: "Buy",
    description: "AWS cloud (~17% of revenue, ~70% of operating profit), Prime subscription loyalty, and advertising business drive Amazon's compounding growth engine.",
    revenue: 638.0, netIncome: 53.5, eps: 5.14,
    pros: ["AWS #1 cloud with 31% share", "Advertising $47B+", "Prime flywheel", "AI workloads"],
    cons: ["Retail margin pressure", "High capex cycle", "Regulatory scrutiny"]
  },
  {
    ticker: "META", name: "Meta Platforms Inc.", sector: "Communication Services",
    marketCap: 1620, peRatio: 27, profitMargin: 36.9, revenueGrowth: 22.1, dividendYield: 0.4,
    score: 94, rating: "Buy",
    description: "Facebook, Instagram, WhatsApp, and Threads create a 3B+ user social graph. Meta's AI-driven ad targeting and Llama AI models deliver exceptional operating leverage.",
    revenue: 164.5, netIncome: 60.7, eps: 23.86,
    pros: ["Ad targeting AI best-in-class", "Llama open-source AI moat", "3.3B DAU", "Massive FCF"],
    cons: ["Metaverse losses ongoing", "Ad market sensitivity", "Teen usage decline"]
  },
  {
    ticker: "AVGO", name: "Broadcom Inc.", sector: "Information Technology",
    marketCap: 1080, peRatio: 26, profitMargin: 25.0, revenueGrowth: 51.2, dividendYield: 1.2,
    score: 88, rating: "Buy",
    description: "Broadcom designs custom AI chips (XPUs), networking semiconductors, and enterprise software (VMware). AI ASIC revenue doubling YoY.",
    revenue: 51.6, netIncome: 12.9, eps: 2.98,
    pros: ["Custom AI chip demand", "VMware synergies", "Dividend growth 10yr", "ASIC TAM expanding"],
    cons: ["VMware integration risk", "Customer concentration AAPL", "Debt from VMware deal"]
  },
  {
    ticker: "LLY", name: "Eli Lilly and Company", sector: "Health Care",
    marketCap: 1050, peRatio: 68, profitMargin: 22.7, revenueGrowth: 36.2, dividendYield: 0.6,
    score: 89, rating: "Buy",
    description: "Mounjaro (tirzepatide) and Zepbound GLP-1 drugs dominate the obesity and diabetes market. Potential to address cardiovascular and kidney disease indications.",
    revenue: 45.0, netIncome: 10.2, eps: 10.59,
    pros: ["GLP-1 market leader", "Pipeline depth", "Long-term obesity megatrend", "Pricing power"],
    cons: ["Elevated P/E 68x", "Manufacturing capacity constraint", "Patent cliff 2030+"]
  },
  {
    ticker: "JPM", name: "JPMorgan Chase & Co.", sector: "Financials",
    marketCap: 720, peRatio: 13, profitMargin: 33.1, revenueGrowth: 9.0, dividendYield: 2.0,
    score: 86, rating: "Buy",
    description: "America's largest bank with dominant positions in investment banking, consumer banking, and asset management. Best-in-class risk management through multiple credit cycles.",
    revenue: 161.0, netIncome: 53.3, eps: 18.22,
    pros: ["Best-run megabank", "IB revenue recovery", "AI integration 2000+ use cases", "Dividend growing"],
    cons: ["Rate cut headwinds NIM", "Credit card loss uptick", "Regulatory capital requirements"]
  },
  {
    ticker: "V", name: "Visa Inc.", sector: "Financials",
    marketCap: 620, peRatio: 30, profitMargin: 54.6, revenueGrowth: 10.2, dividendYield: 0.7,
    score: 92, rating: "Buy",
    description: "Visa processes $12T+ in payments annually as a toll-road on global commerce. Near-zero marginal cost economics make every transaction incremental pure profit.",
    revenue: 35.9, netIncome: 19.6, eps: 9.73,
    pros: ["Network effect moat", "High margin toll-road", "Global TAM expansion", "Share buybacks"],
    cons: ["Competitive threat from real-time payments", "Regulatory fee caps", "Fintech disintermediation"]
  },
  {
    ticker: "MA", name: "Mastercard Inc.", sector: "Financials",
    marketCap: 480, peRatio: 37, profitMargin: 46.1, revenueGrowth: 12.4, dividendYield: 0.5,
    score: 91, rating: "Buy",
    description: "Mastercard's global payment network and services division (Cybersource, Brighterion AI) give it the second-largest network effect in the world.",
    revenue: 27.1, netIncome: 12.5, eps: 13.37,
    pros: ["Duopoly with Visa", "Services revenue 35%+ of mix", "Emerging markets TAM", "Buybacks"],
    cons: ["Premium P/E", "Cross-border risk geopolitical", "Real-time payment disruption"]
  },
  {
    ticker: "UNH", name: "UnitedHealth Group", sector: "Health Care",
    marketCap: 460, peRatio: 22, profitMargin: 6.0, revenueGrowth: 8.0, dividendYield: 1.8,
    score: 82, rating: "Hold",
    description: "Nation's largest health insurer and provider of Optum health services. Diversified model spanning insurance, pharmacy benefits, and health care delivery.",
    revenue: 400.0, netIncome: 24.0, eps: 25.14,
    pros: ["Optum growth engine", "Diversified revenue", "Dividend Aristocrat", "Scale advantages"],
    cons: ["DOJ antitrust investigation", "Medical cost ratio rising", "CMS rate cuts"]
  },
  {
    ticker: "WMT", name: "Walmart Inc.", sector: "Consumer Staples",
    marketCap: 800, peRatio: 40, profitMargin: 2.6, revenueGrowth: 5.1, dividendYield: 1.0,
    score: 80, rating: "Hold",
    description: "World's largest retailer with 10,500+ stores globally. Walmart+ subscription, advertising business, and Sam's Club drive margin expansion beyond traditional retail.",
    revenue: 680.0, netIncome: 17.7, eps: 2.20,
    pros: ["Advertising revenue soaring", "Walmart+ flywheel", "Flipkart India exposure", "Pricing power vs inflation"],
    cons: ["Low margin retail", "High P/E for slow growth", "Labor cost pressures"]
  },
  {
    ticker: "COST", name: "Costco Wholesale Corp.", sector: "Consumer Staples",
    marketCap: 440, peRatio: 53, profitMargin: 3.0, revenueGrowth: 7.8, dividendYield: 0.5,
    score: 85, rating: "Buy",
    description: "Membership-based warehouse retail with 130M+ cardholders. Costco's membership fee is 90%+ pure profit, subsidizing rock-bottom prices that drive renewal loyalty.",
    revenue: 254.0, netIncome: 7.6, eps: 17.11,
    pros: ["Membership renewal 92%+", "Pricing power vs. inflation", "International expansion", "Special dividends"],
    cons: ["Very high P/E 53x", "Same-store sales slowing", "Inventory management risk"]
  },
  {
    ticker: "NFLX", name: "Netflix Inc.", sector: "Communication Services",
    marketCap: 460, peRatio: 46, profitMargin: 22.0, revenueGrowth: 15.7, dividendYield: 0.0,
    score: 88, rating: "Buy",
    description: "Global streaming leader with 270M+ subscribers. Ad-supported tier and live sports expansion diversify revenue while password-sharing crackdown drove record subscriber adds.",
    revenue: 39.0, netIncome: 8.6, eps: 19.58,
    pros: ["Password sharing monetized", "Ad tier scaling", "International content flywheel", "Live events"],
    cons: ["Content cost inflation", "Competition from Disney+/Max", "Saturation in US market"]
  },
  {
    ticker: "NOW", name: "ServiceNow Inc.", sector: "Information Technology",
    marketCap: 240, peRatio: 76, profitMargin: 19.0, revenueGrowth: 23.1, dividendYield: 0.0,
    score: 87, rating: "Buy",
    description: "Enterprise workflow automation platform powering AI agents for IT, HR, and customer service. ServiceNow Agentic AI is a new category killer in enterprise software.",
    revenue: 11.5, netIncome: 2.2, eps: 10.55,
    pros: ["AI agentic workflows", "NRR 125%+", "Sticky enterprise contracts", "FCF expansion"],
    cons: ["Premium valuation 76x P/E", "Depends on IT spend cycle", "Competition from SAP/Microsoft"]
  },
  {
    ticker: "ISRG", name: "Intuitive Surgical Inc.", sector: "Health Care",
    marketCap: 200, peRatio: 68, profitMargin: 28.7, revenueGrowth: 17.2, dividendYield: 0.0,
    score: 86, rating: "Buy",
    description: "da Vinci robotic surgical systems create a locked-in razor-and-blade model — hospitals buy systems and pay for instruments/accessories every procedure.",
    revenue: 8.3, netIncome: 2.4, eps: 6.74,
    pros: ["Razors-and-blades recurring revenue", "Expanding procedures globally", "da Vinci 5 launch", "Network effect with surgeons"],
    cons: ["High P/E 68x", "Competition from Medtronic", "Capital equipment slowdown risk"]
  },
  {
    ticker: "MSCI", name: "MSCI Inc.", sector: "Financials",
    marketCap: 50, peRatio: 42, profitMargin: 42.3, revenueGrowth: 14.7, dividendYield: 1.2,
    score: 90, rating: "Buy",
    description: "MSCI creates indexes used by trillions in passive funds, plus analytics and ESG ratings. Every passive dollar invested in global markets creates recurring subscription fees.",
    revenue: 2.8, netIncome: 1.2, eps: 13.63,
    pros: ["Passive investing tailwind", "Recurring subscription model", "ESG data growing", "Pricing power"],
    cons: ["Small float/liquidity", "Index commoditization risk", "Bloomberg competition"]
  },
  {
    ticker: "MCO", name: "Moody's Corporation", sector: "Financials",
    marketCap: 85, peRatio: 44, profitMargin: 32.2, revenueGrowth: 20.5, dividendYield: 0.7,
    score: 89, rating: "Buy",
    description: "Credit ratings oligopoly (with S&P Global) creates an unassailable moat. Bond issuance is structurally tied to Moody's ratings, ensuring recurring revenue across cycles.",
    revenue: 7.1, netIncome: 2.3, eps: 12.49,
    pros: ["Rating duopoly moat", "Bond issuance cycle recovery", "Data analytics growth", "Pricing power"],
    cons: ["Regulatory liability risk", "Bond market sensitivity", "Competition from Fitch"]
  },
  {
    ticker: "SPGI", name: "S&P Global Inc.", sector: "Financials",
    marketCap: 160, peRatio: 47, profitMargin: 30.5, revenueGrowth: 16.0, dividendYield: 0.7,
    score: 91, rating: "Buy",
    description: "S&P Indices, Ratings, Market Intelligence, and Commodity Insights form a data empire. IHS Markit merger expanded B2B data moat significantly.",
    revenue: 14.2, netIncome: 4.3, eps: 14.20,
    pros: ["Index + rating duopoly", "Platts energy data", "Recurring revenue 90%+", "Strong FCF"],
    cons: ["IHS Markit integration costs", "Premium valuation", "Antitrust scrutiny on data"]
  },
  {
    ticker: "GS", name: "Goldman Sachs Group", sector: "Financials",
    marketCap: 220, peRatio: 14, profitMargin: 28.5, revenueGrowth: 14.5, dividendYield: 2.1,
    score: 84, rating: "Buy",
    description: "Premier investment bank with resurgent M&A and IPO pipeline. Goldman's FICC trading, asset management, and advisory fees are accelerating with market activity.",
    revenue: 53.5, netIncome: 15.2, eps: 40.54,
    pros: ["IB fee recovery", "Alternatives AUM growing", "Low P/E 14x", "Capital return"],
    cons: ["Consumer banking exit costs", "Market sensitive revenues", "Competition from private credit"]
  },
  {
    ticker: "REGN", name: "Regeneron Pharmaceuticals", sector: "Health Care",
    marketCap: 110, peRatio: 24, profitMargin: 34.9, revenueGrowth: 12.8, dividendYield: 0.0,
    score: 87, rating: "Buy",
    description: "Dupixent (dupilumab) for atopic dermatitis and Eylea for macular degeneration anchor a best-in-class R&D engine that has delivered multiple blockbusters.",
    revenue: 14.6, netIncome: 5.1, eps: 46.42,
    pros: ["Dupixent blockbuster growing", "Pipeline depth", "Reasonable P/E 24x", "R&D excellence"],
    cons: ["Eylea biosimilar competition", "Dupixent label expansion risk", "R&D expense drag"]
  },
  {
    ticker: "VRTX", name: "Vertex Pharmaceuticals", sector: "Health Care",
    marketCap: 130, peRatio: 30, profitMargin: 39.6, revenueGrowth: 17.1, dividendYield: 0.0,
    score: 88, rating: "Buy",
    description: "Vertex holds a near-monopoly on cystic fibrosis drugs (Trikafta) and is expanding into pain, kidney disease, and cell therapy with CRISPR partner Editas.",
    revenue: 11.0, netIncome: 4.4, eps: 17.24,
    pros: ["CF monopoly pricing power", "Pain pipeline (suzetrigine)", "CRISPR cell therapy", "High margins"],
    cons: ["CF market saturation", "Pain drug commercialization risk", "Pipeline binary events"]
  }
];

// Sector weights (from S&P 500 as of July 2026)
const SECTOR_DATA = {
  labels: ["IT", "Financials", "Comm. Services", "Consumer Disc.", "Health Care", "Industrials", "Consumer Staples", "Energy", "Utilities", "Materials", "Real Estate"],
  data: [37.4, 12.0, 9.96, 9.41, 8.96, 8.86, 4.57, 2.97, 2.17, 1.84, 1.84],
  colors: [
    "#6366f1","#10b981","#f59e0b","#3b82f6","#ec4899",
    "#8b5cf6","#14b8a6","#f97316","#06b6d4","#84cc16","#a855f7"
  ]
};

// YTD sector performance (approximate 2026 data)
const SECTOR_PERFORMANCE = {
  labels: ["IT", "Comm.", "Financials", "Energy", "Industrials", "Health", "Real Est.", "Consumer D.", "Utilities", "Materials", "Staples"],
  data: [28.4, 22.1, 18.6, 12.3, 11.8, 8.4, 7.2, 6.9, 5.1, 3.8, 2.4],
  colors: [
    "#6366f1","#f59e0b","#10b981","#f97316","#8b5cf6",
    "#ec4899","#14b8a6","#3b82f6","#06b6d4","#84cc16","#a855f7"
  ]
};
