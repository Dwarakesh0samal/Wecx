import http from 'http'
import WebSocket from 'ws'
import setupWSConnection from 'y-websocket/bin/utils.js' // if y-websocket installed

const server = http.createServer()
const wss = new WebSocket.Server({ server })

wss.on('connection', (conn, req) => {
  setupWSConnection(conn, req)
})

server.listen(1234, ()=>console.log('Yjs websocket server listening on 1234'))
