export default function Contact() {
  return (
    <section className="py-20 bg-yellow-400 text-black">
      <div className="container mx-auto px-6 max-w-xl text-center">
        <h2 className="text-4xl font-bold mb-6">
          Contact ZVEEE
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-md outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded-md outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full px-4 py-3 rounded-md outline-none"
          />
          <button
            type="submit"
            className="w-full bg-black text-yellow-400 py-3 rounded-md font-semibold hover:bg-gray-900"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
