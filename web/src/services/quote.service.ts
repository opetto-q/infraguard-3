import type { Quote, BaseQuote } from "../types/quote.interface.js";

const API_URL = "/api/quote";

// Read random
export const findRandomQuote = async (): Promise<Quote> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch random quote");
  }

  return response.json();
};

// Read all
export const findQuotes = async (): Promise<Quote[]> => {
  const response = await fetch(`${API_URL}/all`);

  if (!response.ok) {
    throw new Error("Failed to fetch quotes");
  }

  return response.json();
};

// Read by ID
export const findQuoteById = async (id: number): Promise<Quote> => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch quote");
  }

  return response.json();
};

// Read by category
export const findQuotesByCategory = async (
  categoryId: number
): Promise<Quote[]> => {
  const response = await fetch(`${API_URL}/category/${categoryId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch quotes by category");
  }

  return response.json();
};

// Create
export const createQuote = async (input: BaseQuote): Promise<Quote> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Failed to create quote");
  }

  return response.json();
};

// Update
export const updateQuote = async (
  id: number,
  input: BaseQuote
): Promise<Quote> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Failed to update quote");
  }

  return response.json();
};

// Delete
export const removeQuote = async (id: number): Promise<Quote> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete quote");
  }

  return response.json();
};
