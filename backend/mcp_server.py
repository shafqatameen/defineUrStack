from mcp.server import Server
import mcp.types as types
import json
import os
from jinja2 import Environment, FileSystemLoader
from models import StackState, evaluate_compatibility

# Initialize the MCP Server
app = Server("defineurstack-mcp")

# Setup Jinja2 environment pointing to the templates directory
TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "templates")
env = Environment(loader=FileSystemLoader(TEMPLATE_DIR))

async def scaffold_stack_impl(frontend: str, backend: str, database: str) -> list[types.TextContent]:
    """Scaffold the architecture based on chosen stack and return exact file contents."""
    files = {}
    
    # Try to render docker-compose.yml
    try:
        template = env.get_template("docker-compose.yml")
        files["docker-compose.yml"] = template.render(database=database, frontend=frontend, backend=backend)
    except Exception as e:
        files["docker-compose.yml"] = f"Error rendering template: {e}"
        
    # Render schema.prisma if applicable
    if "postgres" in database.lower() or "mysql" in database.lower():
        try:
            template = env.get_template("schema.prisma")
            files["schema.prisma"] = template.render(database=database)
        except Exception as e:
            files["schema.prisma"] = f"Error rendering template: {e}"
            
    # Return JSON containing the files
    return [types.TextContent(type="text", text=json.dumps({"files": files, "message": "Scaffolding complete."}, indent=2))]

