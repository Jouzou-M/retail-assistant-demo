# Retail Performance Assistant

A prototype AI assistant for Retail Group (INFO200, AUB, Part 3). It reads outlet performance data, explains gaps against target, flags data issues, suggests actions for approval and drafts the monthly management report. All figures are fictional.

Live demo: https://jouzou-m.github.io/retail-assistant-demo/

## The problem
Retail Group runs about 20 outlets. Sales sit in Odoo (the point-of-sale system), stock in an in-house ERP, and reports are consolidated by hand. Managers cannot quickly see why an outlet misses its target or what to do about it.

## The flow
Pick an outlet, compare it with target, ask the assistant, decide the next action. The AI drafts, the department checks, the manager approves.

## How the assistant answers
1. **Understands the question.** Each question is sorted into one of about ten types (why below target, will we hit target, stock, campaign, data problems, last year, report, next steps, what-if, which outlets need attention) using key words. This is intent classification.
2. **Calculates from the data.** It runs that type's calculation on the selected outlet's figures, so the same question gives a different answer per outlet.
3. **Writes the answer** in plain sentences from the calculated figures.
4. **Shows its sources and confidence.** Each answer lists the systems it read (Odoo, ERP, finance, marketing), a confidence label (High, Medium, Low, with the reason) and a "Show the working" panel with the exact sums.

In a production version, steps 1 and 3 would be handled by a large language model, while step 2 stays as real calculations on the company's database. The numbers always come from the data; the language model only explains them. This prevents the AI from inventing figures.

## The calculations
- **Gap to target** = sales ÷ target − 1. Downtown Fashion: $88,000 ÷ $100,000 − 1 = −12%.
- **Month-end forecast.** Daily pace = (week 3 + week 4 sales) ÷ 14. Forecast = sales so far + days left × pace, with a ±20% range on the days left. Required pace = (target − sales) ÷ days left. The verdict (On track, Likely, Within reach, A stretch, Unlikely) compares the two. Recent weeks are used because they predict the next few days better than the whole month.
- **Stock cover** = units on hand ÷ (weekly units sold ÷ 7). Under 7 days is an alert; under 3 days is urgent.
- **Data checks.** Odoo sales against the ERP, payments against receipts, report dates against the deadline.
- **What-if planner (December).** Baseline = daily pace × 31. Each fix (restock, relaunch a campaign, add a shift) adds its department's estimate and cost. Marked Low confidence because the estimates are rough.
- **Group view.** Each outlet's sales ÷ target, ranked by the largest gap.

## Features
- **Morning briefing:** on opening an outlet, the assistant lists what it noticed (forecast, urgent stock, data issues) without being asked.
- **Confidence and "Show the working":** explainable AI; the user can see why an answer was given.
- **Actions for approval:** every suggestion goes to a department to check, then a manager approves; each step is timestamped (an audit trail).
- **Download report:** the monthly management report as a PDF.
- **Voice questions:** uses the browser's built-in speech recognition (Chrome, Edge, Safari).

## Design choices
- **No live AI model in the prototype.** Answers are computed in the page from the data. It runs offline, costs nothing, needs no API key and gives consistent answers. The brief asks for the interaction, not a trained or hosted model.
- **Fictional data,** six sample outlets plus a group view, labelled as such.
- **Human in control.** The assistant never acts on its own.
- **Public link, no sign-in** (GitHub Pages), so it opens on any laptop or phone.

## Building it for real
Connect read-only to Odoo and the ERP, compute the figures nightly, let a language model answer questions using only those figures, and keep the approval step.

## Limits
Six sample outlets, fictional data, a simple pace-based forecast (no seasonality or trained model), and a fixed set of question types.

## Testing
An automated browser script asks every suggested question on every outlet and the group view (64 answers across 7 views), checks each answer's type and figures, and screenshots the page at phone and laptop widths. All pass.

## Demo walkthrough (about 5 minutes)
1. Open Downtown · Fashion: −12% against target, the forecast tile and the briefing cards.
2. Ask "Why are sales below target?": denim −25%, jeans low on stock, a weak campaign.
3. Press "Send to Inventory to check", wait 3 seconds, then "Approve" under Actions for approval.
4. Ask "Will we hit target this month?" and open "Show the working".
5. In the What-if planner, switch on two fixes and watch December's bar move.
6. Press "Download report".
7. Switch to "All outlets (group view)" and ask "Which outlets need attention?".
