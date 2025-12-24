import { useEffect, useState } from "react";
import { Portfolio, Trade } from "../models/LmrTestModels";

export function ApiTestComponent() {

    const [trades, setTrades] = useState<Trade[] | undefined>(undefined);
    const [portfolios, setPortfolios] = useState<Portfolio[] | undefined>(undefined);

    useEffect(() => {
        fetch("/trades").then(r => r.json()).then(t => setTrades(t));
        fetch("/portfolios").then(r => r.json()).then(p => setPortfolios(p));
    }, []);

    return (
        <div>
            <p>{trades == null ? "Loading Trades" : `Success! retrieved ${trades.length} trades`}</p>
            <p>{portfolios == null ? "Loading Portfolios" : `Success! retrieved ${portfolios.length} portfolios`}</p>
        </div>
    );
}