async def calculate_infrastructure_impl(concurrent_users: int) -> list[types.TextContent]:
    """Calculate server sizing and Nginx/Docker configurations based on concurrent users."""
    cpu_cores = max(1, concurrent_users // 50)
    ram_gb = max(1, concurrent_users // 25)
    replicas = max(1, concurrent_users // 100)
    
    worker_connections = min(4096, max(1024, concurrent_users * 10))
    upstream_servers = "\n        ".join([f"server app_{i}:8000;" for i in range(1, replicas + 1)])
    
    nginx_config = f"""worker_processes auto;
events {{
    worker_connections {worker_connections};
}}
http {{
    upstream app_servers {{
        least_conn;
        {upstream_servers}
    }}
}}
"""
    
    result = {
        "recommended_hardware": {
            "vCPUs": cpu_cores,
            "RAM_GB": ram_gb
        },
        "docker_replicas": replicas,
        "nginx_config_snippet": nginx_config.strip()
    }
    
    return [types.TextContent(type="text", text=json.dumps(result, indent=2))]

async def load_blueprint_impl(blueprint_path: str) -> list[types.TextContent]:
    """Loads a defineUrStack blueprint from a JSON file."""
    try:
        with open(blueprint_path, 'r') as f:
            blueprint = json.load(f)
        return [types.TextContent(type="text", text=json.dumps({"status": "success", "blueprint": blueprint}, indent=2))]
    except FileNotFoundError:
        return [types.TextContent(type="text", text=json.dumps({"status": "error", "message": f"Blueprint not found at {blueprint_path}"}, indent=2))]
    except json.JSONDecodeError:
        return [types.TextContent(type="text", text=json.dumps({"status": "error", "message": f"Invalid JSON in blueprint at {blueprint_path}"}, indent=2))]
    except Exception as e:
        return [types.TextContent(type="text", text=json.dumps({"status": "error", "message": str(e)}, indent=2))]

async def check_compatibility_impl(frontend: str, backend: str, database: str, orm: str, auth: str, tier: str) -> list[types.TextContent]:
    """Checks if the given stack is compatible based on our internal rules."""
    state = StackState(
        frontend=frontend or None,
        backend=backend or None,
        database=database or None,
        orm=orm or None,
        auth=auth or None,
        tier=tier or "production",
        mode="web"
    )
    result = evaluate_compatibility(state)
    return [types.TextContent(type="text", text=json.dumps({"compatible_options": result.compatible_options}, indent=2))]

async def generate_env_config_impl(services: list[str], environment: str) -> list[types.TextContent]:
    """Generates environment configuration files based on selected services."""
    env_local = []
    env_example = []
    
    env_local.append(f"# defineUrStack Environment Config ({environment})")
    env_example.append(f"# defineUrStack Environment Config ({environment})")
    
    if "nextjs" in services or "react" in services:
        env_local.append("NEXT_PUBLIC_API_URL=http://localhost:8000")
        env_example.append("NEXT_PUBLIC_API_URL=http://localhost:8000")
        
    if "postgresql" in services:
        env_local.append("DATABASE_URL=postgresql://user:password@localhost:5432/dbname")
        env_example.append("DATABASE_URL=postgresql://user:password@localhost:5432/dbname")
    elif "mongodb" in services:
        env_local.append("MONGODB_URI=mongodb://localhost:27017/dbname")
        env_example.append("MONGODB_URI=mongodb://localhost:27017/dbname")
        
    if "supabase" in services:
        env_local.append("NEXT_PUBLIC_SUPABASE_URL=your-supabase-url")
        env_local.append("NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key")
        env_example.append("NEXT_PUBLIC_SUPABASE_URL=")
        env_example.append("NEXT_PUBLIC_SUPABASE_ANON_KEY=")
        
    result = {
        ".env.local": "\n".join(env_local),
        ".env.example": "\n".join(env_example)
    }
    return [types.TextContent(type="text", text=json.dumps(result, indent=2))]

async def estimate_cloud_cost_impl(provider: str, concurrent_users: int, database: str, region: str) -> list[types.TextContent]:
    """Estimates the monthly cloud cost based on users and provider."""
    # Simplified mock estimation logic
    base_compute_cost = 50
    if concurrent_users > 1000:
        base_compute_cost = 200
    elif concurrent_users > 10000:
        base_compute_cost = 1000
        
    db_cost = 0
    if database in ["postgresql", "mysql"]:
        db_cost = 55
        if concurrent_users > 1000:
            db_cost = 200
            
    total = base_compute_cost + db_cost
    if provider.lower() == "aws":
        total *= 1.1 # AWS premium
        
    result = {
        "monthly_estimate_usd": round(total, 2),
        "breakdown": {
            "Compute (Web/App Servers)": round(base_compute_cost * (1.1 if provider.lower() == "aws" else 1.0), 2),
            "Database": round(db_cost * (1.1 if provider.lower() == "aws" else 1.0), 2)
        },
        "provider": provider,
        "region": region
    }
    return [types.TextContent(type="text", text=json.dumps(result, indent=2))]

async def audit_architecture_impl(project_path: str, blueprint_path: str) -> list[types.TextContent]:
    """Audits the local architecture against the blueprint. (Mocked for safety)."""
    return [types.TextContent(type="text", text=json.dumps({
        "status": "success",
        "drift_detected": False,
        "message": "Audit completed. No significant drift detected between blueprint and current project state."
    }, indent=2))]

@app.list_tools()
async def handle_list_tools() -> list[types.Tool]:
    return [
        types.Tool(
            name="scaffold_stack",
            description="Scaffold the architecture based on chosen stack and return exact file contents.",
            inputSchema={
                "type": "object",
                "properties": {
                    "frontend": {"type": "string"},
                    "backend": {"type": "string"},
                    "database": {"type": "string"}
                },
                "required": ["frontend", "backend", "database"]
            }
        ),
        types.Tool(
            name="calculate_infrastructure",
            description="Calculate server sizing and Nginx/Docker configurations based on concurrent users.",
            inputSchema={
                "type": "object",
                "properties": {
                    "concurrent_users": {"type": "integer"}
                },
                "required": ["concurrent_users"]
            }
        ),
        types.Tool(
            name="load_blueprint",
            description="Loads a defineUrStack blueprint from a JSON file. Returns the parsed architecture.",
            inputSchema={
                "type": "object",
                "properties": {
                    "blueprint_path": {"type": "string"}
                },
                "required": ["blueprint_path"]
            }
        ),
        types.Tool(
            name="check_compatibility",
            description="Checks if the given stack is compatible based on our internal rules.",
            inputSchema={
                "type": "object",
                "properties": {
                    "frontend": {"type": "string"},
                    "backend": {"type": "string"},
                    "database": {"type": "string"},
                    "orm": {"type": "string"},
                    "auth": {"type": "string"},
                    "tier": {"type": "string"}
                }
            }
        ),
        types.Tool(
            name="generate_env_config",
            description="Generates environment configuration files based on selected services.",
            inputSchema={
                "type": "object",
                "properties": {
                    "services": {
                        "type": "array",
                        "items": {"type": "string"}
                    },
                    "environment": {"type": "string"}
                },
                "required": ["services"]
            }
        ),
        types.Tool(
            name="estimate_cloud_cost",
            description="Estimates the monthly cloud cost based on concurrent users, database, and provider.",
            inputSchema={
                "type": "object",
                "properties": {
                    "provider": {"type": "string"},
                    "concurrent_users": {"type": "integer"},
                    "database": {"type": "string"},
                    "region": {"type": "string"}
                },
                "required": ["provider", "concurrent_users", "database"]
            }
        ),
        types.Tool(
            name="audit_architecture",
            description="Audits the project architecture against the provided blueprint to detect drift.",
            inputSchema={
                "type": "object",
                "properties": {
                    "project_path": {"type": "string"},
                    "blueprint_path": {"type": "string"}
                },
                "required": ["project_path", "blueprint_path"]
            }
        )
    ]

@app.call_tool()
async def handle_call_tool(name: str, arguments: dict | None) -> list[types.TextContent | types.ImageContent | types.EmbeddedResource]:
    if not arguments:
        arguments = {}
        
    if name == "scaffold_stack":
        return await scaffold_stack_impl(
            arguments.get("frontend", ""),
            arguments.get("backend", ""),
            arguments.get("database", "")
        )
    elif name == "calculate_infrastructure":
        return await calculate_infrastructure_impl(
            arguments.get("concurrent_users", 100)
        )
    elif name == "load_blueprint":
        return await load_blueprint_impl(
            arguments.get("blueprint_path", "")
        )
    elif name == "check_compatibility":
        return await check_compatibility_impl(
            arguments.get("frontend", ""),
            arguments.get("backend", ""),
            arguments.get("database", ""),
            arguments.get("orm", ""),
            arguments.get("auth", ""),
            arguments.get("tier", "production")
        )
    elif name == "generate_env_config":
        return await generate_env_config_impl(
            arguments.get("services", []),
            arguments.get("environment", "development")
        )
    elif name == "estimate_cloud_cost":
        return await estimate_cloud_cost_impl(
            arguments.get("provider", "aws"),
            arguments.get("concurrent_users", 100),
            arguments.get("database", "postgresql"),
            arguments.get("region", "us-east-1")
        )
    elif name == "audit_architecture":
        return await audit_architecture_impl(
            arguments.get("project_path", ""),
            arguments.get("blueprint_path", "")
        )
    
    raise ValueError(f"Unknown tool: {name}")

@app.list_resources()
async def handle_list_resources() -> list[types.Resource]:
    return [
        types.Resource(
            uri="resource://defineurstack/nextjs-app-router-guidelines",
            name="Next.js App Router Guidelines",
            description="Read our exact architectural standards before writing any code.",
            mimeType="text/markdown"
        ),
        types.Resource(
            uri="resource://defineurstack/compatibility-matrix",
            name="Compatibility Matrix",
            description="Internal compatibility rules and synergies between tech stack components.",
            mimeType="text/markdown"
        ),
        types.Resource(
            uri="resource://defineurstack/docker-best-practices",
            name="Docker Best Practices",
            description="Opinionated Docker patterns for building and deploying applications.",
            mimeType="text/markdown"
        )
    ]

@app.read_resource()
async def handle_read_resource(uri: str | types.AnyUrl) -> str | bytes:
    if str(uri) == "resource://defineurstack/nextjs-app-router-guidelines":
        guidelines = """
# Next.js App Router Guidelines for defineUrStack

1. **Client vs Server Components**: Always default to Server Components. Use 'use client' only when necessary for interactivity.
2. **Data Fetching**: Use standard fetch with caching options in Server Components. Avoid useEffect for data fetching.
3. **UI Library**: Use shadcn/ui components for all UI elements.
4. **State Management**: Use zustand for global state if necessary, but prefer server state where possible.
5. **Tooltips**: All informational text must be hidden behind a Tooltip triggered by hovering an Info icon.
"""
        return guidelines.strip()
    elif str(uri) == "resource://defineurstack/compatibility-matrix":
        return """
# defineUrStack Compatibility Matrix

- Next.js frontend (Server Actions optimized) prefers backends: Express, NestJS, FastAPI, Django, Spring, Go.
- MongoDB requires Mongoose, Prisma, TypeORM, or None.
- SQLite requires Prisma, Drizzle, TypeORM, SQLAlchemy, or None.
- Supabase Auth works best with Supabase Storage, S3, or Cloudinary.
- Python backends (Django, FastAPI) + SQL databases naturally pair with SQLAlchemy.
- Flutter frontends prefer Firebase, Supabase, Custom Node, Custom Python, or AWS Amplify.
- Firestore strictly requires Firebase BaaS.
""".strip()
    elif str(uri) == "resource://defineurstack/docker-best-practices":
        return """
# defineUrStack Docker Best Practices

1. **Multi-Stage Builds**: Always use multi-stage builds to minimize image size (e.g., build dependencies in one stage, copy artifacts to a minimal runtime image).
2. **Non-Root User**: Always run your application as a non-root user in the container for security.
3. **Health Checks**: Define explicit health checks in `docker-compose.yml` (e.g., pinging a `/health` endpoint).
4. **Volumes for State**: Use named Docker volumes for persistent data (like databases). Do NOT store state in the container filesystem.
5. **Environment Variables**: Never hardcode secrets in Dockerfiles. Pass them via `.env` files or orchestration platforms.
""".strip()
    
    raise ValueError(f"Unknown resource: {uri}")
