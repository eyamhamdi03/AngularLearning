# Point de depart du TP Supply Chain

Ce depot contient une application Angular 20.3, avec un serveur Express SSR deja
present dans `src/server.ts`. Il ne contient pas encore de pipeline DevOps ou
DevSecOps. L'initialisation ajoute uniquement les supports necessaires pour faire
les exercices et comparer l'etat initial avec l'etat securise.

## Ce qui existe a cette etape

| Element | Etat initial |
| --- | --- |
| Application | Application Angular existante conservee |
| Serveur | Express SSR, port 4000, sortie `dist/project/server/server.mjs` |
| Sante | `GET /health`, reponse JSON `status: ok` |
| Demonstration de configuration | `GET /api/tp/status`, booleen `apiKeyConfigured`, aucune valeur secrete renvoyee |
| Dockerfile | Image complete `node:24`, un seul etage, root, dependances de developpement conservees |
| Kubernetes | Namespace `app`, Deployment et Service ; configurations volontairement permissives |
| Secret de demonstration | Fausse cle dans `tp/fixtures/exposed-secret.js`, detectee par le futur scan |
| Secrets reels | Aucun ajoute ; `.env` et les cles privees sont exclus de Git et de Docker |
| Automatisation | Aucun hook, pipeline, SBOM, signature ou politique d'admission configure |

La fausse cle est une donnee de laboratoire publique. Elle ne doit pas etre
remplacee par une vraie cle AWS. Le fichier n'est pas charge par l'application.
L'absence de controles est volontaire a cette phase ; elle n'implique pas que
les prerequis SAST/SCA/DAST/RASP de l'enonce sont deja realises.

## Premiere verification a executer soi-meme

Dans PowerShell :

```powershell
Set-Location -LiteralPath 'C:\backup\Bureau\tp devsecops'
git status --short
gitleaks version
gitleaks dir . --redact --verbose
```

Le scan doit pouvoir signaler la fausse cle. Conserver le resultat pour la
capture de detection initiale. D'autres constats eventuels doivent etre examines.
Le scan de dossier ne prouve pas la presence du fichier dans l'historique Git.

Pour creer volontairement le point de depart historique avec cette fausse cle,
verifier d'abord les changements, puis executer soi-meme :

```powershell
git add -- .gitignore .dockerignore .env.example Dockerfile k8s tp src/server.ts README.md
git diff --cached --stat
git commit -m "chore: initialiser le laboratoire supply chain"
gitleaks git . --log-opts="--all" --redact --verbose
```

Le commit n'est pas effectue par cette preparation. Si un hook est deja installe,
ne pas le contourner : adapter avec l'encadrant la demonstration de detection
initiale. Le test T1 de rejet par hook sera prepare apres la correction du cas
initial. Une suppression de fichier ne retire pas son contenu des anciens commits.

## Commandes de validation de l'application

Ces commandes sont fournies a executer par l'utilisateur. Elles n'ont pas ete
lancees pendant l'initialisation.

```powershell
npm ci
npm run build
```

Pour verifier localement l'image initiale sans utiliser le Deployment privilegie :

```powershell
docker build -t monapp:initial .
docker run --rm -p 127.0.0.1:4000:4000 monapp:initial
```

Dans un second terminal :

```powershell
Invoke-RestMethod http://localhost:4000/health
Invoke-RestMethod http://localhost:4000/api/tp/status
```

Le serveur peut fonctionner avec `API_KEY` absente ; `apiKeyConfigured` vaut alors
`false`. Pour tester l'injection, copier `.env.example` dans `.env`, renseigner
uniquement une valeur fictive puis fournir `--env-file .env` a `docker run`.
Le fichier `.env` n'est pas charge automatiquement par le serveur SSR.
Une variable Kubernetes ou Docker n'est pas un secret navigateur : aucune valeur
sensible ne doit etre injectee dans les fichiers `environment.ts`, dans les assets
ou dans une reponse de l'API. Ne pas utiliser de cle JWT de l'ancien projet ici.

En cas d'echec du build Angular, conserver le message et corriger la cause avant
la suite. Les budgets de production, les prerendus et les dependances du projet
existant n'ont pas ete modifies pour masquer d'eventuels problemes.

## Exercices suivants et captures du compte rendu

| Etape | Travail a realiser plus tard | Figures |
| --- | --- | --- |
| Environnement | Choisir GitHub Actions ou GitLab CI, definir l'ordre des jobs | 1 |
| Secrets | Scan dossier et historique, rotation si besoin, hook Gitleaks, CI bloquante, SOPS/Age | 2 a 5 |
| IaC | Scan initial, test privileged, durcissement, digest, ressources et NetworkPolicy | 6 a 10 |
| Supply chain | Build controle, scan image, Syft, artefact SBOM, Cosign en CI | 11 a 15 |
| Admission | Kind/K3s, Kyverno Enforce, rejet d'image non signee et de pod non conforme | 16 a 19 |
| Validation | Pipeline sain, image signee et pod pret | 20 et 21 |
| Bonus | Import de rapports dans DefectDojo | 22 et 23 |

L'image locale `monapp:latest` du manifeste est un point de depart d'analyse.
La reference publiee dans un registre et son digest seront definis a l'etape
supply chain. Ne pas appliquer `k8s/deployment.yaml` avant de l'avoir durci.

## Limites de cette preparation

- Aucun commit, push, installation, scan, build ou deploiement n'est execute.
- Aucun historique Git existant n'est reecrit.
- Aucun resultat de scan, de test ou de pipeline n'est presume reussi.
- Aucun fichier de l'ancien projet `tp_devsecops` n'est reutilise automatiquement.
- Les faux secrets et les mauvaises configurations doivent etre corriges pendant
  le TP, avant tout deploiement public.
