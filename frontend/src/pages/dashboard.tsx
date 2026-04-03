import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaChartLine } from 'react-icons/fa';
import { useMarketStore } from '../utils/marketStore';

export default function Dashboard() {
    const navigate =  useNavigate();
    const [user, setUser] = useState({ name: 'Trade', id: ""});
    const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
    const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('LIMIT');

    const { stocks, updatePrices, selectedSymbol, setSelectedSymbol } = useMarketStore();

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        const name = sessionStorage.getItem("user_name");
        if (!token) navigate("/");
        if (name) setUser({ name, id: "Inst-001"});

        const interval = setInterval(() => {
            updatePrices();
        }, 1500);

        return () => clearInterval(interval);
    }, [navigate, updatePrices]);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate("/");
    };

    //Styles
    const cardStyle = {
        backgroundColor: '#161619',
        borderRadius: '8px',
        border: '1px solid #2a2a2d',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column' as const
    };

    const cardHeaderStyle = {
        padding: '12px 15px',
        borderBottom: '1px solid #2a2a2a',
        fontSize: '14px',
        fontWeight: '600',
        backgroundColor: '#1a1a1d',
        color: '#ccc'
    };

    const headerButtonStyle = {
        backgroundColor: '#222',
        color: '#ccc',
        border: '1px solid #333',
        borderRadius: '4px',
        padding: '6px 12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        fontSize: '13px',
    };

    const timeFrameStyle = {
        fontSize: '11px',
        padding: '2px 8px',
        backgroundColor: '#333',
        borderRadius: '3px',
        cursor: 'pointer',
        color: '#D4AF37',
        border: '1px solid #444'
    };

    const labelStyle = {
        display: 'block',
        fontSize: '11px',
        color: '#888',
        marginBottom: '6px',
        fontWeight: '500',
    };

    const inputStyle = {
        width: '100%',
        padding: '10px',
        border: '1px solid #333',
        backgroundColor: '#0b0b0d',
        borderRadius: '4px',
        color: 'white',
        outline: 'none',
        fontSize: '14px',
        fontFamily: 'monospace'
    };

    //SubComponets
    function TickerItem({symbol, price, change}: any) {
        const isUp = change >= 0;
        return (
            <span style={{
                display:'flex',
                alignItems: 'center',
                fontSize: '13px',
                minWidth: '140px'
            }}>
                <span style={{
                    fontWeight: 'bold',
                    marginRight:'8px',
                    color: '#eee',
                }}>{symbol}</span>
                <span style={{
                    marginRight: '8px',
                    color: '#bbb'
                }}>${price}</span>
                <span style={{color: isUp ? '#00c853' : '#ff3d00'}}>{isUp ? '+' : '-'}{change}%</span>
            </span>
        );
    }

    function MarketRow({ symbol, name, price, change }: any) {
        const isUp = change >= 0;
        return (
            <div onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1f1f22'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            style={{
                display:'grid',
                gridTemplateColumns: '1fr 100px 80px',
                padding: '12px 8px',
                alignItems: 'center',
                transition: 'background 0.2s',
                cursor:'pointer',
                borderBottom: '1px solid #222',
            }}>
                <div>
                    <div style={{
                        fontWeight: 'bold',
                        fontSize: '13px',
                        color: '#e1e1e1',
                    }}>{symbol}</div>
                    <div style={{
                        color: '#666',
                        fontSize: '11px'
                    }}>{name}</div>
                </div>
                <div style={{
                    fontSize: '13px',
                    color:'#e1e1e1',
                    fontVariantNumeric: 'tabular-nums'
                }}>${price}</div>
                <div style={{
                    fontSize: '11px',
                    color: isUp ? '#00c853' : '#ff3d00'
                }}>{isUp ? '+' : ''}{change}%</div>
            </div>
        );
    }

    return (
        <div style={{
            backgroundColor: '#0b0b0b',
            color: '#e1e1e1',
            height: '100vh',
            fontFamily: 'Inter, sans-serif',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto'
        }}>
            {/*Live Ticker Tape*/}
            <div style={{
                backgroundColor: '#1a1a1a',
                position: 'relative',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                padding: '8px 0',
                borderBottom: '1px solid #333',
                flexShrink: 0
            }}>
                <div className='ticker-tape'>
                    {[1, 2, 3].map((key) => (
                        <div key={key} style={{
                            display: 'flex',
                            gap: '40px',
                            paddingRight: '40px'
                        }}>
                            {stocks.map(s => (
                                <TickerItem key={s.symbol + key} symbol={s.symbol} price={s.price.toLocaleString()} change={s.change} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/*Main Header*/}
            <div style={{
                padding: '15px 25px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #222',
                backgroundColor: '#111',
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                }}>
                    <div style={{
                        backgroundColor: '#D4AF37',
                        color: 'black',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                    }}>V</div>
                    <h2 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        margin: 0
                    }}>
                        Velox OMS
                        <span style={{
                            color: '#666',
                            fontSize: '14px',
                            fontWeight: 'normal'
                        }}>
                            Terminal
                        </span>
                    </h2>
                </div>
                <div style={{
                    display: 'flex',
                    gap: '15px'
                }}>
                    <button style={headerButtonStyle}><FaChartLine style={{ marginRight: '6px' }}/> Analytics</button>
                    <button onClick={handleLogout} style={headerButtonStyle}><FaSignOutAlt style={{ marginRight: '6px' }}/> Logout</button>
                </div>
            </div>

            {/*Main Grid Layout*/}
            <div style={{
                padding: '20px',
                display: 'grid',
                gridTemplateColumns: '350px 1fr 300px',
                gap: '20px',
                flex: 1
            }}>
                {/*Left Column*/}
                <div style={cardStyle}>
                    <div style={cardHeaderStyle}>Markets</div>
                    <div style={{padding: '10px'}}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 80px 80px',
                            color: '#666',
                            fontSize: '12px',
                            marginBottom: '10px',
                            padding: '0 8px'
                        }}>
                            <span>Symbol</span>
                            <span>Last Price</span>
                            <span>24h Change</span>
                        </div>
                        {stocks.map((stock) => ( 
                            <div key={stock.symbol} onClick={() => setSelectedSymbol(stock.symbol)}>
                            <MarketRow key={stock.symbol} symbol={stock.symbol} name={stock.name} price={stock.price.toFixed(2)} change={stock.change} />
                            </div>
                        ))}
                    </div>
                </div>

                {/*Middle Column*/}
                <div style={cardStyle}>
                    <div style={{
                        ...cardHeaderStyle, 
                        display: 'flex',
                        justifyContent: 'space-between',
                    }}>
                        <span>{selectedSymbol} Chart</span>
                        <div style={{
                            display: 'flex',
                            gap: '5px',
                        }}>
                            <span style={timeFrameStyle}>1D</span>
                            <span style={{
                                ...timeFrameStyle,
                                color: '#666',
                            }}>1W</span>
                            <span style={{
                                ...timeFrameStyle,
                                color: '#666',
                            }}>1M</span>
                        </div>
                    </div>
                    <div style={{
                        height: '600px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderTop: '1px solid #222',
                        background: 'radial-gradient(circle at center, #1a1a1a 0%, #000 100%)'
                    }}>
                        <span style={{color: '#444'}}>[TradingView Chart Placeholder ]</span>
                    </div>
                </div>

                {/*Right Column*/}
                <div style={cardStyle}>
                    <div style={cardHeaderStyle}>Place Order</div>
                    <div style={{
                        padding: '15px'
                    }}>
                        <div style={{
                            display: 'flex',
                            marginBottom: '15px',
                            backgroundColor: '#222',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div onClick={() => setSide('BUY')} style={{
                                flex: 1,
                                padding: '8px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontWeight: 'bold',
                                backgroundColor: side == 'BUY' ? '#00c853' : 'transparent',
                                color: side == 'BUY' ? 'black' : '#888'
                            }}>Buy</div>
                            <div onClick={() => setSide('SELL')} style={{
                                flex: 1,
                                padding: '8px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontWeight: 'bold',
                                backgroundColor: side == 'SELL' ? '#ff3d00' : 'transparent',
                                color: side == 'SELL' ? 'white' : '#888'
                            }}>Sell</div>
                        </div>

                        <div style={{
                            display: 'flex',
                            gap: '10px',
                            marginBottom: '15px',
                        }}>
                            <button onClick={() => setOrderType('MARKET')} style={{
                                flex: 1,
                                padding: '8px',
                                backgroundColor: orderType == 'MARKET' ? '#333' : 'transparent',
                                color: orderType == 'MARKET' ? '#D4AF37' : '#666',
                                border: '1px solid #333',
                                cursor: 'pointer',
                                borderRadius: '4px'
                            }}>Market</button>
                            <button onClick={() => setOrderType('LIMIT')} style={{
                                flex: 1,
                                padding: '8px',
                                backgroundColor: orderType == 'LIMIT' ? '#333' : 'transparent',
                                color: orderType == 'LIMIT' ? '#D4AF37' : '#666',
                                border: '1px solid #333',
                                cursor: 'pointer',
                                borderRadius: '4px'
                            }}>Limit</button>
                        </div>

                        <div style={{marginBottom: '15px'}}>
                            <label style={labelStyle}>Symbol</label>
                            <input type='text' value={selectedSymbol} style={inputStyle} readOnly/>
                        </div>
                        <div style={{marginBottom: '15px'}}>
                            <label style={labelStyle}>Quantity</label>
                            <input type='number' defaultValue='100' style={inputStyle}/>
                        </div>
                        {orderType == 'LIMIT' && (
                            <div style={{marginBottom: '15px'}}>
                                <label style={labelStyle}>Price</label>
                                <input type='number' defaultValue='180.52' style={inputStyle}/>
                            </div>
                        )}
                        <div style={{
                            ...labelStyle,
                            color: 'gold',
                        }}>Max Buy</div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#888',
                            marginBottom: '20px',
                            borderTop: '1px solid #222',
                            paddingTop: '10px'
                        }}>
                            <span>Est. Total</span>
                            {orderType == 'MARKET' && (
                                <span style={{
                                color: '#eee'
                            }}>$Market</span>
                            )}
                            {orderType == 'LIMIT' && (
                                <span style={{
                                color: '#eee'
                            }}>$18,245.00</span>
                            )}
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#888',
                            marginBottom: '20px',

                        }}>
                            <span>Fee</span>
                            <span style={{
                                color: '#eee'
                            }}>$0.00</span>
                        </div>

                        <button style={{ 
                            width: '100%', 
                            padding: '12px', 
                            backgroundColor: '#D4AF37', 
                            color: 'black', 
                            fontWeight: 'bold', 
                            border: 'none', 
                            borderRadius: '4px', 
                            cursor: 'pointer', 
                            fontSize: '14px', 
                            transition: 'background 0.2s' 
                            }}>Submit Order</button>
                    </div>
                </div>
            </div>
                

            {/*Bottom Table*/}
            <div style={{padding: '0 20px 20px 20px'}}>
                <div style={cardStyle}>
                    <div style={cardHeaderStyle}>Order Book</div>
                    <div style={{
                        overflowX: 'auto',
                    }}>
                        <table style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            fontSize: '13px',
                            color: '#1e1e1e'
                        }}>
                            <thead>
                                <tr style={{
                                    color: '#888',
                                    borderBottom: '1px solid #2a2a2d',
                                    textAlign: 'left'
                                }}>
                                    <th style={{padding: '15px 20px', fontWeight: '500'}}>Order ID</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500'}}>Time</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500'}}>Symbol</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500'}}>Side</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500'}}>Status</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500', textAlign: 'right'}}>Price</th>
                                    <th style={{padding: '15px 20px', fontWeight: '500', textAlign: 'right'}}>QTY</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Currently empty. Later we will map through real orders like this:
                                orders.map(order => <OrderRow key={order.id} data={order} />)
                                */}
                                
                                {/* Empty State Message (Keep this if no orders exist) */}
                                <tr>
                                    <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: '#444' }}>
                                        No orders placed yet
                                    </td>
                                </tr> 
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <style>{`
            .ticker-tape {
            display: inline-flex;
            width: fit-content;
            animation: ticker 40s linear infinite;
            }

            .ticker-tape:hover {
            animation-play-state: paused;
            }

            @keyframes ticker {
            0% {transform: translateX(0);}
            100% {transform: translateX(-33.33333%);}
            }

            ::-webkit-scrollbar { width: 8px; height: 8px; }
            ::-webkit-scrollbar-track { background: #0b0b0d; }
            ::-webkit-scrollbar-thumb { background: #333; borderRadius: 4px; }
            ::-webkit-scrollbar-thumb:hover { background: #555; }
            
            `}</style>
        </div>
    );
}


