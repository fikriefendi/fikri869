import AnimeList from "@/components/AnimeList"
import Header from "@/components/AnimeList/Header"
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "@/service/api-service"

const Page = async () => {
  const topAnime = await getAnimeResponse("top/anime", "limit=8")
  let recommendedAnime = await getNestedAnimeResponse("recommendations/anime", "entry")
  recommendedAnime = reproduce(recommendedAnime, 4)

  return (
    <div className="text-lg md:xl font-mono text-gray-300">

      <section className="mt-4 mb-4">
        <Header title="Rekomendasi" />
        <AnimeList api={recommendedAnime} />
      </section>

      <section className="mt-6 mb-6">
        <Header title="Paling Populer" linkTitle="Lihat Semua" linkHref="/populer" />
        <AnimeList api={topAnime} />
      </section>


    </div>
  )
}

export default Page