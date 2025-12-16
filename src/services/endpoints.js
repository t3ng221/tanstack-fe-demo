/**
 * API Endpoints Configuration
 */

export const rootUrl = 'http://localhost:7001';

export const apiVersion = {
  v1: 'v1',
};

export const baseApiUrl = `${rootUrl}/${apiVersion.v1}`;

// API Endpoints
export const posts = '/posts';
export const comments = '/comments';
export const users = '/users';