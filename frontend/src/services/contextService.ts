const ZONE_KEY = "presence_zone";
const VENUE_KEY = "presence_venue";
const SESSION_KEY = "presence_session";

export const contextService = {

  getZoneId() {
    return localStorage.getItem(
      ZONE_KEY
    );
  },

  setZoneId(id: string) {
    localStorage.setItem(
      ZONE_KEY,
      id
    );
  },

  getVenueId() {
    return localStorage.getItem(
      VENUE_KEY
    );
  },

  setVenueId(id: string) {
    localStorage.setItem(
      VENUE_KEY,
      id
    );
  },

  getSessionId() {

    const zoneId =
      this.getZoneId();

    if (!zoneId) return null;

    return localStorage.getItem(
      `${SESSION_KEY}_${zoneId}`
    );

  },

  setSessionId(id: string) {

    const zoneId =
      this.getZoneId();

    if (!zoneId) return;

    localStorage.setItem(
      `${SESSION_KEY}_${zoneId}`,
      id
    );

  },

  clearSession() {

    const zoneId =
      this.getZoneId();

    if (!zoneId) return;

    localStorage.removeItem(
      `${SESSION_KEY}_${zoneId}`
    );

  },

  clear() {

    const zoneId =
      this.getZoneId();

    if (zoneId) {

      localStorage.removeItem(
        `${SESSION_KEY}_${zoneId}`
      );

    }

    localStorage.removeItem(
      ZONE_KEY
    );

    localStorage.removeItem(
      VENUE_KEY
    );

  },

};