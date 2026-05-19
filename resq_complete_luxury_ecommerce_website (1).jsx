export default function PaerlWebsite() {
  const products = [
    {
      name: 'Paerl Halo Ring',
      category: 'Ring',
      price: '₹5,999',
      image:
        'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1400&auto=format&fit=crop',
      description:
        'A delicate halo-inspired luxury ring featuring discreet SOS technology.',
    },
    {
      name: 'Paerl Eclipse Ring',
      category: 'Ring',
      price: '₹5,999',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1400&auto=format&fit=crop',
      description:
        'A sculptural statement ring inspired by celestial elegance.',
    },
    {
      name: 'Paerl Aura Necklace',
      category: 'Necklace',
      price: '₹4,999',
      image:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1400&auto=format&fit=crop',
      description:
        'Minimal luxury pendant necklace with hidden emergency technology.',
    },
    {
      name: 'Paerl Seraph Necklace',
      category: 'Necklace',
      price: '₹4,999',
      image:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1400&auto=format&fit=crop',
      description:
        'An angelic sculptural necklace symbolizing protection and power.',
    },
  ]

  return (
    <div className="bg-[#f8f5f0] text-[#111111] min-h-screen overflow-x-hidden font-sans">
      {/* NAVIGATION */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div className="text-3xl tracking-[0.3em] font-serif text-[#d2b48c]">
            Paerl
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-sm tracking-wide">
            <a className="hover:text-[#d2b48c] transition-all">Home</a>
            <a className="hover:text-[#d2b48c] transition-all">Shop</a>
            <a className="hover:text-[#d2b48c] transition-all">Rings</a>
            <a className="hover:text-[#d2b48c] transition-all">Necklaces</a>
            <a className="hover:text-[#d2b48c] transition-all">Gold</a>
            <a className="hover:text-[#d2b48c] transition-all">Silver</a>
            <a className="hover:text-[#d2b48c] transition-all">About</a>
            <a className="hover:text-[#d2b48c] transition-all">FAQ</a>
            <a className="hover:text-[#d2b48c] transition-all">Contact</a>
          </nav>

          <div className="flex items-center gap-5 text-lg">
            <button>♡</button>
            <button>⌕</button>
            <button>👜</button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1800&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="mb-6 inline-block px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-sm tracking-[0.2em] uppercase">
            Quiet Luxury Meets Feminine Protection
          </div>

          <h1 className="text-white font-serif text-6xl lg:text-8xl leading-none mb-8">
            Elegance
            <br />
            That Protects.
          </h1>

          <p className="text-white/90 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Luxury jewellery integrated with discreet SOS safety technology
            designed for modern women.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="px-10 py-4 rounded-full bg-[#d9c4a0] hover:bg-[#c9b28b] transition-all text-black tracking-wide">
              Shop Collection
            </button>

            <button className="px-10 py-4 rounded-full border border-white/40 text-white backdrop-blur-lg hover:bg-white/10 transition-all tracking-wide">
              Discover Technology
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
                Collections
              </p>
              <h2 className="text-5xl font-serif leading-tight">
                Crafted For
                <br />
                Confidence.
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Gold Collection',
                image:
                  'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Silver Collection',
                image:
                  'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Signature Safety Series',
                image:
                  'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((collection, index) => (
              <div
                key={index}
                className="group relative h-[600px] rounded-[40px] overflow-hidden"
              >
                <img
                  src={collection.image}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-10 left-10 text-white">
                  <h3 className="font-serif text-4xl mb-4">
                    {collection.title}
                  </h3>
                  <button className="px-6 py-3 rounded-full border border-white/30 backdrop-blur-md hover:bg-white/10 transition-all">
                    Explore Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28 bg-[#f1ebe2] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
              Invisible Protection
            </p>
            <h2 className="text-5xl font-serif mb-6">How Paerl Works</h2>
            <p className="max-w-2xl mx-auto text-[#555] leading-relaxed text-lg">
              Designed to protect discreetly while preserving the elegance of
              luxury jewellery.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Hidden Trigger',
                text: 'A discreet activation mechanism seamlessly integrated into the jewellery.',
              },
              {
                title: 'Silent Alert',
                text: 'Trusted emergency contacts are instantly notified in dangerous situations.',
              },
              {
                title: 'Live Location',
                text: 'Encrypted GPS location sharing activates silently and securely.',
              },
              {
                title: 'Elegant Confidence',
                text: 'Protection designed to empower women without compromising beauty.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)]"
              >
                <div className="w-16 h-16 rounded-full bg-[#f7efe4] flex items-center justify-center mb-8 text-2xl">
                  ✦
                </div>

                <h3 className="text-2xl font-serif mb-5">{item.title}</h3>
                <p className="text-[#666] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
                Signature Pieces
              </p>
              <h2 className="text-5xl font-serif">
                Luxury Designed
                <br />
                For Protection.
              </h2>
            </div>

            <button className="hidden lg:block px-8 py-4 rounded-full border border-[#ddd] hover:border-[#c5a87d] hover:text-[#c5a87d] transition-all">
              View All Products
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-[35px] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
              >
                <div className="relative overflow-hidden h-[420px]">
                  <img
                    src={product.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />

                  <div className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center">
                    ♡
                  </div>
                </div>

                <div className="p-8">
                  <p className="uppercase tracking-[0.2em] text-xs text-[#b79a6a] mb-3">
                    {product.category}
                  </p>

                  <h3 className="text-2xl font-serif mb-3">{product.name}</h3>

                  <p className="text-[#666] leading-relaxed mb-6 text-sm">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xl">{product.price}</span>

                    <button className="px-5 py-3 rounded-full bg-[#111] text-white hover:bg-[#c5a87d] hover:text-black transition-all text-sm">
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-28 bg-[#111111] text-white px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1400&auto=format&fit=crop"
              className="rounded-[40px] h-[800px] object-cover w-full"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#d9c4a0] mb-6">
              Our Story
            </p>

            <h2 className="text-6xl font-serif leading-tight mb-8">
              Jewellery
              <br />
              Reimagined
              <br />
              For Women.
            </h2>

            <p className="text-white/70 leading-relaxed text-lg mb-8">
              Paerl was born from a simple belief — women should never have to
              choose between elegance and safety.
            </p>

            <p className="text-white/70 leading-relaxed text-lg mb-10">
              Every Paerl piece is designed to feel timeless, luxurious, and
              empowering while quietly carrying invisible protection beneath its
              beauty.
            </p>

            <button className="px-8 py-4 rounded-full bg-[#d9c4a0] text-black hover:bg-white transition-all">
              Discover The Brand
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
            Testimonials
          </p>
          <h2 className="text-5xl font-serif">Women Around The World</h2>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          {[
            'Paerl gives me confidence without sacrificing elegance. It feels empowering knowing protection is always with me.',
            'The jewellery is stunning. Nobody even realizes it contains safety technology.',
            'This feels like the future of luxury jewellery for women.',
          ].map((review, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-[35px] shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
            >
              <div className="text-[#d9c4a0] text-3xl mb-6">★★★★★</div>
              <p className="text-lg leading-relaxed text-[#555] mb-8">
                “{review}”
              </p>
              <div className="font-serif text-xl">Verified Customer</div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL GALLERY */}
      <section className="py-28 bg-[#f3ede5] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
              Editorial Gallery
            </p>
            <h2 className="text-5xl font-serif">Inside The World Of Paerl</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
            ].map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[30px] h-[450px]"
              >
                <img
                  src={image}
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-32 px-6 lg:px-10 bg-gradient-to-b from-[#f8f5f0] to-[#efe6db]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-5">
            Exclusive Access
          </p>

          <h2 className="text-6xl font-serif mb-8">Join The Paerl Circle</h2>

          <p className="text-[#666] text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Receive private collection previews, editorial campaigns, and early
            access to future launches.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 max-w-2xl mx-auto">
            <input
              placeholder="Enter your email"
              className="flex-1 px-8 py-5 rounded-full bg-white border border-[#e5ddd2] outline-none"
            />

            <button className="px-10 py-5 rounded-full bg-[#111] text-white hover:bg-[#d9c4a0] hover:text-black transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCT PAGE MOCKUP */}
      <section className="py-28 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-6">
            <img
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop"
              className="rounded-[30px] h-[300px] object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop"
              className="rounded-[30px] h-[300px] object-cover w-full"
            />
            <div className="col-span-2 rounded-[35px] bg-[#f5efe7] h-[500px] flex items-center justify-center text-center p-10">
              <div>
                <div className="text-7xl mb-8">◌</div>
                <h3 className="text-4xl font-serif mb-4">
                  Interactive 3D Viewer
                </h3>
                <p className="text-[#666] max-w-lg mx-auto leading-relaxed">
                  React Three Fiber integration with cinematic lighting,
                  metallic reflections, zoom, and rotational product viewing.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#b79a6a] mb-4">
              Signature Ring
            </p>

            <h2 className="text-6xl font-serif mb-6">Paerl Halo Ring</h2>

            <div className="text-3xl mb-8">₹5,999</div>

            <p className="text-[#666] leading-relaxed text-lg mb-10">
              A delicately sculpted luxury ring featuring invisible SOS safety
              technology seamlessly integrated into timeless feminine design.
            </p>

            <div className="mb-10">
              <p className="mb-4 tracking-wide uppercase text-sm">
                Material
              </p>

              <div className="flex gap-4">
                <button className="px-8 py-4 rounded-full bg-[#d9c4a0] text-black">
                  Gold
                </button>

                <button className="px-8 py-4 rounded-full border border-[#ddd]">
                  Silver
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 mb-10">
              <button className="flex-1 px-8 py-5 rounded-full bg-[#111] text-white hover:bg-[#d9c4a0] hover:text-black transition-all">
                Add To Cart
              </button>

              <button className="px-8 py-5 rounded-full border border-[#ddd] hover:border-[#c5a87d] transition-all">
                Wishlist
              </button>
            </div>

            <div className="space-y-5 text-[#666] border-t border-[#eee] pt-10">
              <div>✓ Secure encrypted SOS system</div>
              <div>✓ 2-year premium warranty</div>
              <div>✓ Waterproof luxury craftsmanship</div>
              <div>✓ Hypoallergenic premium metals</div>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKOUT EXPERIENCE */}
      <section className="py-28 bg-[#111] text-white px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#d9c4a0] mb-4">
              Secure Checkout
            </p>

            <h2 className="text-5xl font-serif leading-tight mb-10">
              A Luxury
              <br />
              Shopping Experience.
            </h2>

            <div className="space-y-5 text-white/70 text-lg">
              <div>✓ Encrypted Payments</div>
              <div>✓ Worldwide Shipping</div>
              <div>✓ Premium Packaging</div>
              <div>✓ Secure SOS Registration</div>
            </div>
          </div>

          <div className="bg-white text-black rounded-[40px] p-10">
            <h3 className="text-3xl font-serif mb-8">Order Summary</h3>

            <div className="flex justify-between mb-6 pb-6 border-b border-[#eee]">
              <div>
                <div className="font-serif text-xl mb-2">Paerl Halo Ring</div>
                <div className="text-[#666]">Gold Variant</div>
              </div>

              <div className="text-xl">₹5,999</div>
            </div>

            <div className="space-y-4 mb-10 text-[#666]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹5,999</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <div className="flex justify-between text-2xl font-serif mb-10">
              <span>Total</span>
              <span>₹5,999</span>
            </div>

            <button className="w-full py-5 rounded-full bg-[#111] text-white hover:bg-[#d9c4a0] hover:text-black transition-all text-lg">
              Complete Purchase
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0a0a] text-white px-6 lg:px-10 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-16">
          <div>
            <div className="text-4xl font-serif tracking-[0.3em] text-[#d9c4a0] mb-6">
              Paerl
            </div>

            <p className="text-white/60 leading-relaxed">
              Luxury jewellery blending elegance, femininity, and modern protection.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-2xl mb-6">Shop</h4>
            <div className="space-y-4 text-white/60">
              <div>Rings</div>
              <div>Necklaces</div>
              <div>Gold Collection</div>
              <div>Silver Collection</div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-2xl mb-6">Customer Care</h4>
            <div className="space-y-4 text-white/60">
              <div>FAQ</div>
              <div>Shipping</div>
              <div>Returns</div>
              <div>Warranty</div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-2xl mb-6">Follow Paerl</h4>
            <div className="space-y-4 text-white/60">
              <div>Instagram</div>
              <div>Pinterest</div>
              <div>TikTok</div>
              <div>Email</div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-20 pt-10 text-white/40 text-sm flex flex-col lg:flex-row justify-between gap-5">
          <div>© 2026 Paerl. All Rights Reserved.</div>
          <div>Luxury Protection For Women.</div>
        </div>
      </footer>
    </div>
  )
}
