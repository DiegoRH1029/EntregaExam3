import {useEffect, useState } from 'react';
import {Spinner } from '../../../components/atoms/Spinner';
import {getOffers } from '../services/offers.service';
import type {Offer } from '../types';

export function OffersSection() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignoreResult = false

    async function loadOffers() {
      try{
        const data = await getOffers()

        if (!ignoreResult) {
          setOffers(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadOffers()
    return () => {
      ignoreResult = true
    }
  }, [])

  return (
    <section aria-labelledby="offers-heading" className="mt-12 border-t border-stone-200 pt-10">
      <h2 id="offers-heading" className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
        Cupones disponibles
      </h2>

      {isLoading && <Spinner label="Cargando cupones…" />}

      {!isLoading && hasError &&(
        <p role="alert" className="text-red-700">
          No se pudieron cargar los cupones disponibles.
        </p>
      )}

      {!isLoading && !hasError && offers.length === 0&&(
        <p role="status" className="text-slate-600">
          No hay cupones disponibles
        </p>
      )}

      {!isLoading && !hasError && offers.length > 0 && (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <li
              key={offer.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="break-words text-lg font-semibold text-slate-900">
                  {offer.name}
                </h3>
                <span className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">
                  {offer.discountPercentage}%
                </span>
              </div>
              <div className="border-t border-stone-100 pt-3 text-sm text-slate-600">
                <span>Código: </span>
                <span className="font-mono font-semibold tracking-wider text-slate-900">
                  {offer.code}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
