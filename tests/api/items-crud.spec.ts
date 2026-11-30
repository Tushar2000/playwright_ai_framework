import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

/*test.describe.serial('Items API Tests', () => {
  // Configuration
  const BASE_URL = process.env.API_BASE_URL;

  if (!BASE_URL) {
    throw new Error('API_BASE_URL must be set in .env');
  }

  test('CRUD - Create, read, update, and delete an item @master @regression @api', async ({
    request,
  }) => {
    let createdId: string | undefined;
    let itemDeleted = false;

    try {
      // GET - All Items
      await test.step('GET - Retrieve all items', async () => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_ITEMS}`);

        expect(response.status()).toBe(200);

        const items = await response.json();
        expect(Array.isArray(items)).toBeTruthy();
        expect(items.length).toBeGreaterThan(0);

        for (const item of items) {
          expect(item.id).toBeTruthy();
          expect(typeof item.id).toBe('string');
          expect(typeof item.name).toBe('string');
          expect(typeof item.description).toBe('string');
          expect(typeof item.active).toBe('boolean');
        }
      });

      const createPayload = {
        name: `API CRUD ${Date.now()} ${RandomDataUtil.getProductName()}`,
        description: RandomDataUtil.getProductDescription(),
        active: true,
      };

      // POST - Create Item
      await test.step('POST - Create an item', async () => {
        const response = await request.post(`${BASE_URL}${Routes.CREATE_ITEM}`, {
          data: createPayload,
        });

        expect(response.status()).toBe(201);

        const createdItem = await response.json();
        expect(createdItem).toMatchObject(createPayload);
        expect(createdItem.id).toBeTruthy();
        expect(typeof createdItem.id).toBe('string');
        createdId = createdItem.id;
      });

      if (!createdId) {
        throw new Error('Create item response did not include an ID');
      }

      const itemId = createdId;
      const itemPath = Routes.GET_ITEM_BY_ID.replace('{id}', encodeURIComponent(itemId));
      const itemUrl = `${BASE_URL}${itemPath}`;

      // GET - Item By ID
      await test.step('GET - Retrieve the created item', async () => {
        const response = await request.get(itemUrl);

        expect(response.status()).toBe(200);
        expect(await response.json()).toMatchObject({
          id: itemId,
          ...createPayload,
        });
      });

      const updatePayload = {
        name: `Updated ${createPayload.name}`,
        description: RandomDataUtil.getProductDescription(),
        active: false,
      };

      // PUT - Update Item
      await test.step('PUT - Update the created item', async () => {
        const updatePath = Routes.UPDATE_ITEM.replace('{id}', encodeURIComponent(itemId));
        const response = await request.put(`${BASE_URL}${updatePath}`, {
          data: updatePayload,
        });

        expect(response.status()).toBe(200);
        expect(await response.json()).toMatchObject({
          id: itemId,
          ...updatePayload,
        });
      });

      // GET - Verify Updated Item
      await test.step('GET - Verify the updated item', async () => {
        const response = await request.get(itemUrl);

        expect(response.status()).toBe(200);
        expect(await response.json()).toMatchObject({
          id: itemId,
          ...updatePayload,
        });
      });

      // DELETE - Remove Item
      await test.step('DELETE - Remove the created item', async () => {
        const deletePath = Routes.DELETE_ITEM.replace('{id}', encodeURIComponent(itemId));
        const response = await request.delete(`${BASE_URL}${deletePath}`);

        expect([200, 204]).toContain(response.status());
        itemDeleted = true;
      });

      // GET - Verify Item Was Deleted
      await test.step('GET - Verify the item no longer exists', async () => {
        const response = await request.get(itemUrl);

        expect(response.status()).toBe(404);
      });
    } finally {
      if (createdId && !itemDeleted) {
        const deletePath = Routes.DELETE_ITEM.replace('{id}', encodeURIComponent(createdId));
        const response = await request.delete(`${BASE_URL}${deletePath}`);

        expect([200, 204, 404]).toContain(response.status());
      }
    }
  });
});*/
