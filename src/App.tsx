/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const DEFAULT_URL = "https://hook.us2.make.com/mm2frz5g97im75za7lpvizwjpme55q9r";
const DEFAULT_JSON = `{
  "nome_responsavel": "Braga Studio Integrado",
  "email": "bragastudiointegrado@gmail.com",
  "telefone": "(51) 98243-3961",
  "data_ultimo_acesso": "2026-03-11",
  "nome_clinica": "Braga Studio Integrado"
}`;

export default function App() {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [jsonPayload, setJsonPayload] = useState(DEFAULT_JSON);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setResponseMsg('');

    try {
      // Validate JSON first
      let parsedJson;
      try {
        parsedJson = JSON.parse(jsonPayload);
      } catch (err) {
        throw new Error("JSON inválido. Verifique a formatação antes de enviar.");
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsedJson),
      });

      if (!res.ok) {
        throw new Error(`Erro na requisição: ${res.status} ${res.statusText}`);
      }

      const text = await res.text();
      setStatus('success');
      setResponseMsg(text || 'Payload enviado com sucesso!');
    } catch (err: any) {
      setStatus('error');
      setResponseMsg(err.message || 'Ocorreu um erro desconhecido.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-indigo-600 px-6 py-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Send className="w-5 h-5" />
            Disparador de Webhook
          </h2>
          <p className="text-indigo-100 text-sm mt-1">
            Envie requisições POST com payload JSON para qualquer URL.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* URL Input */}
          <div>
            <label htmlFor="webhook-url" className="block text-sm font-medium text-gray-700 mb-1">
              URL do Webhook
            </label>
            <input
              id="webhook-url"
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors font-mono text-sm"
              placeholder="https://..."
            />
          </div>

          {/* JSON Input */}
          <div>
            <label htmlFor="json-payload" className="block text-sm font-medium text-gray-700 mb-1">
              Payload (JSON)
            </label>
            <textarea
              id="json-payload"
              required
              rows={10}
              value={jsonPayload}
              onChange={(e) => setJsonPayload(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors font-mono text-sm resize-y"
              placeholder="{ ... }"
            />
          </div>

          {/* Status Messages */}
          {status === 'success' && (
            <div className="rounded-md bg-green-50 p-4 border border-green-200">
              <div className="flex">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-green-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800">Sucesso</h3>
                  <div className="mt-2 text-sm text-green-700">
                    <p>{responseMsg}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="rounded-md bg-red-50 p-4 border border-red-200">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Erro ao enviar</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{responseMsg}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Disparar Webhook
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
