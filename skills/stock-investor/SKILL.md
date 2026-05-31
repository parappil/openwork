---
name: stock-investor
description: |
  Identify and analyze potential stocks for investment based on financial metrics, market trends, and company fundamentals. 
  This skill uses web crawling to gather financial data and news about stocks, then applies analysis techniques to recommend stocks with strong investment potential.
  Use when users want to find the best stocks to invest in by analyzing financial data and market trends.
---

# Stock Investor

This skill helps users identify and analyze potential stocks for investment by gathering financial data and news through web crawling, then applying financial analysis techniques to recommend stocks with strong investment potential.

## How It Works

1. **Web Crawling**: The skill uses web crawling techniques to gather financial data and news about stocks from various sources.
2. **Data Analysis**: It analyzes financial metrics, market trends, and company fundamentals to evaluate stock potential.
3. **Recommendation**: It provides recommendations for the best stocks to invest in based on the analysis.

## Workflow

### Step 1: Determine Investment Criteria
Ask the user for their investment criteria such as:
- Risk tolerance (conservative, moderate, aggressive)
- Investment horizon (short-term, medium-term, long-term)
- Preferred sectors or industries (technology, healthcare, finance, etc.)
- Investment amount or portfolio size

### Step 2: Stock Search and Crawling
Based on the user's criteria, the skill will:
- Search for relevant stocks in the specified sectors
- Crawl financial websites for company information
- Gather financial data such as P/E ratio, dividend yield, market capitalization, etc.
- Collect news and sentiment analysis for the selected stocks

### Step 3: Analysis and Evaluation
The skill will analyze the gathered data using:
- Financial ratios and metrics
- Market trend analysis
- Company fundamentals review
- Comparative analysis with industry peers

### Step 4: Recommendation Generation
Based on the analysis, the skill will:
- Rank stocks by investment potential
- Provide detailed explanations for each recommendation
- Highlight key financial metrics and news points for each stock

## Tools and Resources

This skill uses the following tools:
- Web crawling libraries to gather financial data
- Financial analysis frameworks for evaluating stocks
- Data processing and visualization tools

## Example Usage

```
User: "I want to invest in technology stocks with a moderate risk tolerance and a long-term horizon. Show me the top 5 recommendations."
Skill: "I'll analyze technology stocks for you with a moderate risk tolerance and long-term horizon. Let me gather financial data and news about the top technology stocks..."
```

```
User: "Find me stocks with high dividend yield in the healthcare sector."
Skill: "I'll search for healthcare stocks with high dividend yields. Let me crawl financial websites for this information..."
```

## Important Notes

- The skill provides investment analysis based on publicly available information
- Recommendations should not be considered as financial advice
- Users should consult with a financial advisor before making investment decisions
- Stock markets are inherently risky and past performance does not guarantee future results

## Limitations

- The skill relies on web crawling for data, which may have limitations
- Analysis is based on available financial data, which may not be complete or up-to-date
- The skill does not provide personalized financial advice

## Best Practices

- Always verify financial data from multiple sources
- Consider your own risk tolerance and investment goals
- Diversify your investments
- Stay informed about market trends and company news

## Related Skills

- `web-crawler`: For gathering data from websites
- `financial-analyst`: For analyzing financial statements
- `company-fundamentals`: For evaluating company fundamentals
