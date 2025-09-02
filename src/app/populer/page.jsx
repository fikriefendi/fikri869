"use client"

import React, { useEffect, useState } from "react";
import HeaderMenu from "@/components/utilities/HeaderMenu";
import Pagination from "@/components/utilities/Pagination";
import AnimeList from "@/components/AnimeList";
import { getAnimeResponse } from "@/service/api-service";

const page = () => {
  const [page, setPage] = useState(2)
  const [topAnime, setTopAnime] =useState([])

  const fetchData = async() => {
    const populerAnime = await getAnimeResponse("top/anime",`page=${page}`)
    setTopAnime(populerAnime)
  }

    useEffect(() => {
        fetchData()
    }, [page])

   return(
        <div className="mt-4">
        <HeaderMenu title={`Anime Terpopuler #${page}`}/>
        <AnimeList api={topAnime}/>
        <Pagination page={page} lastPage={topAnime.pagination?.last_visible_page} setPage={setPage}/>
        </div>
    )
}

export default page