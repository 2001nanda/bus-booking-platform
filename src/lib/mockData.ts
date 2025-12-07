export const CITIES = [
    'Mumbai',
    'Pune',
    'Bangalore',
    'Chennai',
    'Delhi',
    'Hyderabad',
    'Ahmedabad',
    'Goa',
    'Indore',
    'Jaipur'
];

export const OFFERS = [
    {
        id: 1,
        code: 'FIRSTBUS',
        description: 'Save up to Rs 250 on bus tickets',
        validTill: '31 Dec',
        image: 'offer1.png',
        bg: '#ffc107'
    },
    {
        id: 2,
        code: 'SUPERHIT',
        description: 'Save up to Rs 300 on AP, TS routes',
        validTill: '31 Dec',
        image: 'offer2.png',
        bg: '#f8d7da'
    },
    {
        id: 3,
        code: 'BUS200',
        description: 'Flat Rs 200 off on round trips',
        validTill: '31 Dec',
        image: 'offer3.png',
        bg: '#d1ecf1'
    }
];

export const POPULAR_ROUTES = [
    { from: 'Mumbai', to: 'Pune', fare: 300 },
    { from: 'Bangalore', to: 'Chennai', fare: 450 },
    { from: 'Delhi', to: 'Jaipur', fare: 400 },
    { from: 'Hyderabad', to: 'Bangalore', fare: 600 },
    { from: 'Pune', to: 'Goa', fare: 800 },
];

export const BUSES = [
    {
        id: 1,
        operator: 'IntrCity SmartBus',
        type: 'A/C Sleeper (2+1)',
        rating: 4.8,
        ratingCount: 1250,
        departureTime: '22:00',
        arrivalTime: '06:00',
        duration: '8h 00m',
        seatsAvailable: 24,
        price: 850,
        amenities: ['Wifi', 'Water Bottle', 'Charging Point', 'Blanket']
    },
    {
        id: 2,
        operator: 'Zingbus',
        type: 'Bharat Benz A/C Seater/Sleeper',
        rating: 4.5,
        ratingCount: 850,
        departureTime: '23:30',
        arrivalTime: '07:15',
        duration: '7h 45m',
        seatsAvailable: 15,
        price: 799,
        amenities: ['Water Bottle', 'Live Tracking', 'Deep Cleaned']
    },
    {
        id: 3,
        operator: 'Orange Travels',
        type: 'Volvo Multi-Axle A/C Sleeper',
        rating: 3.9,
        ratingCount: 3400,
        departureTime: '21:00',
        arrivalTime: '05:30',
        duration: '8h 30m',
        seatsAvailable: 32,
        price: 1100,
        amenities: ['Wifi', 'Movie', 'Reading Light']
    },
    {
        id: 4,
        operator: 'VRL Travels',
        type: 'Non A/C Seater/Sleeper',
        rating: 4.1,
        ratingCount: 5000,
        departureTime: '20:15',
        arrivalTime: '04:45',
        duration: '8h 30m',
        seatsAvailable: 40,
        price: 550,
        amenities: ['Emergency Contact Number']
    },
    {
        id: 5,
        operator: 'Purple Metrolink',
        type: 'A/C Seater (2+2)',
        rating: 4.3,
        ratingCount: 600,
        departureTime: '06:00',
        arrivalTime: '11:00',
        duration: '5h 00m',
        seatsAvailable: 12,
        price: 450,
        amenities: ['Water Bottle', 'Charging Point']
    }
];
