import Link from 'next/link';
import { ArrowRight, Sparkles, Truck, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Sparkles className="text-amber-600" size={48} />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Elegancia y Estilo
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Descubre nuestra exclusiva colección de moda donde cada pieza 
              cuenta una historia única
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/productos"
                className="bg-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center gap-2"
              >
                Explorar Colección
                <ArrowRight size={20} />
              </Link>
              <Link 
                href="/nosotros"
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold border-2 border-gray-300 hover:border-amber-600 transition-colors"
              >
                Conocer Más
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías destacadas */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Categorías Populares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <Link href="/productos?categoria=vestidos" className="group">
              <div className="bg-pink-100 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
                <div className="text-6xl mb-4">👗</div>
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-amber-600 transition-colors">
                  Vestidos
                </h3>
                <p className="text-gray-600">Elegantes y modernos</p>
              </div>
            </Link>

            <Link href="/productos?categoria=blusas" className="group">
              <div className="bg-blue-100 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
                <div className="text-6xl mb-4">👚</div>
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-amber-600 transition-colors">
                  Blusas
                </h3>
                <p className="text-gray-600">Para cada ocasión</p>
              </div>
            </Link>

            <Link href="/productos?categoria=accesorios" className="group">
              <div className="bg-purple-100 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
                <div className="text-6xl mb-4">👜</div>
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-amber-600 transition-colors">
                  Accesorios
                </h3>
                <p className="text-gray-600">El toque perfecto</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Truck className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras mayores a $999 MXN</p>
            </div>

            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Shield className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600">Tus pagos están protegidos</p>
            </div>

            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Sparkles className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Calidad Premium</h3>
              <p className="text-gray-600">Productos seleccionados cuidadosamente</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">¿Lista para renovar tu estilo?</h2>
          <p className="text-xl mb-8 text-amber-100">
            Únete a miles de clientes satisfechas que ya encontraron su look perfecto
          </p>
          <Link 
            href="/productos"
            className="inline-block bg-white text-amber-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Ver Todas las Colecciones
          </Link>
        </div>
      </section>
    </div>
  );
}