#!/usr/bin/env python3
"""Ajoute ?v=<empreinte> aux liens CSS et JS locaux de toutes les pages HTML de la v1.

L'empreinte dépend du contenu du fichier : elle change seulement quand le fichier change,
ce qui force les navigateurs à recharger la nouvelle version (GitHub Pages leur permet
de garder CSS et JS 10 minutes en cache).

À lancer depuis n'importe où, avant chaque commit qui modifie un CSS ou un JS :
    python3 outils/version-assets.py
"""
import hashlib
import pathlib
import re

RACINE = pathlib.Path(__file__).resolve().parent.parent
LIEN = re.compile(r'((?:href|src)=")((?:\./)?)((?:css|js)/[\w./-]+\.(?:css|js))(?:\?v=\w+)?(")')


def empreinte(chemin):
    return hashlib.sha256((RACINE / chemin).read_bytes()).hexdigest()[:8]


def main():
    modifiees = 0
    for page in sorted(RACINE.glob('*.html')):
        texte = page.read_text(encoding='utf-8')
        nouveau = LIEN.sub(lambda m: '%s%s%s?v=%s%s' % (m.group(1), m.group(2), m.group(3), empreinte(m.group(3)), m.group(4)), texte)
        if nouveau != texte:
            page.write_text(nouveau, encoding='utf-8')
            modifiees += 1
            print('mis à jour :', page.name)
    print(modifiees, 'page(s) modifiée(s)')


if __name__ == '__main__':
    main()
