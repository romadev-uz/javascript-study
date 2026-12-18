import { request } from './authService.js';

export const getAll = () => request('/users');
export const getCount = () => request('/users/count');
