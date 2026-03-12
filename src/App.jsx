import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RedditPosts from "./pages/RedditPosts";

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      // Starter data. Reddit needs us to add headers to use their api
      const response = await fetch(`https://www.reddit.com/r/popular.json`, {
        headers: {
          Accept: "application/json",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status:${response.status}`);
      }
      const result = await response.json();
      const postData = result.data.children
        .map((child) => child.data)
        .filter((post) => {
          // Prioritize posts with images
          return (
            post.post_hint === "image" || post.thumbnail?.startsWith("http")
          );
        });
      setData(postData);
      setError(null);
    } catch (err) {
      setError(`Error fetching data:${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <RedditPosts data={data} />
    </>
  );
}

export default App;
