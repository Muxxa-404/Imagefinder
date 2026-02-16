import React from "react";
import SimpleSlider from "./SimpleSlider";
import { useState } from "react";
import { useEffect } from "react";
import { fetchImages } from "../api/fetchData";

const Hero = () => {
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("nature");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const getImages = async () => {
      try {
        setLoading(true);

        const data = await fetchImages(search, page);
        console.log(data);

        setImages(data.hits.slice(0, 3));
      } catch (error) {
        console.error(`error while getting images ${error}`);
      } finally {
        setLoading(false);
      }
    };
    getImages();
  }, [search, page]);
  return (
    <section className="hero">
      <SimpleSlider images={images} />
    </section>
  );
};

export default Hero;
