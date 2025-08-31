"use client";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

const raritiesTrucks = [
  "Comfort",
  "Highline",
  "Shift",
  "Electric",
  "Autonomous",
];
const raritiesTrailers = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];

export default function Page() {
  const [trucks, setTrucks] = useState({});
  const [trailers, setTrailers] = useState({});
  const [boxes, setBoxes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [trucksRes, trailersRes, boxesRes] = await Promise.all([
          fetch("/api/trucks"),
          fetch("/api/trailers"),
          fetch("/api/boxes"),
        ]);

        const trucksData = await trucksRes.json();
        const trailersData = await trailersRes.json();
        const boxesData = await boxesRes.json();

        setTrucks(trucksData);
        setTrailers(trailersData);
        setBoxes(boxesData);
      } catch (err) {
        console.error("Error fetching vehicles:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const totalTrucksMinted = raritiesTrucks.reduce((sum, rarity) => {
    return sum + (trucks[rarity]?.quantity ?? 0);
  }, 0);

  const totalTrailersMinted = raritiesTrailers.reduce((sum, rarity) => {
    return sum + (trailers[rarity]?.quantity ?? 0);
  }, 0);

  const totalItemsMinted = totalTrucksMinted + totalTrailersMinted;
  const totalBoxesAvailable = boxes?.availables ?? 0;

  if (loading) return <p className="p-4">Loading page...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-6 text-white">
          Mavis Road: State of Mints
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Total Items</h3>
              <button
                onClick={() =>
                  window.open(
                    "https://marketplace.roninchain.com/collections/0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5",
                    "_blank"
                  )
                }
                className="text-blue-200 hover:text-white transition-colors p-1 hover:bg-blue-800 rounded cursor-pointer"
                title="View in Market"
              >
                <ExternalLink size={16} />
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{totalItemsMinted}</span>
              <span className="text-blue-200">/ 2600</span>
            </div>
            <div className="mt-2 bg-blue-800 rounded-full h-2">
              <div
                className="bg-blue-300 rounded-full h-2 transition-all duration-300"
                style={{ width: `${(totalItemsMinted / 2600) * 100}%` }}
              />
            </div>
            <p className="text-sm text-blue-200 mt-1">
              {((totalItemsMinted / 2600) * 100).toFixed(1)}% Complete
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Total Trucks</h3>
              <button
                onClick={() =>
                  window.open(
                    "https://marketplace.roninchain.com/collections/0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5?Category=Truck",
                    "_blank"
                  )
                }
                className="text-green-200 hover:text-white transition-colors p-1 hover:bg-green-800 rounded cursor-pointer"
                title="View Truck Market"
              >
                <ExternalLink size={16} />
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{totalTrucksMinted}</span>
              <span className="text-green-200">/ 1300</span>
            </div>
            <div className="mt-2 bg-green-800 rounded-full h-2">
              <div
                className="bg-green-300 rounded-full h-2 transition-all duration-300"
                style={{ width: `${(totalTrucksMinted / 1300) * 100}%` }}
              />
            </div>
            <p className="text-sm text-green-200 mt-1">
              {((totalTrucksMinted / 1300) * 100).toFixed(1)}% Complete
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Total Trailers</h3>
              <button
                onClick={() =>
                  window.open(
                    "https://marketplace.roninchain.com/collections/0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5?Category=Trailer",
                    "_blank"
                  )
                }
                className="text-purple-200 hover:text-white transition-colors p-1 hover:bg-purple-800 rounded cursor-pointer"
                title="View Trailer Market"
              >
                <ExternalLink size={16} />
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{totalTrailersMinted}</span>
              <span className="text-purple-200">/ 1300</span>
            </div>
            <div className="mt-2 bg-purple-800 rounded-full h-2">
              <div
                className="bg-purple-300 rounded-full h-2 transition-all duration-300"
                style={{ width: `${(totalTrailersMinted / 1300) * 100}%` }}
              />
            </div>
            <p className="text-sm text-purple-200 mt-1">
              {((totalTrailersMinted / 1300) * 100).toFixed(1)}% Complete
            </p>
          </div>

          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl p-6 shadow-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Boxes Available</h3>
              <button
                onClick={() =>
                  window.open(
                    "https://marketplace.roninchain.com/collections/0x9f8fcd5ff52a3a41a1d18a2318f0a021b1de7cd5?Category=Mystery%20Box",
                    "_blank"
                  )
                }
                className="text-orange-200 hover:text-white transition-colors p-1 hover:bg-orange-800 rounded cursor-pointer"
                title="View Box Market"
              >
                <ExternalLink size={16} />
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{totalBoxesAvailable}</span>
              <span className="text-orange-200">/ 1300</span>
            </div>
            <div className="mt-2 bg-orange-800 rounded-full h-2">
              <div
                className="bg-orange-300 rounded-full h-2 transition-all duration-300"
                style={{ width: `${(totalBoxesAvailable / 1300) * 100}%` }}
              />
            </div>
            <p className="text-sm text-orange-200 mt-1">
              {((totalBoxesAvailable / 1300) * 100).toFixed(1)}% Available
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-white">Trucks by Rarity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {raritiesTrucks.map((rarity, index) => {
            const percentages = [0.35, 0.3, 0.2, 0.1, 0.05];
            const totalMax = Math.floor(1300 * percentages[index]);
            const minted = trucks[rarity]?.quantity ?? 0;

            return (
              <div
                key={rarity}
                className="border border-gray-700 rounded-xl p-4 shadow-lg text-center bg-gray-800 text-white hover:shadow-xl hover:bg-gray-750 transition-all"
              >
                <h3 className="font-bold text-lg text-green-400">{rarity}</h3>
                <p className="text-xl font-semibold text-white">
                  {minted}/{totalMax}
                </p>
                <div className="mt-2 bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-500 rounded-full h-2 transition-all duration-300"
                    style={{
                      width: `${totalMax > 0 ? (minted / totalMax) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {totalMax > 0 ? ((minted / totalMax) * 100).toFixed(1) : 0}%
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-white">
          Trailers by Rarity
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {raritiesTrailers.map((rarity, index) => {
            const percentages = [0.35, 0.3, 0.2, 0.1, 0.05];
            const totalMax = Math.floor(1300 * percentages[index]);
            const minted = trailers[rarity]?.quantity ?? 0;

            return (
              <div
                key={rarity}
                className="border border-gray-700 rounded-xl p-4 shadow-lg text-center bg-gray-800 text-white hover:shadow-xl hover:bg-gray-750 transition-all"
              >
                <h3 className="font-bold text-lg text-purple-400">{rarity}</h3>
                <p className="text-xl font-semibold text-white">
                  {minted}/{totalMax}
                </p>
                <div className="mt-2 bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-purple-500 rounded-full h-2 transition-all duration-300"
                    style={{
                      width: `${totalMax > 0 ? (minted / totalMax) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {totalMax > 0 ? ((minted / totalMax) * 100).toFixed(1) : 0}%
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
