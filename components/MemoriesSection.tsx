import Image from 'next/image'

const memories = [
  {
    image: '/memories/Day_i_said_i_love_you.jpeg',
    text: 'The day i said i love you and first flower i got for you 💖'
  },
  {
    image: '/memories/our_first_trip.jpeg',
    text: 'our first solo trip together 🌙'
  },
  {
    image: '/memories/ethnic_day.jpeg',
    text: 'one of the sweetest memory , ethnic day 🎂'
  },
  {
    image: '/memories/Dandiya_night.jpeg',
    text: 'Dandiya night adventures that made us smile 🌊'
    
  }
]


export default function MemoriesSection() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center text-purple-600">
        Our Beautiful Memories
      </h2>
      <p className="text-center text-purple-500 mt-2">
        Every moment with you is prefect 💫
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {memories.map((memory, index) => (
          <div
            key={index}
            className="rounded-3xl overflow-hidden shadow-lg bg-white hover:scale-105 transition-transform duration-300"
          >
            {/* IMAGE */}
          <div className="relative w-full h-64 bg-pink-100">
  <Image
    src={memory.image}
    alt="Our memory"
    fill
    sizes="(max-width: 768px) 100vw, 25vw"
    className="absolute inset-0 bg-gradient-to-t from-pink-200/40 to-transparent"
    priority={true}
  />
</div>


            {/* TEXT */}
            <div className="p-6 text-center">
              <p className="text-purple-600 font-medium">
                {memory.text}
              </p>
              <div className="mt-4 text-xl">💕</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
