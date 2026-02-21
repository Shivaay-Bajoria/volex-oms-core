import enum
import uuid
from sqlalchemy.orm import relationship
from sqlalchemy import Numeric, Column, Integer, String, Enum as PgEnum, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.models.base import Base

class OrderSide(str, enum.Enum):
    BUY = "BUY"
    SELL = "SELL"

class OrderType(str, enum.Enum):
    MARKET = "MARKET"
    LIMIT = "LIMIT"

class OrderStatus(str, enum.Enum):
    PENDING = "PENDING"
    CANCELLED = "CANCELLED"
    PARTIALLY_FILLED = "PARTIALLY_FILLED"
    FILLED = "FILLED"
    REJECTED = "REJECTED"

class Order(Base):
    __tablename__ = "orders"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=False)

    side = Column(PgEnum(OrderSide, name="order_side", create_type=False), nullable=False)
    type = Column(PgEnum(OrderType, name="order_type", create_type=False), nullable=False)
    status = Column(PgEnum(OrderStatus, name="order_status", create_type=False), default=OrderStatus.PENDING)
    price = Column(Numeric(20,4), nullable=True)
    quantity = Column(Numeric(20,4), nullable=False)
    quantity_filled = Column(Numeric(20,4), default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    user = relationship("app.models.user.User", back_populates="orders")
    asset = relationship("app.models.asset.Asset")
    executions = relationship("app.models.execution.Execution", back_populates="order")