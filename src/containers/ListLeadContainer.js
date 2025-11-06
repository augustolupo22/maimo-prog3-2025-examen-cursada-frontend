'use client';

import Image from 'next/image';
import { useAppContext } from '@/contexts/AppContext';

const ListLeadContainer = () => {
  const { leads = [] } = useAppContext();

  return (
    <section className='p-6 flex items-center justify-center'>
      <div className='max-w-7xl w-full'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Lead List</h2>
        <ul className='space-y-4'>
          
        </ul>
      </div>
    </section>
  );
};

export default ListLeadContainer;
