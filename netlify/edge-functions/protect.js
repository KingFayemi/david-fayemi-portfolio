/** LemFi case study basic auth when LEMFI_BASIC_PASSWORD is set in Netlify env. */
export default async (request, context) => {
  const username = Netlify.env.get("LEMFI_BASIC_USERNAME") || "lemfi";
  const password = Netlify.env.get("LEMFI_BASIC_PASSWORD") || "";

  if (!password) {
    return context.next();
  }

  const authHeader = request.headers.get("Authorization");
  const expected = "Basic " + btoa(`${username}:${password}`);

  if (authHeader !== expected) {
    return new Response("Authentication required.", {
      status: 401,
      headers: {
        "WWW-Authenticate":
          'Basic realm="LemFi Credit case study", charset="UTF-8"',
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  return context.next();
};