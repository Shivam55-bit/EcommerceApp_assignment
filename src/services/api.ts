import axios, { AxiosError } from "axios";
import { Product } from "../types";

const API_URL = "https://fakestoreapi.com/products";

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

/**
 * Validates product data from API
 */
const validateProduct = (product: any): product is Product => {
  return (
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.price === "number" &&
    typeof product.description === "string" &&
    typeof product.category === "string" &&
    typeof product.image === "string" &&
    product.rating &&
    typeof product.rating.rate === "number" &&
    typeof product.rating.count === "number"
  );
};

/**
 * Fetches all products from the API with error handling and validation
 */
export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await axios.get<any[]>(API_URL, {
      timeout: 10000, // 10 second timeout
    });

    if (!Array.isArray(response.data)) {
      throw new Error("API response is not an array");
    }

    // Validate and filter products
    const validProducts = response.data.filter((item) => {
      const isValid = validateProduct(item);
      if (!isValid) {
        console.warn(`Invalid product data received:`, item);
      }
      return isValid;
    });

    if (validProducts.length === 0) {
      throw new Error("No valid products received from API");
    }

    return validProducts;
  } catch (error) {
    const apiError = handleApiError(error);
    throw apiError;
  }
};

/**
 * Handles and transforms axios errors into user-friendly messages
 */
export const handleApiError = (error: any): ApiError => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    if (axiosError.response) {
      // Server responded with error status
      return {
        message: `Server Error: ${axiosError.response.status}. Please try again later.`,
        code: "SERVER_ERROR",
        statusCode: axiosError.response.status,
      };
    } else if (axiosError.request) {
      // Request made but no response
      return {
        message: "Network error. Please check your internet connection.",
        code: "NETWORK_ERROR",
      };
    } else if (axiosError.code === "ECONNABORTED") {
      return {
        message: "Request timeout. Please try again.",
        code: "TIMEOUT",
      };
    }
  }

  if (error instanceof Error && error.message === "API response is not an array") {
    return {
      message: "Invalid response format from server.",
      code: "INVALID_FORMAT",
    };
  }

  // Generic error
  return {
    message: error?.message || "An unexpected error occurred. Please try again.",
    code: "UNKNOWN_ERROR",
  };
};