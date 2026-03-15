# LUNETTE — Landing page e-commerce

Landing page premium pour la marque de lunettes **LUNETTE**, réalisée avec Angular (composants standalone), TypeScript, HTML et SCSS. Design minimaliste, noir/blanc/accents dorés, responsive mobile-first.

## Structure

- **Navbar** : logo, menu (Collection, À propos, Confiance, Contact), sticky avec blur au scroll, underline au survol
- **Hero** : titre, sous-texte, image de fond, CTA « Découvrir la collection », effet parallax
- **Produit vedette** : carte avec image, prix en MAD, caractéristiques (UV, monture légère, design premium), boutons WhatsApp et « Voir les détails »
- **Confiance** : 3 blocs (Paiement sécurisé, Livraison au Maroc, Garantie qualité)
- **Témoignages** : slider avec navigation et indicateurs
- **Footer** : contact, réseaux sociaux, copyright

## Lancer le projet

Si `npm install` échoue (droits sur le cache npm), exécuter une fois :

```bash
sudo chown -R $(whoami) ~/.npm
```

Puis :

```bash
npm install
ng serve
```

Ouvrir [http://localhost:4200](http://localhost:4200).

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
