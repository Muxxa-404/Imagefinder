import axios from "./axios";

//Запрос на бекенд по API
const API_KEY = import.meta.env.VITE_API_KEY; //доступ к глобальным переменным в .env файле

export const fetchImages = async (search, page = 1) => {
  try {
    const { data } = await axios.get(
      `?key=${API_KEY}&q=${page}&per_page=12&image_type=photo`,
    );
    return data;
  } catch (error) {
    console.error(`Error while fetching data:${error}`);
  }
};
