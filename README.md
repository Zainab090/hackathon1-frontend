# Docusaurus Frontend for RAG Chatbot

This directory contains the Docusaurus-based frontend for the RAG Chatbot for Book project.

## Installation

First, install the required dependencies:

```bash
npm install
```

## Local Development

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Features

- Dedicated chatbot page at `/chatbot`
- Floating chatbot widget available on all pages
- Integration with book content
- Text selection functionality for context-specific queries

## Environment Variables

The API endpoint is configured via the `.env` file in this directory. By default, it connects to `http://localhost:8000` for the backend API.

To customize the API endpoint, update the REACT_APP_API_ENDPOINT value in the .env file:

REACT_APP_API_ENDPOINT=https://your-api-endpoint.com