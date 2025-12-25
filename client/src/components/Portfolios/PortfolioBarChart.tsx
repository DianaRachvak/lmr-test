import { useEffect, useState } from 'react';
import { fetchTrades, fetchPortfolios } from '../../apis/apiCalls';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Loader } from '../Loader/Loader';

interface PortfolioBarData {
  name: string;
  notional: number;
}

export function PortfolioBarChart() {
  const [data, setData] = useState<PortfolioBarData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([fetchTrades(), fetchPortfolios()])
      .then(([trades, portfolios]) => {
        if (!active) return;
        const map: Record<number, number> = {};

        trades.forEach((t) => {
          map[t.portfolioId] =
            (map[t.portfolioId] || 0) + t.quantity * t.priceUSD;
        });

        setData(
          portfolios.map((p) => ({
            name: p.portfolioName,
            notional: map[p.portfolioId] || 0,
          }))
        );
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={600}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 50, bottom: 40 }}
        >
          <XAxis
            dataKey="name"
            label={{
              value: 'Portfolio',
              position: 'bottom',
              offset: 20,
            }}
          />
          <YAxis
            label={{
              value: 'Net Notional Value (USD)',
              angle: -90,
              position: 'left',
              offset: 30,
            }}
          />
          <Tooltip />
          <Bar dataKey="notional">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.notional >= 0 ? 'green' : 'red'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
