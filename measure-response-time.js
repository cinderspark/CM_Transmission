#!/usr/bin/env node

const http = require('http');

const BASE_URL = 'http://localhost:3002';
const ROUTES = ['/', '/api/book'];

async function measureResponseTime(url) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    
    http.get(url, (res) => {
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      resolve({
        url,
        statusCode: res.statusCode,
        responseTime: `${responseTime}ms`,
        headers: res.headers,
      });
    }).on('error', reject);
  });
}

async function runMeasurements() {
  console.log('📊 Response Time Measurements\n');
  console.log(`Testing: ${BASE_URL}\n`);
  
  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    try {
      const result = await measureResponseTime(url);
      console.log(`✓ ${result.url}`);
      console.log(`  Status: ${result.statusCode}`);
      console.log(`  Response Time: ${result.responseTime}`);
      console.log();
    } catch (error) {
      console.error(`✗ ${url}`);
      console.error(`  Error: ${error.message}\n`);
    }
  }
}

runMeasurements();
