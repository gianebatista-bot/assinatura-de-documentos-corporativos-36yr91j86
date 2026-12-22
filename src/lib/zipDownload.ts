// Download em lote: gera um ZIP com vários documentos (HTML) assinados.
// Usado no painel da coordenadora ("Baixar todos").
import JSZip from 'jszip'

type ToastFn = (opts: { title: string; description?: string }) => void

// Normaliza um nome de arquivo: remove acentos, troca espaços por "_" e
// corta caracteres problemáticos para sistemas de arquivos.
export function sanitizarNomeArquivo(nome: string): string {
  return nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\-_ ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 80)
}

export interface ArquivoZip {
  nome: string
  html: string
}

// Gera o ZIP com os arquivos informados e dispara o download no navegador.
// Em caso de falha (navegador, permissão etc.), mostra um toast de erro.
export async function baixarZip(
  arquivos: ArquivoZip[],
  nomeZip: string,
  toast: ToastFn,
): Promise<void> {
  if (arquivos.length === 0) {
    toast({
      title: 'Nada para baixar',
      description: 'Não há documentos assinados para incluir no arquivo ZIP.',
    })
    return
  }
  try {
    const zip = new JSZip()
    arquivos.forEach((a) => zip.file(a.nome, a.html))
    const blob = await zip.generateAsync({ type: 'blob' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = nomeZip
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast({
      title: 'Download iniciado',
      description: `ZIP com ${arquivos.length} documento${arquivos.length > 1 ? 's' : ''} assinado${arquivos.length > 1 ? 's' : ''} gerado.`,
    })
  } catch (err) {
    console.error(err)
    toast({
      title: 'Erro ao gerar o ZIP',
      description: 'Não foi possível gerar o arquivo. Tente novamente.',
    })
  }
}
