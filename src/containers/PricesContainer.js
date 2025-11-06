'use client';

import { useAppContext } from '@/contexts/AppContext';
import { useState } from 'react';

const PricesContainer = () => {
  const { prices = [] } = useAppContext();

  

  return (
    <section className='p-6'>
      <div className='max-w-7xl mx-auto'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Pricing</h2>
        {/* Ejercicio 1: Renderizar la lista de precios*/

        }
      </div>
    </section>
  );
};

export default PricesContainer;
