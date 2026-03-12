import React, { Children } from "react";
import Card from "../components/Card";

function RedditPosts(props) {
  const { data } = props;

  if (!data || data.length === 0) {
    return <p>Loading posts...</p>;
  }

  return (
    <>
      <div>RedditPosts</div>
      <div className="grid-container">
        {data?.map((card) => (
          <Card key={card.id} cardData={card} />
        ))}
      </div>
    </>
  );
}

export default RedditPosts;
