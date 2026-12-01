# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\items-crud.spec.ts >> Items API Tests >> CRUD - Create, read, update, and delete an item @master @regression @api
- Location: tests\api\items-crud.spec.ts:16:3

# Error details

```
AggregateError: apiRequestContext.get: connect ECONNREFUSED ::1:3000
connect ECONNREFUSED 127.0.0.1:3000
Call log:
  - → GET http://localhost:3000/items
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br

```