# Retail Performance Assistant

INFO200 (AUB) Part 3 prototype for Retail Group: an AI assistant that reads outlet performance data, explains gaps against target, flags data issues and drafts management reports. All figures are fictional.

Live demo: https://jouzou-m.github.io/retail-assistant-demo/

## How it was built, and why

### 1. What we started from
- **The course brief** (INFO200, Part 3, section 6, "AI-Powered Process Assistant"). It asks for a simple prototype that shows how a user would interact with the assistant. It says no model training is needed.
- **Your interview answers** about Retail Group: about 20 outlets, sales in Odoo (the point-of-sale system), stock in an in-house ERP (the company's own stock and operations system), reports consolidated by hand, and managers wanting to know why an outlet misses target.
- **Your slides.** Slide 10 gives the flow we built: pick an outlet, compare with target, ask the assistant, decide the next action. Slide 7 gives the rule we kept everywhere: the AI drafts, the department checks, the manager approves.
- The figures echo the deck: Downtown Fashion at $88,000 against a $100,000 target, with 4 low-stock alerts.

### 2. The big decisions, and what each was based on
1. **How the assistant writes its answers.** Two options: connect a live AI model (Claude) through a server, or have the page work out its answers itself from the outlet's figures. We chose the second. Reasons: it works in any classroom, even with no internet; it costs nothing and needs no secret key; and it can never say something wrong or strange in front of the professor. The brief asks to show the interaction, not to train or host a model, so this fits it.
2. **Fictional data, clearly labelled.** Six outlets (a sample of the 20) plus a group view, all invented. The footer says so. Real company data was never needed or used.
3. **A public link with no sign-in** (GitHub Pages, GitHub's free website hosting). Anyone can open it on the class laptop or a phone.
4. **The human stays in charge.** The assistant only suggests. Each suggestion is sent to a department to check, then a manager approves it, and the page records who approved and when. This is slide 7, and it answers the "what if the AI is wrong?" question before it is asked.
5. **Second version: a mature business tool.** We redesigned it to look like real company software (side menu, clean cards, proper typography), and added features chosen for what a manager would actually need and what a professor would see as thought through. Each is explained below.

### 3. How the assistant works, step by step
1. **It works out what you are asking.** Your question is sorted into one of about ten types: why sales are below target, will we hit target, stock, marketing campaign, data problems, comparison with last year, draft the report, what to do next, what-if, and which outlets need attention. It does this by looking for key words ("forecast", "stock", "campaign"...). Technically this is intent classification: deciding the intent behind a sentence.
2. **It calculates from the data.** For that question type it runs the calculation on the chosen outlet's figures (below). That is why the same question gives a different answer for each outlet.
3. **It writes the answer in plain sentences**, from templates filled with the calculated figures.
4. **It shows its sources and how sure it is.** Every answer lists which systems it read (Odoo sales, ERP stock, finance, marketing), gives a confidence label (High, Medium or Low, with the reason), and has a "Show the working" fold with the exact sums.

In a real version, step 1 and step 3 would be done by a large language model (an AI that reads and writes text, like ChatGPT or Claude). Step 2 would stay as real calculations on the company's database. That split is deliberate and worth saying out loud: **the numbers always come from the data; the language model only explains them.** That stops the AI inventing figures, the main risk with these models.

### 4. The calculations (what "Show the working" shows)
- **Gap to target** = sales ÷ target − 1. Example: $88,000 ÷ $100,000 − 1 = −12%.
- **Month-end forecast.** Recent daily pace = (week 3 + week 4 sales) ÷ 14 days. Forecast = sales so far + days left × that pace. The month runs to 30 November and the data runs to 28 November, so 2 trading days are left. It also gives a range (±20% on the days left), and the daily pace needed to hit target = (target − sales) ÷ days left. The verdict (On track, Likely, Within reach, A stretch, Unlikely) compares those. We use the last two weeks, not the whole month, because recent sales say more about the next few days.
- **Stock.** Days of stock left = units on hand ÷ (units sold per week ÷ 7). Under 7 days is an alert; under 3 days is urgent.
- **Data checks.** Odoo sales totals matched against the ERP, payments against receipts, and weekly report dates against the deadline. This answers the interview point that reports are consolidated by hand and errors slip in.
- **What-if planner for December.** "If nothing changes" = recent daily pace × 31 days. Each fix (restock jeans, relaunch the denim campaign, add a weekend shift...) adds its department's own estimate, with its cost. Switching fixes on moves a bar against the target. It is labelled Low confidence because the estimates are rough: that honesty is part of the design.
- **Group view.** Every outlet's sales ÷ its target, ranked from the biggest gap.

### 5. What each feature is for
- **Morning briefing**: when an outlet opens, the assistant already lists what it noticed (forecast, most urgent stock, data issues). It does not wait to be asked.
- **Confidence and "Show the working"**: explainable AI, meaning the user can see why the AI said something and judge it.
- **Actions for approval with times**: human oversight and an audit trail (a record of who decided what, and when).
- **Download report**: the automated monthly management report the company asked for, as a PDF.
- **Voice questions**: the microphone button uses the browser's own speech recognition (Chrome, Edge, Safari).

### 6. Questions the professor may ask
- **"Is this real AI?"** It is a working prototype of the interaction, as the brief asks. The analysis is real calculation on the data; the language part is templates instead of a live model so the demo is reliable and free. A real build would put a language model in front of the same calculations.
- **"What if the AI is wrong?"** It never acts by itself. Every suggestion goes to a department, then a manager, and each answer shows its confidence and working.
- **"Where does the data come from?"** In the real company: Odoo for sales, the ERP for stock, finance for budgets, marketing for campaigns. Here: fictional figures shaped like the interview's.
- **"How would you build it for real?"** Connect read-only to Odoo and the ERP, compute the figures nightly, let a language model answer questions using only those figures, and keep the approval step.
- **"Limits?"** Six sample outlets, fictional data, a simple forecast (recent pace, not seasonality or a trained model), and a fixed set of question types.

### 7. How it was tested
An automated browser script opens the page, asks every suggested question on every outlet and the group view (64 answers across 7 views), types free questions, checks each answer is the right type and the counts agree, and takes screenshots at phone (390 px) and laptop (1440 px) widths. All passed.

### 8. How to present it (about 5 minutes)
1. Open the link. Start on Downtown · Fashion: point at −12%, the forecast tile, and the assistant's briefing cards.
2. Ask "Why are sales below target?": denim −25%, jeans low on stock, a weak campaign.
3. Press "Send to Inventory to check", wait 3 seconds, then "Approve" under Actions for approval.
4. Ask "Will we hit target this month?" and open "Show the working".
5. In the What-if planner, switch on two fixes and watch December's bar move.
6. Press "Download report".
7. Switch to "All outlets (group view)" and ask "Which outlets need attention?".
