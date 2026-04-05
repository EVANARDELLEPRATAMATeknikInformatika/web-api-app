import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const presidentNames = [
  "Soekarno",
  "Suharto",
  "B._J._Habibie",
  "Abdurrahman_Wahid",
  "Megawati_Sukarnoputri",
  "Susilo_Bambang_Yudhoyono",
  "Joko_Widodo",
];

function Home() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    Promise.all(
      presidentNames.map((name) =>
        fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${name}`)
          .then((res) => res.json())
      )
    ).then((results) => setData(results));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">

      {/* NAVBAR */}
      <nav className="bg-black/40 backdrop-blur-lg p-4 mb-8 rounded-xl flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          🇮🇩 IndoPres App
        </h1>
        <p className="text-gray-400 text-sm hidden md:block">
          Explore Indonesian Presidents
        </p>
      </nav>

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Indonesian Presidents
        </h1>
        <p className="text-gray-400 mt-2">
          Learn about Indonesia's leaders with modern UI 🚀
        </p>
      </div>

      {/* SEARCH */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search president..."
          className="w-full md:w-1/2 p-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {data
          .filter((item) =>
            item.title?.toLowerCase().includes(search.toLowerCase())
          )
          .map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-5 rounded-2xl shadow-lg border border-white/10 hover:scale-105 hover:shadow-blue-500/20 transition duration-300"
            >
              {/* IMAGE */}
              {item.thumbnail && (
                <img
                  src={item.thumbnail.source}
                  alt={item.title}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              )}

              {/* TITLE */}
              <h2 className="font-bold text-lg">{item.title}</h2>

              {/* BUTTON */}
              <Link
                to={`/detail/${item.title}`}
                className="text-blue-400 mt-3 inline-block hover:text-blue-300"
              >
                View Detail →
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Home;