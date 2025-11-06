'use client';

import FormAddLead from '@/components/FormAddLead';
import { useAppContext } from '@/contexts/AppContext';

const AddLeadContainer = () => {
  const { addLead, formResponse } = useAppContext();

  return (
    <section className='p-6 pb-20 flex flex-col items-center justify-center'>
      <FormAddLead />
      {formResponse === true && <p>Lead added successfully!</p>}
      {formResponse === false && <p>Failed to add lead.</p>}
    </section>
  );
};

export default AddLeadContainer;
