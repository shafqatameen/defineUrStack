from pydantic import BaseModel
from typing import Optional, List, Dict

class StackState(BaseModel):
    frontend: Optional[str] = None
    backend: Optional[str] = None
    database: Optional[str] = None
    orm: Optional[str] = None
    auth: Optional[str] = None
    styling: Optional[str] = None
    stateManagement: Optional[str] = None
    storage: Optional[str] = None
    payments: Optional[str] = None
    testing: Optional[str] = None
    cicd: Optional[str] = None
    analytics: Optional[str] = None
    tier: str
    mode: str = "web"

class CompatibilityResponse(BaseModel):
    # Map of category -> list of ONLY allowed IDs. 
    # If a category is not in the map, all options are allowed.
    compatible_options: Dict[str, List[str]]

def evaluate_compatibility(state: StackState) -> CompatibilityResponse:
    restrictions = {}
    
    if state.mode == "web":
        # Rule 1: Next.js frontend is heavily optimized for Server Actions
        if state.frontend == "react":
            restrictions["backend"] = ["express", "nestjs", "fastapi", "django", "spring", "go"]
            
        # Rule 2: MongoDB compatibility
        if state.database == "mongodb":
            restrictions["orm"] = ["mongoose", "prisma", "typeorm", "none"]
            
        # Rule 3: SQLite compatibility
        if state.database == "sqlite":
            restrictions["orm"] = ["prisma", "drizzle", "typeorm", "sqlalchemy", "none"]
            
        # Rule 4: Supabase ecosystem synergy
        if state.auth == "supabase":
            restrictions["storage"] = ["supabase-storage", "s3", "cloudinary", "none"]
            
        # Rule 5: Python backends naturally pair with SQLAlchemy
        if state.backend in ["django", "fastapi"]:
            if state.database in ["postgresql", "mysql", "sqlite"]:
                restrictions["orm"] = ["sqlalchemy", "none"]
                
    elif state.mode == "app":
        # Rule 1: Flutter backend pairings
        if state.frontend == "flutter":
            restrictions["backend"] = ["firebase", "supabase", "custom-node", "custom-python", "awsamplify"]
            
        # Rule 2: Firestore strictly requires Firebase BaaS
        if state.database == "firestore":
            restrictions["backend"] = ["firebase"]
            
    return CompatibilityResponse(compatible_options=restrictions)

class StackPayload(BaseModel):
    frontend: str
    backend: str
    database: str
    orm: str

class DeploymentPayload(BaseModel):
    hostingProvider: str
    deliveryMethod: str
    executionEngine: str

class ScalePayload(BaseModel):
    totalUsers: int
    concurrentUsers: int
    dataVolume: int
    dataUnit: str

class PipelineRequest(BaseModel):
    stack: StackPayload
    deployment: DeploymentPayload
    scale: ScalePayload
