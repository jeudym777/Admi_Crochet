// Cloudflare Pages Function - Proxy to Google Apps Script
// Handles CORS and forwards requests to the Google Apps Script Web App

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwhrDt6JYhh8nehqyXYctBejYy71nZJ7Ca1Nfna66i1BG0EYLeu2Yx8o9n2bdNp6zaabA/exec';

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  try {
    // Build target URL with query params from the original request
    let targetUrl = GOOGLE_SCRIPT_URL;
    const searchParams = url.searchParams.toString();
    if (searchParams) {
      targetUrl += '?' + searchParams;
    }

    // Prepare request to Google Apps Script
    const requestInit = {
      method: request.method,
      headers: {
        'Content-Type': request.headers.get('Content-Type') || 'text/plain',
      },
    };

    if (request.method === 'POST') {
      requestInit.body = await request.text();
    }

    // Make request to Google Script - follow redirects manually
    let response = await fetch(targetUrl, {
      ...requestInit,
      redirect: 'manual',
    });

    // Follow the redirect (Google Apps Script sends a 302 first)
    if (response.status >= 300 && response.status < 400) {
      const redirectUrl = response.headers.get('Location');
      if (redirectUrl) {
        response = await fetch(redirectUrl, {
          ...requestInit,
          redirect: 'follow',
        });
      }
    }

    const text = await response.text();
    const contentType = response.headers.get('Content-Type') || 'text/plain';

    return new Response(text, {
      status: response.status,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': contentType,
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    });
  }
}