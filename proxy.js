export default async function handler(request, response) {
  try {
    // Get the 'url' from the query string
    const targetUrl = request.query.url;
    if (!targetUrl) {
      return response.status(400).send('URL parameter is missing');
    }

    // Fetch the data from the target URL
    const res = await fetch(targetUrl);
    const data = await res.text();

    // Set CORS headers to allow any origin
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Content-Type', res.headers.get('Content-Type'));
    
    // Send the fetched data back
    response.status(200).send(data);
    
  } catch (error) {
    response.status(500).send(`An error occurred: ${error.message}`);
  }
}
