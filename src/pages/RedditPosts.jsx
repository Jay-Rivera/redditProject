import React, { Children } from "react";
import Card from "../components/Card";

function RedditPosts(props) {
  const { data } = props;
  console.log(data);

  return (
    <>
      <div>RedditPosts</div>
      <div className="grid">
        {/* NEED TO FIX THIS. THIS IS CAUSING AN ERROR THAT AND THE DATA IS NOT LOADING. */}

        {/* {data.map((card) => (
          <Card key={card.id} cardData={card} />
        ))} */}
      </div>
    </>
  );
}

export default RedditPosts;
