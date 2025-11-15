/**
 * Convert natural language prompt to project spec
 * Deterministic mock implementation
 * @param {string} prompt - User prompt
 * @returns {Promise<Object>} - Project specification
 */
export async function promptToSpec(prompt) {
  // Deterministic mock: parse some keywords
  const name = (prompt.match(/(?:app|site|project)\s+([a-z0-9-]+)/i) || ['','myapp'])[1] || 'myapp'
  
  // simple spec object
  return {
    name: name || 'generated-app',
    models: [
      { name: 'Task', fields: [{name:'id', type:'string'}, {name:'title', type:'string'}, {name:'done', type:'boolean'}] }
    ],
    pages: [
      { path: '/', title: 'Home', components: [{ type: 'TaskList' }] }
    ]
  }
}
