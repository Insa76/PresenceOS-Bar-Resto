import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type PresenceContextType = {
  venueId: string | null;
  zoneId: string | null;
  sessionId: string | null;

  setVenueId: (id: string) => void;
  setZoneId: (id: string) => void;
  setSessionId: (id: string) => void;

  clear: () => void;
};

const PresenceContext =
  createContext<PresenceContextType>({
    venueId: null,
    zoneId: null,
    sessionId: null,

    setVenueId: () => {},
    setZoneId: () => {},
    setSessionId: () => {},

    clear: () => {},
  });

export function PresenceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [venueId, setVenueState] =
    useState<string | null>(
      localStorage.getItem(
        "presence_venue"
      )
    );

  const [zoneId, setZoneState] =
    useState<string | null>(
      localStorage.getItem(
        "presence_zone"
      )
    );

  const [sessionId, setSessionState] =
    useState<string | null>(
      localStorage.getItem(
        "presence_session"
      )
    );

  function setVenueId(
    id: string
  ) {
    localStorage.setItem(
      "presence_venue",
      id
    );

    setVenueState(id);
  }

  function setZoneId(
    id: string
  ) {
    localStorage.setItem(
      "presence_zone",
      id
    );

    setZoneState(id);
  }

  function setSessionId(
    id: string
  ) {
    localStorage.setItem(
      "presence_session",
      id
    );

    setSessionState(id);
  }

  function clear() {
    localStorage.removeItem(
      "presence_venue"
    );

    localStorage.removeItem(
      "presence_zone"
    );

    localStorage.removeItem(
      "presence_session"
    );

    setVenueState(null);
    setZoneState(null);
    setSessionState(null);
  }

  return (
    <PresenceContext.Provider
      value={{
        venueId,
        zoneId,
        sessionId,

        setVenueId,
        setZoneId,
        setSessionId,

        clear,
      }}
    >
      {children}
    </PresenceContext.Provider>
  );
}

export function usePresence() {
  return useContext(
    PresenceContext
  );
}