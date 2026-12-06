const fs = require( 'fs' )
const path = require( 'path' )

const logsDir = path.join( __dirname, '../logs' )
if ( !fs.existsSync( logsDir ) ) {
  fs.mkdirSync( logsDir, { recursive: true } )
}

const logFilePath = path.join( logsDir, 'history.log' )

const loggerMiddleware = ( req, res, next ) => {
  const fecha = new Date().toLocaleString( 'es-CO', { timeZone: 'America/Bogota' } )
  
  // Build log
  let logContent = '--- REQUEST RECEIVED ---\n'
  logContent += `[${fecha}] ${req.method} ${req.originalUrl}\n`
  logContent += `Host: ${req.headers.host}\n`
  logContent += `User Agent: ${req.headers[ 'user-agent' ]}\n`

  // Params
  if ( Object.keys( req.query ).length > 0 ) {
    logContent += `Query Params:\n${JSON.stringify( req.query, null, 2 )}\n`
  }

  // Body
  if ( req.body && Object.keys( req.body ).length > 0 ) {
    logContent += `Body:\n${JSON.stringify( req.body, null, 2 )}\n`
  }
  logContent += '-------------------------------\n'

  // Print log on console
  console.log( logContent.trim() )

  // Save log
  fs.appendFile( logFilePath, logContent + '\n', ( err ) => {
    if ( err ) {
      console.error( 'Error al escribir en el archivo de log:', err )
    }
  } )

  next()
}

module.exports = loggerMiddleware


