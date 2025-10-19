import { FaStar, FaEye, FaShareAlt, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { title, author, rating, total_view, thumbnail_url, details, tags,id } =
    news;

  // Format date nicely
  const publishedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-md border border-gray-200 rounded-xl hover:shadow-lg transition">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center space-x-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="text-sm font-semibold text-gray-800">
              {author.name}
            </h2>
            <p className="text-xs text-gray-500">{publishedDate}</p>
          </div>
        </div>
        <button className="flex gap-4 text-gray-500 hover:text-gray-700">
          <FaRegBookmark/>
          <FaShareAlt size={16} />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 pt-3">
        <h3 className="text-lg font-bold text-gray-900 leading-snug">
          {title}
        </h3>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-lg w-full h-48 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 py-3 text-sm text-gray-600 leading-relaxed">
        <p>{details.length > 150 ? details.slice(0, 150) + "..." : details}</p>
        {details.length > 150 && (
          <Link to={`/news-details/${id}`} className="text-primary font-semibold hover:underline ml-1">
            Read More
          </Link>
        )}
      </div>

      {/* Tags */}
      <div className="px-4 pb-2 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 text-sm">
        <div className="flex items-center text-warning">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              size={14}
              className={i < rating.number ? "text-warning" : "text-gray-300"}
            />
          ))}
          <span className="ml-2 text-gray-700">{rating.number.toFixed(1)}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <FaEye className="mr-1" />
          {total_view.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
