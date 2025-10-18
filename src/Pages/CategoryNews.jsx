import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../Components/NewsCard/NewsCard";

const CategoryNews = () => {
  const { id } = useParams(); //id string value
  const newsData = useLoaderData();
  // state declare
  const [categoryNews, setCategoryNews] = useState([]);

  // console.log(id,newsData)
  // console.log(id);
  useEffect(() => {
    if (id == "0") {
      setCategoryNews(newsData);
      return;
    } else if (id == "1") {
      const filterNews = newsData.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategoryNews(filterNews);
    } else {
      const filterNews = newsData.filter((news) => news.category_id == id);
      setCategoryNews(filterNews);
    }
  }, [id, newsData]);
  return (
    <div>
      <h1 className="font-bold">
        Total <span className="text-secondary">{categoryNews.length}</span> News
        Found
      </h1>
      <div className="grid grid-cols-1 gap-5">{
        categoryNews.map(news=><NewsCard key={news.id} news={news}></NewsCard>)
        }</div>
    </div>
  );
};

export default CategoryNews;
