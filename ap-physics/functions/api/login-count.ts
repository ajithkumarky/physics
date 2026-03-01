interface Env {
  LOGIN_COUNTER: KVNamespace;
}

const TOTAL_KEY = "total_logins";

function jsonResponse(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function errorResponse(message: string, status: number): Response {
  return jsonResponse({ error: message }, status);
}

/**
 * POST /api/login-count
 * Body: { "email": "user@example.com" }
 * Increments the login count for the given email and the global total.
 * Returns: { email, count, totalLogins }
 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const body = await request.json<{ email?: string }>();

    if (!body || !body.email) {
      return errorResponse("Missing required field: email", 400);
    }

    const email = body.email.trim().toLowerCase();

    if (!email) {
      return errorResponse("Email must not be empty", 400);
    }

    const kv = env.LOGIN_COUNTER;
    const userKey = `login:${email}`;

    // Read current values
    const [currentCountStr, currentTotalStr] = await Promise.all([
      kv.get(userKey),
      kv.get(TOTAL_KEY),
    ]);

    const newCount = (parseInt(currentCountStr || "0", 10) || 0) + 1;
    const newTotal = (parseInt(currentTotalStr || "0", 10) || 0) + 1;

    // Write updated values
    await Promise.all([
      kv.put(userKey, newCount.toString()),
      kv.put(TOTAL_KEY, newTotal.toString()),
    ]);

    return jsonResponse({
      email,
      count: newCount,
      totalLogins: newTotal,
    });
  } catch (err) {
    if (err instanceof SyntaxError) {
      return errorResponse("Invalid JSON in request body", 400);
    }
    console.error("POST /api/login-count error:", err);
    return errorResponse("Internal server error", 500);
  }
};

/**
 * GET /api/login-count?email=user@example.com
 * Returns: { email, count, totalLogins }
 */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const url = new URL(request.url);
    const emailParam = url.searchParams.get("email");

    if (!emailParam) {
      return errorResponse("Missing required query parameter: email", 400);
    }

    const email = emailParam.trim().toLowerCase();

    if (!email) {
      return errorResponse("Email must not be empty", 400);
    }

    const kv = env.LOGIN_COUNTER;
    const userKey = `login:${email}`;

    const [countStr, totalStr] = await Promise.all([
      kv.get(userKey),
      kv.get(TOTAL_KEY),
    ]);

    const count = parseInt(countStr || "0", 10) || 0;
    const totalLogins = parseInt(totalStr || "0", 10) || 0;

    return jsonResponse({
      email,
      count,
      totalLogins,
    });
  } catch (err) {
    console.error("GET /api/login-count error:", err);
    return errorResponse("Internal server error", 500);
  }
};
