-- 1. Creating the ENUM's
CREATE TYPE order_side AS ENUM ('BUY', 'SELL');
CREATE TYPE order_type AS ENUM ('MARKET', 'LIMIT');
CREATE TYPE order_status AS ENUM ('PENDING', 'CANCELLED', 'PARTIALLY_FILLED', 'REJECTED', 'FILLED');

-- User Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    provider VARCHAR(50) NOT NULL,
    picture_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assets Table
CREATE TABLE assets (
    id SERIAL PRIMARY KEY,
    symbol  VARCHAR(10) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(20) NOT NULL
);

-- Wallet Table
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    balance DECIMAL(20, 4) DEFAULT 0.0000,
    locked DECIMAL(20, 4) DEFAULT 0.0000,
    currency VARCHAR(5) DEFAULT 'USD',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT prevent_negative_balance CHECK (balance >= 0) 
);

-- Portfolio
CREATE TABLE portfolios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    asset_id INT REFERENCES assets(id),
    quantity DECIMAL(20, 4) DEFAULT 0.0000,
    locked DECIMAL(20, 4) DEFAULT 0.0000,
    UNIQUE(user_id, asset_id) 
);

-- Order
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    asset_id INT REFERENCES assets(id),
    side order_side NOT NULL,
    type order_type NOT NULL,
    status order_status DEFAULT 'PENDING',
    price DECIMAL(20, 4),
    quantity DECIMAL(20, 4) NOT NULL,
    quantity_filled DECIMAL(20, 4) DEFAULT 0.0000,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

--Execution
CREATE TABLE executions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id),
    price DECIMAL(20, 4) NOT NULL,
    quantity DECIMAL(20, 4) NOT NULL,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_order_user ON orders(user_id);
CREATE INDEX idx_order_status ON orders(status);
CREATE INDEX idx_portfolio_user ON portfolios(user_id);