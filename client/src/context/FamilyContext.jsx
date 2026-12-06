import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const FamilyContext = createContext();

export const FamilyProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [family, setFamily] = useState(null);
  const [members, setMembers] = useState([]);
  const [activeMember, setActiveMember] = useState(null); // null = "All Family Members"
  const [loading, setLoading] = useState(false);

  const loadFamily = async () => {
    if (!isAuthenticated) {
      setFamily(null);
      setMembers([]);
      setActiveMember(null);
      return;
    }

    try {
      setLoading(true);
      const res = await api.family.getFamily();
      if (res.success && res.family) {
        setFamily(res.family);
        const memberList = res.family.members || [];
        setMembers(memberList);

        // Keep activeMember if already selected, or default to primary member
        if (!activeMember && memberList.length > 0) {
          const primary = memberList.find((m) => m.isPrimary) || memberList[0];
          setActiveMember(primary);
        }
      }
    } catch (err) {
      console.warn('[Family] Failed to load family data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFamily();
  }, [isAuthenticated]);

  return (
    <FamilyContext.Provider
      value={{
        family,
        members,
        activeMember,
        setActiveMember,
        refreshFamily: loadFamily,
        loading,
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
};

export const useFamily = () => useContext(FamilyContext);

