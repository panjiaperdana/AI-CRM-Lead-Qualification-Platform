# AI CRM Lead Qualification Platform

An automated CRM and lead qualification workflow powered by **n8n**, **Groq**, and **Supabase**, featuring conversational memory and an interactive Chat UI.

## Overview

This project streamlines lead management and qualification by combining deterministic database operations with AI-driven scoring. Users can interact via a Chat UI to create, search, update, and delete leads while automatically evaluating lead quality.

## Key Features

- **Lead Management (CRUD):** Create, search, update, and delete lead records seamlessly.
- **AI Lead Scoring:** Automatically evaluates and scores incoming leads using LLM reasoning.
- **Conversational Memory:** Maintains session context across multi-turn interactions.
- **Chat UI:** Interactive conversational interface to trigger and manage CRM workflows.

## Tech Stack & Requirements

- **Workflow Orchestration:** [n8n](https://n8n.io/)
- **Database & Backend:** [Supabase](https://supabase.com/)
- **LLM Inference:** [Groq](https://groq.com/)

## Getting Started

### Prerequisites

Ensure you have the following accounts and credentials ready before running the workflow:

1. An active **n8n** instance (Cloud or Self-Hosted).
2. A **Supabase** project with your leads table configured (`SUPABASE_URL` and `SUPABASE_ANON_KEY` / `SERVICE_ROLE_KEY`).
3. A **Groq** API key (`GROQ_API_KEY`).