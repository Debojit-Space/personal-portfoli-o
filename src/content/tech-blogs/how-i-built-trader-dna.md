# How I built Trader DNA

Trader DNA reads your broker's tradebook and tells you what kind of trader you are, in about a minute. It runs entirely in your browser, so your trades never leave your device. You can [try it here](https://debojitbanik.com/tools/trader-dna/), and the [code is on GitHub](https://github.com/Debojit-Space/trader-dna).

![The Trader DNA result screen showing the Stage 2 Trend Rider](/blog/trader-dna.jpg)

## Why I built it

A broker's tradebook tells you what you bought and sold. It does not tell you how you trade. Profit and loss is one number, and it hides the habits behind it: how long you hold winners, whether you add to losers, and how often you trade just to be doing something.

I trade Indian stocks, and I wanted a journal that looks at behaviour, not only returns. The idea was a personal trading intelligence tool that studies your trades, names your strengths and weaknesses, and helps you become a more consistent trader. I built it with Claude. I described what I wanted, tested each version against my own tradebook, and said what to change. Claude wrote the code.

## What it does

You upload a tradebook as a CSV or Excel file. Trader DNA works out your trading character, shows how closely you match it, and lists the next closest characters. For your main character you also get the psychology behind it, your strengths, your weaknesses and fixes to try.

There is a demo with made-up trades, so anyone can see a full result without uploading a file. The page keeps a black, orange and white look, so the result reads like a calm report, not a dashboard.

## Reading any broker's file

The first version only understood my own broker's file. I wanted anyone to be able to drop in a tradebook from any broker, so Claude and I built one importer that works out the columns by itself. It does this in steps:

1. It finds the separator in a CSV, and reads Excel files in the browser.
2. It matches column names to what it needs (date, symbol, buy or sell, quantity, price) using a list of the names brokers use and a fuzzy match for the ones it has not seen.
3. It reads dates in the formats brokers write them.
4. It turns buy and sell into a signed quantity, so the rest of the code deals with one number.
5. It skips futures and options rows, because the scoring is built for equity trading.
6. If it still cannot find a column, it shows a small mapping screen so you can point to the right one yourself.

We checked this with made-up tradebooks written in the styles of several brokers, and with my own file.

## How it picks your character

There is no AI running when you use the tool. It follows fixed rules, so the same file always gives the same answer, and you can read the logic in the code.

1. **Group the fills into orders.** Brokers split one order into many small fills. Trader DNA joins them back, so a single decision counts once.
2. **Track positions.** It follows each stock using your average buy price, and marks when you open, add to, trim and close a position.
3. **Measure behaviour.** From those positions it measures things like how long you hold winners and losers, how often you add to a loser, how big your losses are next to your wins, how many trades you make, and how concentrated your money is.
4. **Score 14 characters.** Each character has its own weighted score from 0 to 100, built from the measures that define it.
5. **Pick the highest.** The top score is your character. The next closest ones are shown too.

All the text you read, such as the psychology, strengths and fixes, is written in advance for each character. The thresholds are my own judgment. I tested them on made-up profiles built to look like each of the 14 characters, and on my own tradebook.

## The 14 characters

I did not make the characters up. I read how well-known traders and investors describe their own methods, and the research on common retail habits, and turned each into a pattern the tool can measure. Some characters are styles of trading to be proud of. Others are habits to fix.

| Character | In one line |
| --- | --- |
| The Momentum Chaser | Buys strength, cuts weakness, repeats. |
| The Stage 2 Trend Rider | Few wins, giant winners, patient exits. |
| The Pyramid Builder | Adds only after the market proves you right. |
| The Breakout Swinger | In for days, out for a quick bite of the move. |
| The Dip Averager | Buys more when it falls. |
| The Value Accumulator | Buys on weakness, holds for years, not weeks. |
| The Conviction Concentrator | A few big bets, sized with belief. |
| The Scalper | In and out before the coffee cools. |
| The Churner | Activity feels like progress. |
| The Fringe Hunter | Drawn to the edges of the market. |
| The Market Explorer | Samples widely, commits lightly. |
| The Profit Cutter | Banks wins fast, lets losers breathe. |
| The Hopeful Holder | Waits for break-even that may never come. |
| The Revenge Re-Entrant | Gets stopped out, jumps right back in. |

Every character has its own full write-up in the [guide to all 14 characters](https://github.com/Debojit-Space/trader-dna/blob/main/docs/characters.md).

## Privacy by design

A tradebook shows what you own and how much you have, so privacy came first. The start page says it in plain words before you upload anything.

* The file is read and analysed on your own device. Nothing is uploaded.
* The page makes no network calls with your data. There is no fetch, no background request and no tracking script.
* The only outside script is the Excel reader (SheetJS), loaded from a public library host. It reads the file locally and never sends it anywhere.
* The code is public, so anyone can check these claims.

This has a cost. I added no analytics, so I cannot see how many people use it or what they upload. I chose that on purpose, because tracking would break the promise the page makes.

## What it cannot do yet

* **Equity only.** It skips futures and options rows. An F&O version would need different measures.
* **It needs history.** It works best with six months or more of trades. With a few weeks of data, treat the result as a guess. The page says so.
* **It reads habits, not skill.** Your character describes how you trade. It does not say whether your trades were good.
* **One file at a time.** It cannot yet combine tradebooks from more than one broker.
* **Open positions use your buy price.** It sees only the trades in your file, so brokerage, taxes and holdings from before the file are left out.

## Try it

Open [Trader DNA](https://debojitbanik.com/tools/trader-dna/), try the demo first, then upload your own tradebook. The [code](https://github.com/Debojit-Space/trader-dna) is on GitHub, and the guide to all 14 characters is [here](https://github.com/Debojit-Space/trader-dna/blob/main/docs/characters.md). It is a tool for understanding your habits, not financial advice.
