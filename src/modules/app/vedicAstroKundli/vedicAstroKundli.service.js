const httpClient = require("../../../config/vedicAstroHttp.js");
const fs = require("fs");
const path = require("path");

const VEDIC_ASTRO_API_KEY = process.env.VEDIC_ASTRO_API_KEY;

async function getPanchangService(panchangDate, lat, long, tz) {
    try {
        let formattedDate = panchangDate;
        if (formattedDate.includes('-')) {
            formattedDate = formattedDate.replace(/-/g, '/');
        }
        console.log(`Fetching Panchang for Date: ${formattedDate}, Latitude: ${lat}, Longitude: ${long}, Timezone: ${tz}`);
        const url = `/panchang/panchang?api_key=${VEDIC_ASTRO_API_KEY}&date=${formattedDate}&tz=${tz}&lat=${lat}&lon=${long}&time=05%3A20&lang=en`;
        const response = await httpClient.get(url);
        return response.data;
    } catch (error) {
        throw error;
    }
}

async function getKundliViaVedicService({ lang, name, lat, lon, dob, tob, timezone, pob, pdfType = 'small', match_type = 'north' }) {
    try { 
        const formattedBirthDate = new Date(dob).toLocaleDateString('en-GB').replace(/\//g, '/');
        const params = new URLSearchParams({
            name,
            dob: formattedBirthDate,
            tob,
            lat,
            lon,
            tz: timezone,
            pob,
            api_key: VEDIC_ASTRO_API_KEY,
            lang,
            style: match_type,
            color: '140',
            pdf_type: pdfType,
        });
        const url = `/pdf/horoscope?${params.toString()}`;
        const response = await httpClient.get(url);
        if (response.status === 200 && response.data.response) {
            const timestamp = Date.now();
            const fileName = `${name}_kundali_${timestamp}.pdf`;
            const savePath = path.join(process.cwd(), "public", "kundli", fileName);

            // Download PDF
            const pdfResponse = await httpClient.get(response.data.response, { responseType: "arraybuffer" });
            fs.writeFileSync(savePath, pdfResponse.data);

            return `kundli/${fileName}`;
        } else {
            return false;
        }
    } catch (error) {
        throw error;
    }
}


async function getBasicKundaliService(kundali, language) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
    };
    console.log(params.dob, 'dob-------------');
    const planetRes = await httpClient.get("/horoscope/planet-details", { params });
    return planetRes.data;
}

async function getChartKundaliService(kundali, reqParams) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        lang: reqParams.language,
        div: reqParams.div,
        style: reqParams.style,
         api_key: VEDIC_ASTRO_API_KEY,
         font_size: 24,
        font_style: "roboto",
        color: "#F0D08D",
        stroke: 3,
        colorful_planets: 1,
    };
    const chartRes = await httpClient.get("/horoscope/chart-image", { params });
    return chartRes.data;
}

async function getAstakvargaKundaliService(kundali, language) {
    const baseParams = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
    };
    const ashtakvargaRes = await httpClient.get("/horoscope/ashtakvarga", { params: baseParams });
    const binnashtakvargaRes = await httpClient.get("/horoscope/binnashtakvarga", { params: { ...baseParams, planet: "Sun" } });
    return {
        ashtakvarga: ashtakvargaRes.data,
        binnashtakvarga: binnashtakvargaRes.data,
    };
}

async function getAscendantKundaliService(kundali, language) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
    };
    const ascendantRes = await httpClient.get("/horoscope/ascendant-report", { params });
    return ascendantRes.data;
}

async function getPlanetKundaliService(kundali, language, planet) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
        planet,
    };
    const planetRes = await httpClient.get("/horoscope/planet-report", { params });
    return planetRes.data;
}

async function getDashaKundaliService(kundali, language) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
    };
    const mahaDasha = await httpClient.get("/dashas/maha-dasha", { params });
    const mahaDashaPrediction = await httpClient.get("/dashas/maha-dasha-predictions", { params });
    const antarDasha = await httpClient.get("/dashas/antar-dasha", { params });
    const paryantarDasha = await httpClient.get("/dashas/paryantar-dasha", { params });
    const yoginiDashaMain = await httpClient.get("/dashas/yogini-dasha-main", { params });
    const yoginiDashaSub = await httpClient.get("/dashas/yogini-dasha-sub", { params });
    return {
        mahaDasha: mahaDasha.data,
        mahaDashaPrediction: mahaDashaPrediction.data,
        antarDasha: antarDasha.data,
        paryantarDasha: paryantarDasha.data,
        yoginiDashaMain: yoginiDashaMain.data,
        yoginiDashaSub: yoginiDashaSub.data,
    };
}

async function getDoshaKundaliService(kundali, language) {
    const params = {
        dob: new Date(kundali.dob).toLocaleDateString('en-GB').replace(/\//g, '/'),
        tob: kundali.tob,
        tz: kundali.tzOffset,
        lat: kundali.lat,
        lon: kundali.long,
        api_key: VEDIC_ASTRO_API_KEY,
        lang: language,
    };
    const mangalDosh = await httpClient.get("/dosha/mangal-dosh", { params });
    const kaalsarpDosh = await httpClient.get("/dosha/kaalsarp-dosh", { params });
    const manglikDosh = await httpClient.get("/dosha/manglik-dosh", { params });
    const pitraDosh = await httpClient.get("/dosha/pitra-dosh", { params });
    const papasamayaDosh = await httpClient.get("/dosha/papasamaya", { params });
    return {
        mangalDosh: mangalDosh.data,
        kaalsarpDosh: kaalsarpDosh.data,
        manglikDosh: manglikDosh.data,
        pitraDosh: pitraDosh.data,
        papasamayaDosh: papasamayaDosh.data,
    };
}

module.exports = {
    getPanchangService,
    getKundliViaVedicService,
    getChartKundaliService,
    getAstakvargaKundaliService,
    getAscendantKundaliService,
    getPlanetKundaliService,
    getDashaKundaliService,
    getDoshaKundaliService,
    getBasicKundaliService
};