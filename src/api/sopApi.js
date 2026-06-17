import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 60000 });

export const querySOPs = (query, domainFilter = null) =>
  api.post('/query', { query, domain_filter: domainFilter || null });

export const fetchSOPs = () => api.get('/sops');
export const fetchSOPContent = (sopNumber) => api.get(`/sops/${sopNumber}/content`);
export const fetchDomains = () => api.get('/domains');
export const fetchHealth = () => api.get('/health');
export const fetchEvalReport = () => api.get('/evaluate/report');
