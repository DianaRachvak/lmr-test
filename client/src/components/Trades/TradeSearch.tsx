import { useEffect, useState } from 'react';
import { TextField } from '@material-ui/core';
import { fetchPortfolios, fetchTrades } from '../../apis/apiCalls';
import { Portfolio, Trade } from '../../models/LmrTestModels';
import { TradeGrid } from './TradeGrid';
import { Loader } from '../Loader/Loader';

export function TradeSearch() {
  const [ticker, setTicker] = useState('');
  const [trades, setTrades] = useState<Trade[]>([]);
  const [portfollios, setPortfollios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchTrades(ticker || undefined)
      .then((data) => active && setTrades(data))
      .finally(() => active && setLoading(false));

    fetchPortfolios()
    .then((data) => active && setPortfollios(data))
    .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [ticker]);

  // additional feature: For each set of trades received, highlight the largest and smallest trade notionals
  const notionals = trades.map((t) => Math.abs(t.quantity * t.priceUSD));
  const maxNotional = notionals.length > 0 ? Math.max(...notionals) : 0;
  const minNotional = notionals.length > 0 ? Math.min(...notionals) : 0;

  return (
    <>
      <h2>Trades Search</h2>
      <div style={{ marginBottom: 40 }}>
        <TextField
          label="Search by ticker"
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
          style={{ width: 400 }}
        />
      </div>
      <p>Trades count: {trades?.length}</p>

      {loading && <Loader />}
      <TradeGrid
        trades={trades}
        maxNotional={maxNotional}
        minNotional={minNotional}
      />
    </>
  );
}
