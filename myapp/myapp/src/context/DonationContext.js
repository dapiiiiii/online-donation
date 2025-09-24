import { createContext, useState } from 'react';

export const DonationContext = createContext();

export const DonationProvider = ({ children }) => {
  const [donationData, setDonationData] = useState({
    amount: 0,
    frequency: 'one-time',
    cause: null
  });

  return (
    <DonationContext.Provider value={{ donationData, setDonationData }}>
      {children}
    </DonationContext.Provider>
  );
};