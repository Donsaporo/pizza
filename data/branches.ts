export interface Branch {
  id: string;
  name: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phone: string;
  hours: {
    open: string;
    close: string;
  };
  distance?: number;
}

export const branches: Branch[] = [
  {
    id: 'costa-del-este',
    name: 'Costa del Este',
    coordinates: {
      lat: 9.015785,
      lng: -79.474618,
    },
    phone: '6517-7272',
    hours: {
      open: '11:00',
      close: '23:59',
    },
  },
  {
    id: 'clayton',
    name: 'Clayton',
    coordinates: {
      lat: 9.001713,
      lng: -79.582469,
    },
    phone: '6901-2300',
    hours: {
      open: '12:00',
      close: '21:30',
    },
  },
  {
    id: 'via-israel',
    name: 'Vía Israel',
    coordinates: {
      lat: 8.981603,
      lng: -79.515315,
    },
    phone: '6871-0121',
    hours: {
      open: '11:00',
      close: '23:59',
    },
  },
];