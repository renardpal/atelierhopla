---
type: PageLayout
title: Accueil
metaTitle: Hopla Lab - Laboratoire de tirage photo en Bourgogne
metaDescription: >-
  Hopla Lab, laboratoire de tirage photo en Bourgogne : tirage argentique, impression Fine Art et fac-similé.
backgroundImage:
  type: BackgroundImage
  url: /images/bg1.jpg
sections:
  - type: HeroSection
    media:
      type: ImageBlock
      url: /images/logo_hopla.svg
      altText: Logo Hopla Lab
      className: 'w-48 mx-auto'
    title: Hopla Lab
    subtitle: >-
      Tirage de vos photographies et expositions en Bourgogne.
    styles:
      self:
        padding: ['pt-24', 'pb-12', 'pl-4', 'pr-4']
        flexDirection: col
        textAlign: center

  - type: FeaturedItemsSection
    subtitle: Tirages
    columns: 3
    spacingX: 48
    spacingY: 64
    items:
      - type: FeaturedItem
        title: Argentique
        text: |
          - Développement noir et blanc
          - Tirages traditionnels sur agrandisseur
          - Ajustements sur mesure : contraste, densités, masquages
          - Conseil sur le papier, le format et le rendu
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Argentique'
            url: /tirages/argentique
      - type: FeaturedItem
        title: Fine Art
        text: |
          - Impression pigmentaire haute qualité
          - Papiers beaux-arts : mat, baryté, texturé
          - Gestion précise des couleurs
          - Contrôle qualité et finitions
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Fine Art'
            url: /tirages/fine-art
      - type: FeaturedItem
        title: Fac-similé
        text: |
          - Reproduction fidèle d’œuvres, de dessins, d’archives et de livres anciens
          - Couleurs neutres, haute définition, respect des textures
          - Pour les musées, les galeries et les éditeurs
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Fac-similé'
            url: /tirages/fac-simile

  - type: MediaGallerySection
    title: Réalisations
    columns: 3
    aspectRatio: '3:2'
    showCaption: true
    images:
      - type: ImageBlock
        url: /images/photos/paolo-roversi-exposition.jpg
        altText: 'Exposition des tirages de Paolo Roversi, Pace/McGill Gallery, New York'
        caption: 'Exposition des tirages de Paolo Roversi, Pace/McGill Gallery, New York'
      - type: ImageBlock
        url: /images/photos/nyima-marin-controle.jpg
        altText: 'Contrôle des tirages par l’artiste Nyima Marin'
        caption: 'Contrôle des tirages par l’artiste Nyima Marin'
      - type: ImageBlock
        url: /images/photos/embleme-napoleon.jpg
        altText: 'Détail de l’emblème de Napoléon cousu de fil d’or sur un traité français'
        caption: 'Détail de l’emblème de Napoléon cousu de fil d’or sur un traité français'
  - type: TextSection
    variant: variant-b
    title: Le labo
    text: |
      Tristan Happel accompagne les artistes et les auteurs photographes. Il les oriente et les conseille sur les techniques et les supports adaptés à leurs projets.

      Diplômé de l’École nationale supérieure Louis-Lumière, il mêle au laboratoire l’argentique, le numérique et les procédés anciens.

      [Découvrir le labo](/le-labo/)

  - type: CtaSection
    title: Un tirage, une exposition ?
    text: Décrivez votre projet, nous revenons vers vous avec un devis.
    actions:
      - type: Button
        label: Nous écrire
        url: /contact
    styles:
      self:
        padding: ['pt-16', 'pb-24', 'pl-4', 'pr-4']
---
