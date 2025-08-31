import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GRAPHQL_URL =
  "https://api-gateway.skymavis.com/graphql/mavis-marketplace";
const rarities = ["Comfort", "Highline", "Shift", "Electric", "Autonomous"];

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
  const fetchRarity = async (rarity) => {
    const query = `
      query {
        erc721Tokens(
          from: 0
          size: 50
          auctionType: All
          tokenAddress: "0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5"
          criteria: { name: "Rarity", values: ["${rarity}"] }
        ) {
          total
        }
      }
    `;

    try {
      const response = await fetchData(query);
      const total = response?.data?.erc721Tokens?.total ?? 0;
      return { rarity, quantity: total };
    } catch (err) {
      console.error(`Error fetching rarity ${rarity}:`, err);
      return { rarity, quantity: 0 };
    }
  };

  try {
    // Fetch en paralelo todas las rarezas
    const results = await Promise.all(rarities.map(fetchRarity));

    // Convertir a objeto { Common: { quantity: x }, ... }
    const trucks = {};
    results.forEach(({ rarity, quantity }) => {
      trucks[rarity] = { quantity };
    });

    return NextResponse.json(trucks);
  } catch (err) {
    console.error("Error en /api/trucks:", err);
    return NextResponse.json(
      { error: "Internal Server Error", details: err.message },
      { status: 500 }
    );
  }
}
