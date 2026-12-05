const express = require( 'express' )
const app = express()

// CORS Middleware
app.use( ( req, res, next ) => {
  res.header( 'Access-Control-Allow-Origin', '*' )
  res.header( 'Access-Control-Allow-Methods', 'GET, POST, OPTIONS' )
  res.header( 'Access-Control-Allow-Headers', 'Content-Type, client' )

  if ( req.method === 'OPTIONS' ) {
    return res.sendStatus( 204 )
  }
  next()
} )

// Parse JSON Middleware
app.use( express.json() )

// Logger Middleware
app.use( ( req, res, next ) => {
  const fecha = new Date().toLocaleString( 'es-CO', { timeZone: 'America/Bogota' } )
  console.log( '--- REQUEST RECEIVED ---' )
  console.log( `[${fecha}] ${req.method} ${req.originalUrl}` )
  console.log( 'Headers:', req.headers )

  // Params
  if ( Object.keys( req.query ).length > 0 ) {
    console.log( 'Query Params:', JSON.stringify( req.query, null, 2 ) )
  }

  // Body
  if ( req.body && Object.keys( req.body ).length > 0 ) {
    console.log( 'Body:', req.body  )
  }
  console.log( '-------------------------------' )

  next()
} )

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzLoJGUbVSXCtlCp2SaOA3IdPfLxdDdDtKjeLnLAlozkFjyO_gWcWEZvm8dVgesBuzj/exec"

app.get( '/', ( req, res ) => {
  res.status( 200 ).json( { status: 'ok', service: 'ESP32 Middleware' } )
} )

app.post( '/', async ( req, res ) => {
  try {
    const googleResponse = await fetch( GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify( req.body ),
      redirect: 'follow',
    } )

    const googleText = await googleResponse.json()
    res.status( 200 ).type( 'application/json' ).send( googleText )
  } catch ( error ) {
    res.status( 400 ).json( { ok: false, error: error.message } )
  }
} )

const PORT = process.env.PORT || 3000
app.listen( PORT, () => console.log( `Servidor escuchando en puerto ${PORT}` ) )


