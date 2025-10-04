const axios = require('axios');
const { HoroscopeRepository } = require('./horoscope.repo');
const {
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    startOfDay,
    endOfDay,
    formatDate
} = require('./horoscope.utils');

function makeHoroscopeService(prisma) {
    const horoscopeRepo = new HoroscopeRepository(prisma);

    // Map zodiac names to numbers
    const zodiacMap = {
        aries: 1,
        taurus: 2,
        gemini: 3,
        cancer: 4,
        leo: 5,
        virgo: 6,
        libra: 7,
        scorpio: 8,
        sagittarius: 9,
        capricorn: 10,
        aquarius: 11,
        pisces: 12
    };

    async function getHoroscope(sign, type) {



        const typeEnum = {
            daily: 'daily',
            weekly: 'weekly',
            yearly: 'yearly'
        };
        const today = new Date();
        let periodStart = startOfDay(today);
        let periodEnd = endOfDay(today);

        if (type === 'weekly') {
            periodStart = startOfWeek(today);
            periodEnd = endOfWeek(today);
        } else if (type === 'yearly') {
            periodStart = startOfMonth(today);
            periodEnd = endOfMonth(today);
        }

        const Check = typeEnum[type];
        if (!Check) {
            throw new Error('Invalid horoscope type');
        }

        // Check if horoscope already exists in DB
        const existing = await horoscopeRepo.findHoroscope({
            sign,
            type: type,
            periodStart,
            periodEnd,
        });

        if (existing) {
            return existing;
        }

        // If not, fetch from API
        const externalData = await fetchHoroscopeFromAPI(sign, type, today);

        // Save to DB
        const newRecord = await horoscopeRepo.createHoroscope({
            sign: sign.toLowerCase(),
            type: type,
            date: today,
            periodStart,
            periodEnd,
            summary: externalData.summary,
            content: externalData.content,
            extras: externalData.extras || {},
        });

        return newRecord;
    }




    async function fetchHoroscopeFromAPI(sign, type, dateObj) {


        const API_KEY = process.env.VEDIC_ASTRO_API_KEY;
        const API_BASE_URL = process.env.VEDIC_ASTRO_API_URL;

        let url = '';
        let params = {
            zodiac: sign,
            api_key: API_KEY,
            lang: 'en',
            split: true,
        };

        console.log(params, 'params');



        if (type === 'daily') {
            params.type= 'big';
            url = `${API_BASE_URL}western/daily-horoscope`;
            params.date = formatDate(dateObj); // format as dd/mm/yyyy
        } else if (type === 'weekly') {
            params.week = formatDate(dateObj);
            url = `${API_BASE_URL}western/weekly-horoscope`;
        } else if (type === 'yearly') {
             params.date = formatDate(dateObj);
            url = `${API_BASE_URL}western/daily-horoscope`;
        } else {
            throw new Error('Unsupported horoscope type');
        }

        console.log(`${API_BASE_URL}western/weekly-horoscope`, 'url');

        try {
            const response = await axios.get(url, { params });
            console.log(response.data, 'response.data');
            const data = response.data;

            return {
                summary: data.summary || '',
                content: data.content || '',
                extras: data || {}
            };
        } catch (error) {
            console.error('Error fetching horoscope:', error.message);
            return {
                summary: `Could not fetch ${type} horoscope for ${sign}`,
                content: '',
                extras: {}
            };
        }
    }

    module.exports = {
        getHoroscope
    };

    return {
        getHoroscope,
        fetchHoroscopeFromAPI
    };

}

module.exports = {
    makeHoroscopeService,
};
