import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

const API_KEY = import.meta.env.VITE_API_KEY;

const DetailImagePage = () => {
	const { id } = useParams();
	const [loading, setLoading] = useState(false);
	const [image, setImage] = useState(null); // Лучше null, чтобы проще проверять

	useEffect(() => {
		const getImage = async () => {
			try {
				setLoading(true);
				const { data } = await axios(`?key=${API_KEY}&id=${id}`);
				// Проверяем, что массив hits не пустой
				if (data.hits && data.hits.length > 0) {
					setImage(data.hits[0]);
				}
			} catch (error) {
				console.error(`Error while getting image: ${error}`);
			} finally {
				setLoading(false);
			}
		};

		getImage();
	}, [id]); // Добавили id в зависимости

	return (
		<div className='container'>
			{loading ?
				<p>loading...</p>
			: image ?
				<div>
					<h1>Image Details</h1>
					<img
						src={image.largeImageURL}
						alt={image.tags}
						style={{ maxWidth: "100%" }}
					/>
					<p>Tags: {image.tags}</p>
					<p>Author: {image.user}</p>
				</div>
			:	<p>Image not found</p>}
		</div>
	);
};

export default DetailImagePage;
