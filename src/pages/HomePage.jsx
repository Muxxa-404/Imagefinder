import React, { useEffect, useState } from "react";
import { fetchImages } from "../api/fetchData";
import ImagesGallery from "../components/imagesGallery";
import { useOutletContext } from "react-router-dom";
import LoadMore from "../components/layout/LoadMore";
import Hero from "../components/hero";
//ComponentDIDMount
const HomePage = () => {
  const [images, setImages] = useState([]);
  const { search } = useOutletContext();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const getImages = async () => {
      try {
        setLoading(true);
        const data = await fetchImages(search, page);
        setImages((prev) => [...prev, ...data.hits]);
      } catch (error) {
        console.error(`error while getting images ${error}`);
      } finally {
        setLoading(false);
      }
    };

    getImages();
  }, [search, page]);

  const handleLoadMore = () => {
    setPage(page + 1);
  };

  return (
    <main>
      <Hero />
      <ImagesGallery images={images} Loading={loading} />

      <LoadMore handleLoadMore={handleLoadMore} />
    </main>
  );
};

export default HomePage;
