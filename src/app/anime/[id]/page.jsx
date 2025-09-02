import { getAnimeResponse } from "@/service/api-service"
import Image from "next/image"
import VidioPlayer from "@/components/utilities/VideoPlayer"

const Page = async ({ params: { id } }) => {
    const anime = await getAnimeResponse(`anime/${id}`)
    return (
        <div className=" mx-auto pt-6 px-6 text-gray-200">

            <div className=" rounded-2xl gap-2 sm:flex-nowrap flex-wrap">
                <h1 className="text-2xl md:4xl font-bold mb-2">{anime.data.title} - {anime.data.year}</h1>
                <p className="text-gray-400  italic mb-4">{anime.data.title_english}</p>
            </div>

            {/* Detail Info */}
            <div className="grid grid-cols-2 gap-2 text-base md:text-xl  ">
                <p><span>Type:</span> {anime?.data?.type}</p>
                <p><span>Rank:</span> {anime?.data?.rank}</p>
                <p><span>Score:</span> {anime?.data?.score}</p>
                <p><span>Episodes:</span> {anime?.data?.episodes}</p>
                <p><span>Rating:</span> {anime?.data?.rating}</p>
                <p><span>Source:</span> {anime?.data?.source}</p>
            </div>

            <div className="pt-4 px-4 flex gap-6 sm:flex-nowrap flex-wrap">
                <Image
                    src={anime?.data?.images?.webp?.image_url} alt={anime?.data?.images?.jpg?.image_url} width={300} height={450}
                    className="w-full rounded-lg shadow-lg object-cover mb-4" />
                <p className="mt-4 text-justify reading-relaxed text-base md:text:lg">{anime.data.synopsis}</p>
            </div>

            <div>
                <VidioPlayer youtubeId={anime.data.trailer.youtube_id} />
            </div>
        </div>
    )
}
export default Page