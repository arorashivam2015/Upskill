# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Application

```bash
# Quick start (from repo root)
./run.sh

# Manual start
cd backend && uv run uvicorn app:app --reload --port 8000
```

App runs at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

Requires a `.env` file in the repo root with `ANTHROPIC_API_KEY=...` (see `.env.example`).

## Dependencies

Uses `uv` as the package manager. To install dependencies:
```bash
uv sync
```

All backend code runs from the `backend/` directory. The `uv run` prefix is required since there is no virtualenv activation step in the workflow.

## Architecture

This is a full-stack RAG (Retrieval-Augmented Generation) system with a FastAPI backend and a vanilla JS frontend.

**Request flow:**
1. Frontend (`frontend/script.js`) POSTs `{ query, session_id }` to `/api/query`
2. `app.py` delegates to `RAGSystem.query()`
3. `RAGSystem` builds a prompt, fetches session history, then calls `AIGenerator.generate_response()`
4. Claude is called with the `search_course_content` tool available
5. If Claude invokes the tool, `ToolManager` dispatches to `CourseSearchTool`, which queries ChromaDB via `VectorStore`
6. A second Claude call synthesizes the search results into a final answer
7. Sources and history are updated; `{ answer, sources, session_id }` returned to the frontend

**Key architectural decisions:**
- `RAGSystem` (`rag_system.py`) is the central orchestrator — it wires together all components and is the only entry point for queries and document ingestion.
- Tool calling is the only search path: Claude decides when to search; there is no pre-retrieval step. Only one tool exists: `search_course_content`.
- ChromaDB uses two collections: `course_catalog` (course-level metadata, used for fuzzy course name resolution) and `course_content` (chunked lesson text, used for semantic search). Course title is used as the document ID in both.
- Session history is stored in-memory in `SessionManager`, capped at 2 exchanges. It is injected into Claude's system prompt (not as message history).
- Documents are loaded at startup via `app.py`'s `startup_event`. Deduplication is done by checking existing course titles in `course_catalog` before adding.

**Course document format** (`.txt` files in `docs/`):
```
Course Title: <title>
Course Link: <url>
Course Instructor: <name>
Lesson 0: <title>
Lesson Link: <url>
<lesson content>
Lesson 1: <title>
...
```

**Config** (`backend/config.py`): All tuneable parameters live here — model name, chunk size (800), chunk overlap (100), max search results (5), max history (2), ChromaDB path.
