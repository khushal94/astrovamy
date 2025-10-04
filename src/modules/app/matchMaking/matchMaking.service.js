const { MatchMakingRepository } = require('./matchMaking.repo');
const axios = require('axios');

function makeMatchMakingService(prisma) {
    const repo = new MatchMakingRepository(prisma);

    /**
    * Create a new makeMatchMakingService
    * @param {Object} data
    */

    async function addMatchRequest(boyChartId, girlChartId) {
        return repo.createMatchRequest({
            boyChartId,
            girlChartId
        });
    }

 async function getMatchReport(boyChartId, girlChartId) {
    const boy = await repo.findKundliById(boyChartId);
    const girl = await repo.findKundliById(girlChartId);

    if (!boy || !girl) {
        throw new Error("Invalid kundli charts");
    }

    const apiKey = process.env.VEDIC_ASTRO_API_KEY;
    if (!apiKey) {
        throw new Error("API key not configured");
    }

    // Check if a match report already exists
    let existingMatch = await repo.findMatchRequest(boyChartId, girlChartId);

    if (existingMatch) {
        // Return the existing record if found
        console.log("Existing match record found:", existingMatch);
        return {
            recordList: existingMatch.compatibilityReport,
            girlManglikRpt: null, // optionally you can fetch again if needed
            boyManglikRpt: null,  // optionally you can fetch again if needed
            matchRecord: existingMatch
        };
    }

    // If no existing record, fetch the reports
    const girlManglikRpt = await fetchManglik(boy, apiKey);
    const boyManglikRpt = await fetchManglik(girl, apiKey);

    const matchUrl = getMatchUrl(girl.match_type);
    const matchReport = await fetchMatchReport(boy, girl, matchUrl, apiKey);

    // Save the new match report in the database
    const matchRecord = await repo.createMatchRequest({
        boyChartId: boyChartId,
        girlChartId: girlChartId,
        gunScore: matchReport?.response?.score || null,
        compatibilityReport: matchReport
    });

    return {
        recordList: matchReport,
        girlManglikRpt: girlManglikRpt,
        boyManglikRpt: boyManglikRpt,
        matchRecord: matchRecord
    };
}


    async function fetchManglik(chart, apiKey) {
        const params = {
            dob: formatDate(chart.dob),
            tob: chart.tob,
            tz: chart.tzOffset,
            lat: chart.lat,
            lon: chart.long,
            api_key: apiKey,
            lang: 'en'
        };
        const url = 'https://api.vedicastroapi.com/v3-json/dosha/manglik-dosh';
        const { data } = await axios.get(url, { params });

        if (!data?.response) {
            throw new Error(data?.message || 'Error fetching manglik report');
        }
        return data.response;
    }

    function getMatchUrl(matchType) {
        if (matchType && matchType.toLowerCase() === 'north') {
            return 'https://api.vedicastroapi.com/v3-json/matching/ashtakoot';
        }
        return 'https://api.vedicastroapi.com/v3-json/matching/dashakoot';
    }

    async function fetchMatchReport(boy, girl, url, apiKey) {
        const params = {
            boy_dob: formatDate(boy.dob),
            boy_tob: boy.tob,
            boy_tz: boy.tzOffset,
            boy_lat: boy.lat,
            boy_lon: boy.long,
            girl_dob: formatDate(girl.dob),
            girl_tob: girl.tob,
            girl_tz: girl.tzOffset,
            girl_lat: girl.lat,
            girl_lon: girl.long,
            api_key: apiKey,
            lang: 'en'
        };
        const { data } = await axios.get(url, { params });
        return data;
    }

    function formatDate(date) {
        const d = new Date(date);
        const day = String(d.getUTCDate()).padStart(2, '0');
        const month = String(d.getUTCMonth() + 1).padStart(2, '0');
        const year = d.getUTCFullYear();
        return `${day}/${month}/${year}`;
    }

    async function createMatchRequest(data) {
        return repo.createMatchRequest(data);
    }

    return {
        addMatchRequest,
        getMatchReport,
        createMatchRequest
    };
}


module.exports = { makeMatchMakingService };
