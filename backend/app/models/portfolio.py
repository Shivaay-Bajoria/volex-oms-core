from app.models.base import Base
from sqlalchemy.orm import relationship
from sqlalchemy import Column, Numeric, String, ForeignKey, Integer
import uuid
from sqlalchemy.dialects.postgresql import UUID

class Portfolio(Base):
    __tablename__ = "portfolios"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=False)
    quantity = Column(Numeric(20, 4), default=0)
    locked = Column(Numeric(20, 4), default=0)

    user = relationship("app.models.user.User", backref="portfolio")
    asset = relationship("app.models.asset.Asset")

