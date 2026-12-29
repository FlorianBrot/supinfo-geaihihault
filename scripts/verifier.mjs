// Liste les informations qu'il reste à remplir
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const motif = /\[(À COMPLÉTER|Prénom|Nom|Ville|ton-|Compétence|Nom du projet|Le problème|Ce que tu|Technologies|projet-)|ton-domaine|ton-projet|>Ta photo<|>Capture du projet/
let total = 0
const explorer = (chemin) => {
  if (statSync(chemin).isDirectory()) return readdirSync(chemin).forEach(f => explorer(join(chemin, f)))
  if (chemin.endsWith('.png')) return
  readFileSync(chemin, 'utf8').split('\n').forEach((ligne, i) => {
    if (motif.test(ligne)) { total++; console.log(`${chemin}:${i + 1}  ${ligne.trim().slice(0, 90)}`) }
  })
}
;['shared', 'app', 'content', 'public', 'vercel.json'].forEach(explorer)
console.log(total ? `\n${total} ligne(s) à compléter avant la mise en ligne.` : 'Tout est rempli.')
