
export default async (request, context) => {
  // Accept POST requests only
  if (request.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405 }
    );
  }

  // Verify Webvoro origin
  const origin = request.headers.get("origin");

  if (origin !== "https://webvoro.netlify.app") {
    return Response.json(
      { error: "Invalid origin" },
      { status: 403 }
    );
  }

  // Read private secret from Netlify
  const secret = process.env.INGEST_SECRET;

  if (!secret) {
    return Response.json(
      { error: "Server configuration missing" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://ip-management-system.onrender.com/api/visit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${secret}`,
          "X-Visitor-IP": context.ip,
          "User-Agent": request.headers.get("user-agent") || ""
        },
        body: JSON.stringify({
          website_id: 2
        })
      }
    );

    const result = await response.json();

    return Response.json(result, {
      status: response.status
    });

  } catch (error) {
    return Response.json(
      { error: "Unable to contact analytics server" },
      { status: 502 }
    );
  }
};
