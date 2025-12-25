import { AgGridReact } from 'ag-grid-react';
import {
  ColDef,
  RowClassParams,
  ModuleRegistry,
  AllCommunityModule,
  RowStyle,
  GridReadyEvent,
} from 'ag-grid-community';
import { Trade } from '../../models/LmrTestModels';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

ModuleRegistry.registerModules([AllCommunityModule]);

interface Props {
  trades: Trade[];
  maxNotional: number;
  minNotional: number;
}

export function TradeGrid({ trades, maxNotional, minNotional }: Props) {
  const onGridReady = (params: GridReadyEvent) => {
    params.api.sizeColumnsToFit();
  };

  const columns: ColDef[] = [
    { field: 'ticker', filter: true, sortable: true },
    { field: 'quantity', filter: true, sortable: true },
    { field: 'priceUSD', filter: true, sortable: true },
    { field: 'portfolioId', filter: true, sortable: true },
  ];

  const getRowStyle = (params: RowClassParams): RowStyle | undefined => {
    const data = params.data as Trade | undefined;
    if (!data) return;

    const notional = Math.abs(data.quantity * data.priceUSD);
    // EPS avoids floating-point equality issues
    const EPS = 0.0001;
    const style: RowStyle = {};

    // Buy/sell
    if (data.quantity > 0) {
      style.backgroundColor = '#e8f5e9';
    } else if (data.quantity < 0) {
      style.backgroundColor = '#fdecea';
    }

    // Largest/smallest notional
    if (Math.abs(notional - maxNotional) < EPS && maxNotional > 0) {
      style.borderLeft = '4px solid green';
    } else if (Math.abs(notional - minNotional) < EPS && minNotional > 0) {
      style.borderLeft = '4px solid red';
    }

    return style;
  };

  return (
    <div className="ag-theme-alpine" style={{ height: '65vh', margin: 15 }}>
      <AgGridReact
        rowData={trades}
        columnDefs={columns}
        getRowStyle={getRowStyle}
        onGridReady={onGridReady}
      />
    </div>
  );
}
