import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
	const [search, setSearch] = useState("car");
	return (
		<>
			<Header setSearch={setSearch} />
			<Outlet context={{ search }} />
			<Footer />
		</>
	);
};

export default Layout;
