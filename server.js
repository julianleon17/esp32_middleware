const express = require( 'express' )
const app = express()
app.use( express.json() )

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzLoJGUbVSXCtlCp2SaOA3IdPfLxdDdDtKjeLnLAlozkFjyO_gWcWEZvm8dVgesBuzj/exec"

app.get( '/', ( req, res ) => {
  res.status( 200 ).json( { status: 'ok', service: 'ESP32 Bridge' } )
} )

app.post( '/', async ( req, res ) => {
  try {
    const googleResponse = await fetch( GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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


