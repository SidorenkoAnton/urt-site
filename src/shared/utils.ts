const FOUNDATION = new Date(1999, 3, 9); // 9 апреля 1999

export const EXPIRIENCE_YEARS = Math.floor((new Date().getTime() - FOUNDATION.getTime()) / (365.25 * 24 * 60 * 60 * 1000));