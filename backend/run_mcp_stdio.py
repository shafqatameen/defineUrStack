import asyncio
import sys
import os

# Add the directory containing this script to sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from mcp.server.stdio import stdio_server
from mcp_server import app
async def main():
    async with stdio_server() as (read_stream, write_stream):
        await app.run(
            read_stream,
            write_stream,
            app.create_initialization_options()
        )

if __name__ == "__main__":
    asyncio.run(main())
