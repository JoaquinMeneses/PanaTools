import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GRAPHQL_URL =
  "https://api-gateway.skymavis.com/graphql/mavis-marketplace";

const fetchData = async (query) => {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.API_KEY_SKY_MAVIS,
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch data from ${GRAPHQL_URL}`);
  }

  return response.json();
};

export async function GET() {
  const query = `
    query {
      erc721Tokens(
        from: 1
        size: 50
        auctionType: All
        tokenAddress: "0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5"
        criteria: { name: "Category", values: "Mystery Box" }
      ) {
        total
      }
    }
  `;

  try {
    const response = await fetchData(query);
    const availables = response?.data?.erc721Tokens?.total ?? 0;
    return NextResponse.json({ availables });
  } catch (err) {
    console.error("Error en /api/boxes:", err);
    return NextResponse.json(
      { error: "Internal Server Error", details: err.message },
      { status: 500 }
    );
  }
}
