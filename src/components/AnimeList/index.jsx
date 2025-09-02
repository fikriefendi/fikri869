import Image from "next/image"
import Link from "next/link"

const AnimeList = ({ api }) => {
    return (
        <div className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4 px-4">
            {api.data?.map((anime, index) => {
                return (
                    <Link href={`/anime/${anime.mal_id}`} className="cursor-pointer hover:text-red-700 transition-all"
                        key={index}>
                        <Image src={anime.images.webp.large_image_url} alt="..." width={350} height={350} className="w-full aspect-[3/4] object-cover" />
                        <h3 className="font-serif line-clamp-1 hover:text-red-700 transition-all text-center text-xs sm:text-sm md:text-lg  bg-gray-300 text-gray-600">{anime.title}</h3>
                    </Link>
                )
            })}

        </div>

    )
}

export default AnimeList