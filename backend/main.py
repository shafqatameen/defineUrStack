from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import StackState, CompatibilityResponse, evaluate_compatibility, PipelineRequest

app = FastAPI(title="Dynamic Compatibility Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/compatibility", response_model=CompatibilityResponse)
async def check_compatibility(state: StackState):
    """
    Receives the current selected stack state and returns a dictionary 
    of restricted options for specific categories.
    """
    return evaluate_compatibility(state)

@app.post("/api/deploy-pipeline")
async def generate_deployment_pipeline(req: PipelineRequest):
    print(f"Generating scripts for {req.deployment.hostingProvider} using {req.deployment.executionEngine}...")
    
    # In a real app, you would dynamically generate Terraform/Docker scripts here based on the req
    return {"message": f"Deployment scripts generated successfully for {req.deployment.hostingProvider}!"}
