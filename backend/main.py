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

import os
import httpx
from dotenv import load_dotenv

# Load environment variables from the parent directory
load_dotenv(dotenv_path="../.env")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

@app.post("/api/deploy-pipeline")
async def generate_deployment_pipeline(req: PipelineRequest):
    print(f"Generating scripts for {req.deployment.hostingProvider} using {req.deployment.executionEngine}...")
    
    if req.deployment.output_method == 'ai':
        if not OPENROUTER_API_KEY:
            return {"message": "Error: OPENROUTER_API_KEY not found in .env file."}
        
        prompt = f"""You are an expert DevOps Architect. Generate a highly detailed Markdown instruction file (a 'SKILL.md') that explains exactly how to deploy the user's application.
        
Core Stack:
- Frontend: {req.stack.frontend}
- Backend: {req.stack.backend}
- Database: {req.stack.database}
- ORM: {req.stack.orm}

Deployment Architecture:
- Hosting Provider: {req.deployment.hostingProvider}
- CI/CD Delivery Method: {req.deployment.deliveryMethod}
- Execution Engine: {req.deployment.executionEngine}

Scale Requirements:
- Total Users: {req.scale.totalUsers}
- Concurrent Users: {req.scale.concurrentUsers}
- Data Volume: {req.scale.dataVolume} {req.scale.dataUnit}

Generate a comprehensive guide including best practices, potential pitfalls, and exact steps to build the CI/CD pipeline and configure the execution engine on this specific hosting provider."""

        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    "https://openrouter.ai/api/v1/chat/completions",
                    headers={
                        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                        "Content-Type": "application/json"
                    },
                    json={
                        "model": "openrouter/free",
                        "messages": [{"role": "user", "content": prompt}],
                        "max_tokens": 3000
                    },
                    timeout=30.0
                )
                response.raise_for_status()
                data = response.json()
                markdown_output = data["choices"][0]["message"]["content"]
                
                return {
                    "message": "AI Deployment Architecture generated successfully!",
                    "markdown": markdown_output
                }
            except Exception as e:
                print(f"OpenRouter API error: {e}")
                return {"message": "Error connecting to AI service."}

    # Fallback for template or local_fs
    return {"message": f"Deployment scripts generated successfully for {req.deployment.hostingProvider}!"}

# MCP Integration
from fastapi import Request
from sse_starlette.sse import EventSourceResponse
from mcp.server.sse import SseServerTransport
from mcp_server import app as mcp_app
import asyncio

sse_transport = None

@app.get("/mcp/sse")
async def mcp_sse(request: Request):
    global sse_transport
    sse_transport = SseServerTransport("/mcp/messages")
    
    async def run_server():
        await mcp_app.run(
            sse_transport.read_stream,
            sse_transport.write_stream,
            mcp_app.create_initialization_options()
        )
    
    asyncio.create_task(run_server())
    
    return await sse_transport.handle_sse(request.scope, request.receive, request._send)

@app.post("/mcp/messages")
async def mcp_messages(request: Request):
    global sse_transport
    if sse_transport is None:
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail="SSE connection not established")
    await sse_transport.handle_post_message(request.scope, request.receive, request._send)
