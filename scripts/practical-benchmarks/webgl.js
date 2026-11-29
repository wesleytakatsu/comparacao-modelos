'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function renderPage() {
  const jobs = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(document.getElementById('payload').textContent), c => c.charCodeAt(0))));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: false });
  const result = gl ? run(gl, jobs) : { error: 'WebGL2 indisponível' };
  const bytes = new TextEncoder().encode(JSON.stringify(result));
  document.getElementById('results').textContent = btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));

  function run(gl, jobs) {
    const rendererInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = gl.getParameter(rendererInfo ? rendererInfo.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    const vertexSource = '#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID << 1) & 2),float(gl_VertexID & 2));gl_Position=vec4(p*2.0-1.0,0.,1.);}';
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    if (!vertex.shader) return { error: 'Falha ao compilar o vértice de referência' };
    gl.disable(gl.DITHER);
    gl.viewport(0, 0, 1, 1);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const rendered = jobs.map(job => {
      const pbr = job.taskId === 'pbr';
      const shader = pbr ?
        'vec3 c=material(u_colorSrgb,u_packed,u_n,u_v,u_l);' +
          'if(any(isnan(c))||any(isinf(c))||any(lessThan(c,vec3(0.0)))){outColor=vec4(1,0,1,0);}' +
          'else{outColor=vec4(c/(1.0+c),1.0);}' :
        'vec4 c=shade(u_uv,u_n,u_l,u_tint);' +
          'if(any(isnan(c))||any(isinf(c))||any(lessThan(c,vec4(-0.00001)))||any(greaterThan(c,vec4(1.00001)))){outColor=vec4(1,0,1,0);}' +
          'else{outColor=c;}';
      const uniforms = Object.keys(job.cases[0].uniforms);
      const declarations = uniforms.map(name => 'uniform vec' + job.cases[0].uniforms[name].length + ' u_' + name + ';');
      const fragment = compile(gl.FRAGMENT_SHADER, [
        '#version 300 es', 'precision highp float;', ...declarations,
        'out vec4 outColor;', job.shader, 'void main(){' + shader + '}'
      ].join('\n'));
      if (!fragment.shader) return { id: job.id, compiled: false, error: fragment.error };
      const program = gl.createProgram();
      gl.attachShader(program, vertex.shader);
      gl.attachShader(program, fragment.shader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const error = gl.getProgramInfoLog(program).slice(0, 300);
        gl.deleteProgram(program);
        gl.deleteShader(fragment.shader);
        return { id: job.id, compiled: false, error };
      }
      gl.useProgram(program);
      const pixels = job.cases.map(test => {
        for (const [name, value] of Object.entries(test.uniforms)) {
          const location = gl.getUniformLocation(program, 'u_' + name);
          if (value.length === 2) gl.uniform2fv(location, value);
          else gl.uniform3fv(location, value);
        }
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        const pixel = new Uint8Array(4);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        return gl.getError() === gl.NO_ERROR ? [...pixel] : null;
      });
      gl.deleteProgram(program);
      gl.deleteShader(fragment.shader);
      return { id: job.id, compiled: true, pixels };
    });
    gl.deleteVertexArray(vao);
    gl.deleteShader(vertex.shader);
    return { renderer, browser: navigator.userAgent, rendered };

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return { shader };
      const error = gl.getShaderInfoLog(shader).slice(0, 300);
      gl.deleteShader(shader);
      return { error };
    }
  }
}

function browserCandidates() {
  if (process.env.PRACTICAL_CHROME_PATH) return [process.env.PRACTICAL_CHROME_PATH];
  if (process.platform === 'win32') return [
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe')
  ];
  if (process.platform === 'darwin') return ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  return ['google-chrome', 'chromium', 'chromium-browser'];
}

function renderGraphics(jobs) {
  if (!jobs.length) return { rendered: [] };
  const root = fs.realpathSync(os.tmpdir());
  const directory = fs.mkdtempSync(path.join(root, 'comparacao-webgl-'));
  const htmlPath = path.join(directory, 'fixture.html');
  const payload = Buffer.from(JSON.stringify(jobs)).toString('base64');
  const html = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" ' +
    'content="default-src \'none\'; script-src \'unsafe-inline\'; connect-src \'none\'">' +
    '<script type="application/octet-stream" id="payload">' + payload + '</script><pre id="results"></pre>' +
    '<script>(' + renderPage.toString() + ')();</script>';
  const args = ['--headless', '--disable-extensions', '--disable-background-networking', '--no-first-run',
    '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--user-data-dir=' + path.join(directory, 'profile'), '--dump-dom', require('node:url').pathToFileURL(htmlPath).href];
  fs.writeFileSync(htmlPath, html);
  try {
    let result;
    for (const browser of browserCandidates()) {
      result = spawnSync(browser, args, { encoding: 'utf8', windowsHide: true, timeout: 45000, maxBuffer: 4 * 1024 * 1024 });
      if (result.error?.code !== 'ENOENT') break;
    }
    const encoded = /<pre id="results">([A-Za-z0-9+/=]+)<\/pre>/.exec(result?.stdout ?? '')?.[1];
    if (!encoded) throw new Error('Render local indisponível. Confira PRACTICAL_CHROME_PATH, Chromium e SwiftShader.');
    const parsed = JSON.parse(Buffer.from(encoded, 'base64').toString());
    if (parsed.error) throw new Error(parsed.error);
    return parsed;
  } finally {
    const resolved = fs.realpathSync(directory);
    if (path.dirname(resolved) === root && path.basename(resolved).startsWith('comparacao-webgl-')) {
      fs.rmSync(resolved, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 });
    }
  }
}

module.exports = { renderGraphics };
