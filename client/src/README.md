## Overview

This project implements:

- Trade search with filtering, sorting, and visual buy/sell indicators
- Highlighting of Buys and Sells (Buys- green rows, Sells- red)
- Highlighting of largest and smallest trade notionals
- Portfolio-level net notional visualization
- Loading states for async data fetches

### Assumptions
- Trades results get filtered by a ticker as user types a ticker value in the textbox
- Portfolio totals are calculated as net notional (buys + sells), per exercise wording

### Run

npm install
npm start
