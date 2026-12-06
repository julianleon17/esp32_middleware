const express = require( 'express' )
const logger = require( './lib/logger' )
const app = express()

// CORS Middleware
app.use( ( req, res, next ) => {
  res.header( 'Access-Control-Allow-Origin', '*' )
  res.header( 'Access-Control-Allow-Methods', 'GET, POST, OPTIONS' )
  res.header( 'Access-Control-Allow-Headers', 'Content-Type, client' )
  res.header( 'Access-Control-Allow-Private-Network', 'true' )

  if ( req.method === 'OPTIONS' ) { return res.sendStatus( 204 ) }
  next()
} )

// Parse JSON Middleware
app.use( express.json() )

// Logger Middleware
app.use( logger )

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

    const googleText = await googleResponse.text()
    res.status( 200 ).type( 'application/json' ).send( googleText )
  } catch ( error ) {
    res.status( 400 ).json( { ok: false, error: error.message } )
  }
} )

const PORT = process.env.PORT || 3000
app.listen( PORT, () => console.log( `Servidor escuchando en puerto ${PORT}` ) )


