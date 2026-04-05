import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Detail() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${id}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [id]);

  if (!data) return <p className="text-white text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex justify-center">
      <div className="max-w-xl bg-white/10 p-6 rounded-xl">

        {data.thumbnail && (
          <img src={data.thumbnail.source} className="rounded mb-4" />
        )}

        <h1 className="text-2xl font-bold mb-3">{data.title}</h1>
        <p className="text-gray-300">{data.extract}</p>

        <Link to="/" className="text-blue-400 mt-4 block">
          ← Back
        </Link>
      </div>
    </div>
  );
}

export default Detail;