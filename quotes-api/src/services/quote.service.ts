import { db } from "../config/db.js";
import { HttpError } from "../utils/http-error.js";
import * as CategoryService from "./category.service.js";

import type { BaseQuote, Quote } from "../types/quote.interface.js";

const quoteFields = `
  id,
  quote,
  author,
  category_id AS "categoryId",
  created_at AS "createdAt"
`;

// Read all
export const findQuotes = async (): Promise<Quote[]> => {
  const result = await db.query<Quote>(
    `SELECT ${quoteFields}
     FROM quotes
     ORDER BY id`
  );

  return result.rows;
};

// Read by ID
export const findQuoteById = async (id: number): Promise<Quote> => {
  const result = await db.query<Quote>(
    `SELECT ${quoteFields}
     FROM quotes
     WHERE id = $1`,
    [id]
  );

  const quote = result.rows[0];

  if (!quote) {
    throw new HttpError(404, "Quote not found");
  }

  return quote;
};

// Read by category
export const findQuotesByCategory = async (
  categoryId: number
): Promise<Quote[]> => {
  await CategoryService.findCategoryById(categoryId);

  const result = await db.query<Quote>(
    `SELECT ${quoteFields}
     FROM quotes
     WHERE category_id = $1
     ORDER BY id`,
    [categoryId]
  );

  return result.rows;
};

// Random quote
export const findRandomQuote = async (): Promise<Quote> => {
  const result = await db.query<Quote>(
    `SELECT ${quoteFields}
     FROM quotes
     ORDER BY RANDOM()
     LIMIT 1`
  );

  const quote = result.rows[0];

  if (!quote) {
    throw new HttpError(404, "No quotes found");
  }

  return quote;
};

// Create
export const createQuote = async (input: BaseQuote): Promise<Quote> => {
  try {
    await CategoryService.findCategoryById(input.categoryId);

    const result = await db.query<Quote>(
      `INSERT INTO quotes (quote, author, category_id)
       VALUES ($1, $2, $3)
       RETURNING ${quoteFields}`,
      [input.quote, input.author, input.categoryId]
    );

    const quote = result.rows[0];

    if (!quote) {
      throw new Error("Failed to create quote");
    }

    return quote;
  } catch (error: unknown) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (isDatabaseError(error, "23503")) {
      throw new HttpError(404, "Category not found");
    }

    throw error;
  }
};

// Update
export const updateQuote = async (
  id: number,
  input: BaseQuote
): Promise<Quote> => {
  try {
    await findQuoteById(id);
    await CategoryService.findCategoryById(input.categoryId);

    const result = await db.query<Quote>(
      `UPDATE quotes
       SET quote = $1,
           author = $2,
           category_id = $3
       WHERE id = $4
       RETURNING ${quoteFields}`,
      [input.quote, input.author, input.categoryId, id]
    );

    const quote = result.rows[0];

    if (!quote) {
      throw new Error("Failed to update quote");
    }

    return quote;
  } catch (error: unknown) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (isDatabaseError(error, "23503")) {
      throw new HttpError(404, "Category not found");
    }

    throw error;
  }
};

// Delete
export const removeQuote = async (id: number): Promise<Quote> => {
  const result = await db.query<Quote>(
    `DELETE FROM quotes
     WHERE id = $1
     RETURNING ${quoteFields}`,
    [id]
  );

  const quote = result.rows[0];

  if (!quote) {
    throw new HttpError(404, "Quote not found");
  }

  return quote;
};

// Database error helper
const isDatabaseError = (error: unknown, code: string): boolean => {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
};
