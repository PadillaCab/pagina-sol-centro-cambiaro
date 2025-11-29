import { useState, useEffect } from 'react'

export default function Hero() {
  const [exchangeRate, setExchangeRate] = useState({
    buy: "19.80",
    sell: "20.20",
    loading: true,
    lastUpdate: ""
  })

  const [currencies, setCurrencies] = useState([
    { name: "Dólar", code: "USD", buy: "18.0100", sell: "19.0500" },
    { name: "Euro", code: "EUR", buy: "21.4225", sell: "21.4408" },
    { name: "Libra", code: "GBP", buy: "24.3927", sell: "24.4323" },
    { name: "Yen", code: "JPY", buy: "0.12044", sell: "0.12063" }
  ])

  const [loadingCurrencies, setLoadingCurrencies] = useState(true)

  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/rates')
        
        if (!response.ok) {
          throw new Error('Error al obtener datos')
        }

        const rates = await response.json()
        
        setExchangeRate({
          buy: rates.buy,
          sell: rates.sell,
          loading: false,
          lastUpdate: rates.lastUpdate
        })
      } catch (error) {
        console.error('Error al cargar tipo de cambio:', error)
        setExchangeRate({
          buy: "19.80",
          sell: "20.20",
          loading: false,
          lastUpdate: "Error al cargar"
        })
      }
    }

    fetchExchangeRate()
    const interval = setInterval(fetchExchangeRate, 30000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/MXN')
        
        if (!response.ok) throw new Error('Error al obtener divisas')
        
        const data = await response.json()

        const usdRate = 1 / data.rates.USD
        const eurRate = 1 / data.rates.EUR
        const gbpRate = 1 / data.rates.GBP
        const jpyRate = 1 / data.rates.JPY

        const formatCurrency = (rate, isSell = false) => {
          const margin = isSell ? 1.015 : 0.985
          return (rate * margin).toFixed(4)
        }

        setCurrencies([
          { 
            name: "Dólar", 
            code: "USD", 
            buy: formatCurrency(usdRate), 
            sell: formatCurrency(usdRate, true) 
          },
          { 
            name: "Euro", 
            code: "EUR", 
            buy: formatCurrency(eurRate), 
            sell: formatCurrency(eurRate, true) 
          },
          { 
            name: "Libra", 
            code: "GBP", 
            buy: formatCurrency(gbpRate), 
            sell: formatCurrency(gbpRate, true) 
          },
          { 
            name: "Yen", 
            code: "JPY", 
            buy: formatCurrency(jpyRate), 
            sell: formatCurrency(jpyRate, true) 
          }
        ])
        
        setLoadingCurrencies(false)
      } catch (error) {
        console.error('Error al obtener divisas:', error)
        setLoadingCurrencies(false)
      }
    }

    fetchCurrencies()
    const interval = setInterval(fetchCurrencies, 300000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Hero background */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: "url('/images/banner.jpg')",
          backgroundPosition: "center center",
          zIndex: 1,
        }}
      >
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full" style={{ paddingTop: "140px" }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            
            {/* Texto Principal - Centrado */}
            <div className="text-center">
              <h1
                className="text-5xl md:text-6xl font-bold mb-6 text-balance hero-title"
                style={{ color: "var(--brand-gold)" }}
              >
                CAMBIA TUS DIVISAS
                <br />
                AL MEJOR TIPO DE CAMBIO
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white opacity-95">
                Dólares • Pesos • Transferencias
              </p>
              <button
                className="btn-rounded px-8 py-3 font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--white)",
                  color: "var(--brand-red)",
                  boxShadow: "0 8px 30px rgba(16,16,16,0.08)",
                }}
              >
                VER TIPO DE CAMBIO
              </button>
            </div>
            
          </div>
        </div>

        {/* Tabla de Divisas - Izquierda (Posición Absoluta) */}
        <div 
          className="hidden lg:block absolute"
          style={{
            left: '40px',
            top: '55%',
            transform: 'translateY(-50%)',
            zIndex: 20
          }}
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden" style={{ width: '340px' }}>
            <div className="px-5 py-4" style={{ backgroundColor: 'var(--brand-red)' }}>
              <h3 className="font-bold text-lg text-white">
                Divisas
              </h3>
            </div>
            
            {loadingCurrencies ? (
              <div className="text-center py-6">
                <div 
                  className="inline-block animate-spin rounded-full h-6 w-6 border-b-2" 
                  style={{ borderColor: 'var(--brand-red)' }}
                ></div>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {currencies.map((currency, index) => (
                  <div 
                    key={index}
                    className="px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="mb-2">
                      <div className="font-semibold text-base text-gray-800">
                        {currency.name} {currency.code}
                      </div>
                      <div className="text-xs text-gray-500">Compra / Venta</div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <span className="text-gray-500">Compra: </span>
                        <span className="font-bold text-gray-800">${currency.buy}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Venta: </span>
                        <span className="font-bold text-gray-800">${currency.sell}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                * Actualizado cada 5 minutos
              </p>
            </div>
          </div>
        </div>

        {/* Tabla de Tipo de Cambio USD - Derecha (Posición Absoluta) */}
        <div 
          className="hidden lg:block absolute"
          style={{
            right: '40px',
            top: '55%',
            transform: 'translateY(-50%)',
            zIndex: 20
          }}
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden" style={{ width: '340px' }}>
            <div className="px-5 py-4" style={{ backgroundColor: 'var(--brand-red)' }}>
              <h3 className="font-bold text-lg text-white">
                Tipo de Cambio Hoy
              </h3>
            </div>
            
            {exchangeRate.loading ? (
              <div className="text-center py-6">
                <div 
                  className="inline-block animate-spin rounded-full h-6 w-6 border-b-2" 
                  style={{ borderColor: 'var(--brand-red)' }}
                ></div>
              </div>
            ) : (
              <div className="px-5 py-4">
                <div className="mb-2">
                  <div className="font-semibold text-base text-gray-800">
                    Dólar USD
                  </div>
                  <div className="text-xs text-gray-500">Compra / Venta</div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800 font-bold text-sm">Compra:</span>
                    <span className="font-bold text-lg text-gray-900">${exchangeRate.buy}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800 font-bold text-sm">Venta:</span>
                    <span className="font-bold text-lg text-gray-900">${exchangeRate.sell}</span>
                  </div>
                </div>
              </div>
            )}
            
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                {exchangeRate.lastUpdate && `Actualizado: ${exchangeRate.lastUpdate}`}
              </p>
            </div>
          </div>
        </div>

        {/* Versión móvil - tablas debajo del contenido */}
        <div className="lg:hidden mt-8 px-4 space-y-4">
          {/* Tabla tipo de cambio móvil */}
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden max-w-md mx-auto">
            <div className="px-5 py-4" style={{ backgroundColor: 'var(--brand-red)' }}>
              <h3 className="font-bold text-lg text-white">
                Tipo de Cambio Hoy
              </h3>
            </div>
            
            {exchangeRate.loading ? (
              <div className="text-center py-6">
                <div 
                  className="inline-block animate-spin rounded-full h-6 w-6 border-b-2" 
                  style={{ borderColor: 'var(--brand-red)' }}
                ></div>
              </div>
            ) : (
              <div className="px-5 py-4">
                <div className="mb-2">
                  <div className="font-semibold text-base text-gray-800">
                    Dólar USD
                  </div>
                  <div className="text-xs text-gray-500">Compra / Venta</div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800 font-bold text-sm">Compra:</span>
                    <span className="font-bold text-lg text-gray-900">${exchangeRate.buy}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800 font-bold text-sm">Venta:</span>
                    <span className="font-bold text-lg text-gray-900">${exchangeRate.sell}</span>
                  </div>
                </div>
              </div>
            )}
            
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                {exchangeRate.lastUpdate && `Actualizado: ${exchangeRate.lastUpdate}`}
              </p>
            </div>
          </div>

          {/* Tabla de divisas móvil */}
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden max-w-md mx-auto">
            <div className="px-5 py-4" style={{ backgroundColor: 'var(--brand-red)' }}>
              <h3 className="font-bold text-lg text-white">
                Divisas
              </h3>
            </div>
            
            {loadingCurrencies ? (
              <div className="text-center py-6">
                <div 
                  className="inline-block animate-spin rounded-full h-6 w-6 border-b-2" 
                  style={{ borderColor: 'var(--brand-red)' }}
                ></div>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {currencies.map((currency, index) => (
                  <div 
                    key={index}
                    className="px-5 py-4"
                  >
                    <div className="mb-2">
                      <div className="font-semibold text-base text-gray-800">
                        {currency.name} {currency.code}
                      </div>
                      <div className="text-xs text-gray-500">Compra / Venta</div>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-800 font-bold text-sm">Compra:</span>
                        <span className="font-bold text-lg text-gray-900">${currency.buy}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-800 font-bold text-sm">Venta:</span>
                        <span className="font-bold text-lg text-gray-900">${currency.sell}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                * Actualizado cada 5 minutos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}