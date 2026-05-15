import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const AppContext = createContext();

const initialMedicines = [
  {
    id: '1',
    name: 'Amoxicillin',
    dosage: '500mg',
    frequency: 'Daily',
    times: ['Morning', 'Evening'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: 'Take after meals',
    status: 'Active'
  },
  {
    id: '2',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequency: 'Daily',
    times: ['Morning'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: 'Take with breakfast',
    status: 'Active'
  },
  {
    id: '3',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Daily',
    times: ['Night'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: 'For blood pressure',
    status: 'Active'
  }
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('medUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('medProfile');
    return saved ? JSON.parse(saved) : {
      age: '',
      bloodGroup: '',
      allergies: '',
      emergencyContact: ''
    };
  });

  const [medicines, setMedicines] = useState(() => {
    const saved = localStorage.getItem('medMedicines');
    return saved ? JSON.parse(saved) : initialMedicines;
  });

  const [takenDoses, setTakenDoses] = useState(() => {
    const saved = localStorage.getItem('medTakenDoses');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('medUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('medUser');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('medProfile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('medMedicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('medTakenDoses', JSON.stringify(takenDoses));
  }, [takenDoses]);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const addMedicine = (med) => {
    setMedicines([...medicines, { ...med, id: uuidv4(), status: 'Active' }]);
  };

  const updateMedicine = (id, updatedMed) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, ...updatedMed } : m));
  };

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const markDoseTaken = (medId, date, timeSlot) => {
    const key = `${medId}-${date}-${timeSlot}`;
    setTakenDoses({ ...takenDoses, [key]: true });
  };

  const isDoseTaken = (medId, date, timeSlot) => {
    const key = `${medId}-${date}-${timeSlot}`;
    return !!takenDoses[key];
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      profile, setProfile,
      medicines, addMedicine, updateMedicine, deleteMedicine,
      takenDoses, markDoseTaken, isDoseTaken
    }}>
      {children}
    </AppContext.Provider>
  );
};
