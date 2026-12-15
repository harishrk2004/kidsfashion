import { createContext, useCallback, useContext, useMemo } from 'react';
import { usePersistedState } from '../hooks/usePersistedState.js';
import { useUI } from './UIContext.jsx';

const KidProfileContext = createContext(null);

const DEFAULT_PROFILE = {
  size: '',
  gender: '',
  fitNote: ''
};

/**
 * Remembers the child's preferred age size across the storefront so parents
 * don't have to re-select "7-8Y" on every card, modal, and product page.
 */
export function KidProfileProvider({ children }) {
  const [profile, setProfile] = usePersistedState('taffykids_kid_profile_v1', DEFAULT_PROFILE);
  const { showToast } = useUI();

  const setKidSize = useCallback(
    (size, note = '') => {
      setProfile((prev) => ({
        ...prev,
        size: prev.size === size && !note ? '' : size,
        fitNote: note || prev.fitNote
      }));
      if (size) {
        showToast(`Shopping fit set to ${size}`);
      }
    },
    [setProfile, showToast]
  );

  const setKidGender = useCallback(
    (gender) => {
      setProfile((prev) => ({ ...prev, gender }));
    },
    [setProfile]
  );

  const clearKidProfile = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    showToast('Cleared saved fit profile');
  }, [setProfile, showToast]);

  const value = useMemo(
    () => ({
      kidSize: profile.size,
      kidGender: profile.gender,
      kidFitNote: profile.fitNote,
      setKidSize,
      setKidGender,
      clearKidProfile
    }),
    [profile.size, profile.gender, profile.fitNote, setKidSize, setKidGender, clearKidProfile]
  );

  return <KidProfileContext.Provider value={value}>{children}</KidProfileContext.Provider>;
}

export function useKidProfile() {
  const ctx = useContext(KidProfileContext);
  if (!ctx) throw new Error('useKidProfile must be used inside KidProfileProvider');
  return ctx;
}
