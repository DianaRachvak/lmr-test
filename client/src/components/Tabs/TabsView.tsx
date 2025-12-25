import { Tabs, Tab, Box } from '@material-ui/core';
import { useState } from 'react';
import { TradeSearch } from '../Trades/TradeSearch';
import { PortfolioBarChart } from '../Portfolios/PortfolioBarChart';

export function TabsView() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab label="Trades" />
        <Tab label="Portfolios" />
      </Tabs>

      <Box mt={3}>
        {tab === 0 && <TradeSearch />}
        {tab === 1 && <PortfolioBarChart />}
      </Box>
    </Box>
  );
}
