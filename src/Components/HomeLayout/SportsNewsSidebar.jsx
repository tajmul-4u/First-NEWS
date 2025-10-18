import React, { useEffect, useState } from "react";

const SportsNewsSidebar = () => {
  const [sportsNews, setSportsNews] = useState([]);

  useEffect(() => {
    fetch("/news.json")
      .then((res) => res.json())
      .then((data) => {
        const sports = data.filter((news) => news.category_id === 5); // category_id=4 for Sports
        // Shuffle the array (randomize)
        const shuffled = sports.sort(() => 0.5 - Math.random());

        // Pick random 3 news
        const randomSports = shuffled.slice(0, 4);

        setSportsNews(randomSports);
      })
      .catch((err) => console.error("Error loading news.json:", err));
  }, []);

  return (
    <div className="mt-6 border-t pt-4">
      <h3 className="font-semibold text-gray-800 mb-3">Sports News</h3>

      {sportsNews.length === 0 ? (
        <p className="text-sm text-gray-500">Loading sports news...</p>
      ) : (
        <div className="space-y-5">
          {sportsNews.slice(0, 4).map((news) => (
            <div
              key={news.id}
              className="flex items-start space-x-3 hover:bg-gray-50 rounded-lg p-2 cursor-pointer"
            >
              <img
                src={`https://images.weserv.nl/?url=${encodeURIComponent(
                  news.thumbnail_url
                )}`}
                alt={news.title}
                className="w-20 h-16 object-cover rounded-md"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/fallback.jpg";
                }}
              />
              <div>
                <h4 className="text-sm font-medium text-gray-800 line-clamp-2">
                  {news.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {news.author.name} •{" "}
                  {new Date(news.author.published_date).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SportsNewsSidebar;
