from mcp.server import Server
from mcp.types import TextContent
import json
import os
from jinja2 import Environment, FileSystemLoader

# Initialize the MCP Server
app = Server("defineurstack-mcp")

# Setup Jinja2 environment pointing to the templates directory
TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "templates")
env = Environment(loader=FileSystemLoader(TEMPLATE_DIR))

@app.tool()
async def scaffold_stack(frontend: str, backend: str, database: str) -> list[TextContent]:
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
    return [TextContent(type="text", text=json.dumps({"files": files, "message": "Scaffolding complete."}, indent=2))]


@app.tool()
async def calculate_infrastructure(concurrent_users: int) -> list[TextContent]:
    """Calculate server sizing and Nginx/Docker configurations based on concurrent users."""
    
    # Mathematical logic for sizing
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
    
    return [TextContent(type="text", text=json.dumps(result, indent=2))]


@app.resource("resource://defineurstack/nextjs-app-router-guidelines")
async def get_nextjs_guidelines() -> str:
    """Read our exact architectural standards before writing any code."""
    guidelines = """
# Next.js App Router Guidelines for defineUrStack

1. **Client vs Server Components**: Always default to Server Components. Use 'use client' only when necessary for interactivity.
2. **Data Fetching**: Use standard fetch with caching options in Server Components. Avoid useEffect for data fetching.
3. **UI Library**: Use shadcn/ui components for all UI elements.
4. **State Management**: Use zustand for global state if necessary, but prefer server state where possible.
5. **Tooltips**: All informational text must be hidden behind a Tooltip triggered by hovering an Info icon.
"""
    return guidelines.strip()
