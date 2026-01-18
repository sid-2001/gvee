const features = [
  { title: '120 KM Range', desc: 'Long-lasting lithium battery' },
  { title: 'Fast Charging', desc: '80% charge in 2 hours' },
  { title: 'Zero Emission', desc: 'Eco-friendly urban mobility' },
]

export default function Features() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose VoltRide?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
