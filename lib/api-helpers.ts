// API Response Helper
export class ApiResponse {
  static success(data: any, message?: string, statusCode: number = 200) {
    return {
      success: true,
      message: message || "Success",
      data,
      statusCode,
    };
  }

  static error(message: string, statusCode: number = 400, errors?: any) {
    return {
      success: false,
      message,
      errors,
      statusCode,
    };
  }

  static created(data: any, message?: string) {
    return this.success(data, message || "Resource created successfully", 201);
  }

  static noContent(message?: string) {
    return {
      success: true,
      message: message || "No content",
      statusCode: 204,
    };
  }

  static badRequest(message: string, errors?: any) {
    return this.error(message, 400, errors);
  }

  static unauthorized(message: string = "Unauthorized") {
    return this.error(message, 401);
  }

  static forbidden(message: string = "Forbidden") {
    return this.error(message, 403);
  }

  static notFound(message: string = "Resource not found") {
    return this.error(message, 404);
  }

  static conflict(message: string, errors?: any) {
    return this.error(message, 409, errors);
  }

  static tooManyRequests(message: string = "Too many requests") {
    return this.error(message, 429);
  }

  static serverError(message: string = "Internal server error") {
    return this.error(message, 500);
  }
}

// Async error handler wrapper
export const asyncHandler = (fn: Function) => {
  return async (...args: any[]) => {
    try {
      return await fn(...args);
    } catch (error: any) {
      console.error("Async handler error:", error);
      return ApiResponse.serverError(error.message || "Something went wrong");
    }
  };
};

// Pagination helper
export const paginate = (page: number = 1, limit: number = 10) => {
  const skip = (page - 1) * limit;
  return { skip, limit };
};

// Build pagination response
export const buildPaginationResponse = (
  data: any[],
  page: number,
  limit: number,
  total: number
) => {
  return {
    data,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  };
};
