import uuid
from sqlalchemy.orm import relationship
from sqlalchemy import Column, Numeric, ForeignKey, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.models.base import Base

class Execution(Base):
    __tablename__ = "executions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    order_id = Column(UUID(as_uuid=True), ForeignKey("orders.id"), nullable=False)
    price = Column(Numeric(20, 4), nullable=False)
    quantity = Column(Numeric(20, 4), nullable=False)
    executed_at = Column(DateTime(timezone=True), server_default=func.now())

    order = relationship("app.models.order.Order", back_populates="executions")