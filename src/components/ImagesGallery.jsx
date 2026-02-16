import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "./Skeleton";

const ImagesGallery = ({ images, loading }) => {
	return (
		<ul className='ImageGallery'>
			{images.map((el) =>
				loading ?
					<Skeleton />
				:	<li className='ImageGalleryItem' key={el.id}>
						<Link to={`image/${el.id}`}>
							<img
								className='ImageGalleryItem-image'
								src={el.webformatURL}
								alt={el.tags}
							/>
						</Link>
					</li>,
			)}
		</ul>
	);
};

export default ImagesGallery;
